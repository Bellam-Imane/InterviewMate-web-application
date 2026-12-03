
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import dns from "node:dns";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import { GoogleGenAI } from "@google/genai";

import practiceRoutes from "./routes/practiceRoutes.js";
import progressRoutes from "./routes/progressRoutes.js";

dotenv.config();

if (process.env.NODE_ENV !== "production") {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

// =====================================
// CONFIGURATION
// =====================================

const apiKey = process.env.GEMINI_API_KEY?.trim();

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing from environment variables.");
}

const app = express();
const PORT = 3001;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// =====================================
// MONGODB CONNECTION
// =====================================

const mongoUri = process.env.MONGODB_URI?.trim();
let mongoConnectionPromise;

async function connectToMongoDB() {
  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing.");
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!mongoConnectionPromise) {
    mongoConnectionPromise = mongoose.connect(mongoUri).catch((error) => {
      mongoConnectionPromise = null;
      throw error;
    });
  }

  return mongoConnectionPromise;
}

app.use(async (req, res, next) => {
  try {
    await connectToMongoDB();
    next();
  } catch (error) {
    console.error("MongoDB connection error details:", error);
    console.error("MongoDB error name:", error.name);
    console.error("MongoDB error code:", error.code);
    console.error("MongoDB error cause:", error.cause);
    res.status(503).json({
      error: "Database connection unavailable.",
    });
  }
});

// =====================================
// AUTHENTICATION ROUTES
// =====================================

app.use("/api/auth", authRoutes);

// =====================================
// PRACTICE SESSION ROUTES
// =====================================

app.use("/api/practice-sessions", practiceRoutes);
app.use("/api/progress", progressRoutes);

// =====================================
// GEMINI CONFIGURATION
// =====================================

const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    apiVersion: "v1beta",
  },
});

// =====================================
// RETRY SYSTEM
// =====================================

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function getErrorStatus(error) {
  const value =
    error?.status ??
    error?.statusCode ??
    error?.code;

  if (typeof value === "number") return value;

  if (typeof value === "string") {
    if (value === "UNAVAILABLE") return 503;
    if (value === "RESOURCE_EXHAUSTED") return 429;

    const match = value.match(/\b(429|500|502|503|504)\b/);
    if (match) return Number(match[1]);
  }

  const message = String(error?.message || "");

  if (message.includes("UNAVAILABLE")) return 503;
  if (message.includes("RESOURCE_EXHAUSTED")) return 429;

  const match = message.match(/\b(429|500|502|503|504)\b/);
  return match ? Number(match[1]) : 0;
}

async function withRetry(operation, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      const status = getErrorStatus(error);
      const retryable = [429, 500, 502, 503, 504].includes(status);

      if (!retryable || attempt === maxAttempts) {
        throw error;
      }

      const delay = attempt * 2000;

      console.log(
        `Temporary Gemini error (${status}). Retry ${attempt}/${maxAttempts} in ${delay}ms`
      );

      await sleep(delay);
    }
  }
}

// =====================================
// HEALTH CHECK
// =====================================

app.get("/", (req, res) => {
  res.json({
    status: "online",
    message: "InterviewMate backend is running!",
  });
});

// =====================================
// GEMINI CHAT - AVATAR
// =====================================

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Messages are required.",
      });
    }

    const contents = messages
      .filter(
        (message) =>
          message &&
          typeof message.content === "string" &&
          message.content.trim().length > 0
      )
      .map((message) => ({
        role:
          message.role === "assistant" || message.role === "model"
            ? "model"
            : "user",
        parts: [
          {
            text: message.content.trim(),
          },
        ],
      }));

    if (contents.length === 0) {
      return res.status(400).json({
        error: "No valid messages were provided.",
      });
    }

    const response = await withRetry(() =>
      ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents,
        config: {
          systemInstruction: `
You are InterviewMate, a friendly and patient English speaking coach.

YOUR MISSION:
Help the user improve their spoken English through natural conversation.

RULES:
- Speak naturally in clear English.
- Adapt your vocabulary and grammar to the user's level.
- Correct important grammar and vocabulary mistakes gently.
- Show the corrected sentence when the user makes a mistake.
- Explain corrections briefly using simple English.
- Do not interrupt the conversation with too many corrections.
- Encourage the user to speak more.
- Ask one relevant follow-up question at a time.
- Keep your answers concise and conversational.
- Be friendly, supportive and patient.
- Never make the conversation feel like an exam.
          `,
        },
      })
    );

    const reply = response.text;

    if (!reply || !reply.trim()) {
      throw new Error("Gemini returned an empty response.");
    }

    return res.json({
      reply: reply.trim(),
    });

  } catch (error) {
    console.error("\n========== GEMINI CHAT ERROR ==========");
    console.error(error);
    console.error("=======================================\n");

    const status = getErrorStatus(error);

    return res.status(
      status >= 400 && status <= 599 ? status : 500
    ).json({
      error: error.message || "Gemini could not generate a response.",
    });
  }
});

