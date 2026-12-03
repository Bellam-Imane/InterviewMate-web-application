
import express from "express";
import PracticeSession from "../models/PracticeSession.js";
import { protect } from "../middleware/authMiddleware.js";
import mongoose from "mongoose";

const router = express.Router();

// All practice session routes require login
router.use(protect);

// =====================================
// SAVE A PRACTICE SESSION
// =====================================

router.post("/", async (req, res) => {
  try {
    const {
      question,
      userAnswer,
      suggestedAnswer,
      improvedAnswer,
      grammarCorrections,
      vocabularyFeedback,
      strengths,
      improvements,
      estimatedLevel,
      overallFeedback,
    } = req.body;

    // Validate required fields
    if (
      typeof question !== "string" ||
      !question.trim() ||
      typeof userAnswer !== "string" ||
      !userAnswer.trim()
    ) {
      return res.status(400).json({
        success: false,
        error: "Question and user answer are required.",
      });
    }

    // Create session linked to the logged-in user
    const session = await PracticeSession.create({
      userId: req.userId,
      question: question.trim(),
      userAnswer: userAnswer.trim(),
      suggestedAnswer:
        typeof suggestedAnswer === "string" ? suggestedAnswer : "",
      improvedAnswer:
        typeof improvedAnswer === "string" ? improvedAnswer : "",
      grammarCorrections: Array.isArray(grammarCorrections)
        ? grammarCorrections
        : [],
      vocabularyFeedback:
        typeof vocabularyFeedback === "string"
          ? vocabularyFeedback
          : "",
      strengths: Array.isArray(strengths) ? strengths : [],
      improvements: Array.isArray(improvements)
        ? improvements
        : [],
      estimatedLevel:
        typeof estimatedLevel === "string"
          ? estimatedLevel
          : "Not evaluated",
      overallFeedback:
        typeof overallFeedback === "string"
          ? overallFeedback
          : "",
    });

    return res.status(201).json({
      success: true,
      message: "Practice session saved successfully.",
      session,
    });

  } catch (error) {
    console.error("Save practice session error:", error);

    return res.status(500).json({
      success: false,
      error: "Failed to save practice session.",
    });
  }
});

// =====================================
// GET LOGGED-IN USER'S PRACTICE SESSIONS
// =====================================

router.get("/", async (req, res) => {
  try {
    const sessions = await PracticeSession.find({
      userId: req.userId,
    }).sort({ createdAt: -1 });

    return res.json({
      success: true,
      total: sessions.length,
      sessions,
    });

  } catch (error) {
    console.error("Get practice sessions error:", error);

    return res.status(500).json({
      success: false,
      error: "Failed to retrieve practice sessions.",
    });
  }
});


// DELETE A PRACTICE SESSION
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid practice session ID.",
      });
    }

    const session = await PracticeSession.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        error: "Practice session not found.",
      });
    }

    return res.json({
      success: true,
      message: "Practice session deleted successfully.",
    });
  } catch (error) {
    console.error("Delete practice session error:", error);

    return res.status(500).json({
      success: false,
      error: "Failed to delete practice session.",
    });
  }
});

export default router;