// =====================================
// GEMINI - SUGGEST ANSWER
// =====================================

app.post("/api/suggest-answer", async (req, res) => {
  try {
    const { question, level } = req.body;

    if (
      typeof question !== "string" ||
      !question.trim()
    ) {
      return res.status(400).json({
        error: "Interview question is required.",
      });
    }

    if (question.length > 3000) {
      return res.status(400).json({
        error: "The question is too long.",
      });
    }

    const response = await withRetry(() =>
      ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `
You are InterviewMate, a professional and friendly English interview coach.

Generate a sample answer for this interview question:

QUESTION:
${question.trim()}

LEARNER'S ENGLISH LEVEL:
${typeof level === "string" && level.trim() ? level.trim() : "B1"}

INSTRUCTIONS:
- Write a natural and professional interview answer.
- Adapt vocabulary and grammar to the learner's level.
- Keep the answer between 80 and 120 words.
- Use clear and easy-to-understand English.
- Make the answer realistic and relevant to the question.
- Do not invent personal information about the learner.
- Use placeholders like [your experience] when personal details are needed.
- Return only the suggested answer.
- Do not add explanations or introductions.
        `,
      })
    );

    const suggestedAnswer = response.text?.trim();

    if (!suggestedAnswer) {
      throw new Error("Gemini returned an empty suggestion.");
    }

    return res.json({
      success: true,
      suggestedAnswer,
    });

  } catch (error) {
    console.error("\n========== GEMINI SUGGESTION ERROR ==========");
    console.error(error);
    console.error("============================================\n");

    const status = getErrorStatus(error);

    return res.status(
      status >= 400 && status <= 599 ? status : 500
    ).json({
      error: error.message || "Gemini could not suggest an answer.",
    });
  }
});

// =====================================
// GEMINI - PRACTICE ANSWER ANALYSIS
// =====================================

app.post("/api/analyze-answer", async (req, res) => {
  try {
    const { question, answer, sampleAnswer } = req.body;

    if (
      typeof question !== "string" ||
      !question.trim() ||
      typeof answer !== "string" ||
      !answer.trim()
    ) {
      return res.status(400).json({
        error: "Both the interview question and your answer are required.",
      });
    }

    if (question.length > 3000 || answer.length > 8000) {
      return res.status(400).json({
        error: "The question or answer is too long.",
      });
    }

    const referenceAnswer =
      typeof sampleAnswer === "string" && sampleAnswer.trim()
        ? sampleAnswer.trim()
        : "No sample answer provided.";

    const prompt = `
You are InterviewMate, a supportive and professional English interview coach.

Analyze the learner's answer to the interview question.

INTERVIEW QUESTION:
${question.trim()}

LEARNER'S ANSWER:
${answer.trim()}

REFERENCE SAMPLE ANSWER:
${referenceAnswer}

YOUR TASKS:

1. Identify important grammar mistakes.
2. For each mistake, show the original expression, the corrected expression, and a short explanation.
3. Evaluate vocabulary and suggest more natural expressions when useful.
4. Identify what the learner did well.
5. Explain what could be improved in the answer's content, structure, clarity, and relevance.
6. Write one improved version of the answer in natural, professional English.
7. Estimate the learner's approximate CEFR English level (A1, A2, B1, B2, C1 or C2), based only on the language demonstrated in this written answer.

IMPORTANT RULES:
- Be encouraging, honest, specific and constructive.
- Do not invent personal experiences, qualifications, skills or facts.
- Preserve the learner's original meaning and information.
- Do not treat stylistic preferences as grammar mistakes.
- Do not rewrite the answer to sound excessively advanced.
- Make the improved answer realistic for a job interview.
- If the answer is already good, say so and suggest only useful improvements.
- Keep explanations simple and easy to understand.
- The estimated CEFR level is approximate, not an official assessment.
- Return ONLY valid JSON. Do not use Markdown or code fences.

Use exactly this JSON structure:
{
  "grammarCorrections": [
    {
      "original": "Original expression",
      "corrected": "Corrected expression",
      "explanation": "Simple explanation"
    }
  ],
  "vocabularyFeedback": "Feedback about vocabulary and natural expressions",
  "strengths": [
    "Something the learner did well"
  ],
  "improvements": [
    "A specific improvement"
  ],
  "improvedAnswer": "The complete improved interview answer",
  "estimatedLevel": "B1",
  "overallFeedback": "A short encouraging summary"
}

If there are no grammar mistakes, return an empty grammarCorrections array.
`;

    const response = await withRetry(() =>
      ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      })
    );

    const responseText = response.text;

    if (!responseText || !responseText.trim()) {
      throw new Error("Gemini returned an empty analysis.");
    }

    const analysis = JSON.parse(responseText);

    return res.json({
      success: true,
      analysis,
    });

  } catch (error) {
    console.error("\n========== GEMINI ANALYSIS ERROR ==========");
    console.error(error);
    console.error("===========================================\n");

    const status = getErrorStatus(error);

    return res.status(
      status >= 400 && status <= 599 ? status : 500
    ).json({
      error: error.message || "Gemini could not analyze your answer.",
    });
  }
});

// =====================================
// GEMINI TEXT TO SPEECH
// =====================================

app.post("/api/speech", async (req, res) => {
  try {
    const { text } = req.body;

    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        error: "Text is required.",
      });
    }

    const interaction = await withRetry(() =>
      ai.interactions.create({
        model: "gemini-3.8-flash-tts",
        input: [
          {
            type: "user_input",
            content: [
              {
                type: "text",
                text: text.trim(),
                annotations: [
                  {
                    type: "speech_metadata",
                    style:
                      "Warm, friendly female voice. Clear American English, natural conversational pace, slightly slow for English learners.",
                  },
                ],
              },
            ],
          },
        ],
        response_format: {
          type: "audio",
        },
        generation_config: {
          speech_config: [
            {
              voice: "Kore",
            },
          ],
        },
      })
    );

    const audioData = interaction.output_audio?.data;

    if (!audioData) {
      throw new Error("Gemini did not return audio data.");
    }

    const audioBuffer = Buffer.from(audioData, "base64");

    if (!audioBuffer.length) {
      throw new Error("Generated audio is empty.");
    }

    res.setHeader("Content-Type", "audio/wav");
    res.setHeader("Content-Length", audioBuffer.length);
    res.setHeader("Cache-Control", "no-store");

    return res.send(audioBuffer);

  } catch (error) {
    console.error("\n========== GEMINI SPEECH ERROR ==========");
    console.error(error);
    console.error("========================================\n");

    const status = getErrorStatus(error);

    return res.status(
      status >= 400 && status <= 599 ? status : 500
    ).json({
      error: error.message || "Gemini could not generate speech.",
    });
  }
});

// =====================================
// SERVER STARTUP
// =====================================

// Local development only
if (process.env.NODE_ENV !== "production") {
  connectToMongoDB()
    .then(() => {
      console.log("MongoDB connected successfully!");

      app.listen(PORT, () => {
        console.log("------------------------------------");
        console.log("InterviewMate backend is running!");
        console.log(`Server: http://localhost:${PORT}`);
        console.log("MongoDB: Connected");
        console.log("------------------------------------");
      });
    })
    .catch((error) => {
      console.error("Server startup error:", error.message);
    });
}

// Export Express app for Vercel
export default app;