
import React, { useRef, useState, useEffect } from "react";
import { TalkingAvatarView } from "@interviewflowai/talking-avatar/react";
import { AVATARS } from "@interviewflowai/talking-avatar";
import { Volume2, Square, Mic } from "lucide-react";

const API_URL = "http://localhost:3001";

export default function AvatarPage() {
  const avatarRef = useRef(null);
  const recognitionRef = useRef(null);
  const messagesRef = useRef([]);
  const busyRef = useRef(false);
  const finalTranscriptRef = useRef("");
  const interimTranscriptRef = useRef("");

  const [messages, setMessages] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [error, setError] = useState("");
  const [transcript, setTranscript] = useState("");

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;

        try {
          recognitionRef.current.stop();
        } catch (err) {
          console.warn("Recognition cleanup:", err);
        }
      }

      avatarRef.current?.stopSpeaking?.();
    };
  }, []);

  const readJsonResponse = async (response) => {
    const body = await response.text();

    let data = {};

    try {
      data = body ? JSON.parse(body) : {};
    } catch {
      throw new Error(
        `Invalid server response (${response.status}): ${body.slice(0, 200)}`
      );
    }

    if (!response.ok) {
      throw new Error(
        data.error || data.message || `Server error: ${response.status}`
      );
    }

    return data;
  };

  // Add a message while updating React state and the ref immediately
  const addMessage = (message) => {
    const updatedMessages = [...messagesRef.current, message];

    messagesRef.current = updatedMessages;
    setMessages(updatedMessages);

    return updatedMessages;
  };

  // Send the user's message to Gemini
  const sendMessage = async (userText) => {
    const cleanText = userText?.trim();

    if (!cleanText || busyRef.current) return;

    busyRef.current = true;
    setIsListening(false);
    setIsThinking(true);
    setError("");
    setTranscript("");

    // IMPORTANT: Build the complete conversation before sending
    const updatedMessages = addMessage({
      role: "user",
      content: cleanText,
    });

    try {
      // 1. Send conversation to Gemini
      const chatResponse = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      const chatData = await readJsonResponse(chatResponse);
      const reply = chatData.reply;

      if (!reply || typeof reply !== "string") {
        throw new Error("Gemini returned an empty response.");
      }

      // Save assistant reply
      addMessage({
        role: "assistant",
        content: reply,
      });

      setIsThinking(false);

      // 2. Generate speech
      const speechResponse = await fetch(`${API_URL}/api/speech`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: reply,
        }),
      });

      if (!speechResponse.ok) {
        const message = await speechResponse.text();

        throw new Error(
          message || `Speech server error: ${speechResponse.status}`
        );
      }

      const generatedAudio = await speechResponse.blob();

      if (!generatedAudio.size) {
        throw new Error("Generated audio is empty.");
      }

      setAudioBlob(generatedAudio);

      // 3. Avatar speaks with lip sync
      await avatarRef.current.ready;

      setIsSpeaking(true);
      await avatarRef.current.speak(generatedAudio);
      setIsSpeaking(false);

    } catch (err) {
      console.error("Conversation error:", err);

      setError(err.message || "Something went wrong.");
      setIsThinking(false);
      setIsSpeaking(false);

    } finally {
      busyRef.current = false;
    }
  };

  // Start microphone
  const startListening = async () => {
    setError("");

    if (busyRef.current || isSpeaking || isListening) return;

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Speech recognition is not supported. Please use Google Chrome."
      );
      return;
    }

    try {
      await avatarRef.current.ready;
      setIsReady(true);
    } catch {
      setError("Avatar is not ready yet.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    finalTranscriptRef.current = "";
    interimTranscriptRef.current = "";

    setTranscript("");

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setIsListening(true);
      setIsThinking(false);
      setError("");
    };

    recognition.onresult = (event) => {
      let interim = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const spokenText = result[0].transcript;

        if (result.isFinal) {
          finalTranscriptRef.current += spokenText + " ";
        } else {
          interim += spokenText;
        }
      }

      interimTranscriptRef.current = interim;

      setTranscript(
        finalTranscriptRef.current + interimTranscriptRef.current
      );
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);

      if (event.error !== "no-speech") {
        setError(`Microphone error: ${event.error}`);
      }

      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
      setError("Could not start microphone. Try again.");
    }
  };

  // Stop only when the user presses Stop Listening
  const stopListening = () => {
    const recognition = recognitionRef.current;

    if (!recognition) return;

    const finalText = (
      finalTranscriptRef.current +
      interimTranscriptRef.current
    ).trim();

    recognitionRef.current = null;

    recognition.onend = null;
    recognition.onerror = null;
    recognition.onresult = null;

    try {
      recognition.stop();
    } catch (err) {
      console.warn("Recognition stop:", err);
    }

    finalTranscriptRef.current = "";
    interimTranscriptRef.current = "";

    setIsListening(false);

    if (finalText) {
      sendMessage(finalText);
    } else {
      setError("I couldn't hear anything. Please try again.");
    }
  };

  // Replay the last audio
  const repeatAudio = async () => {
    if (
      !audioBlob ||
      !avatarRef.current ||
      busyRef.current ||
      isSpeaking
    ) {
      return;
    }

    try {
      await avatarRef.current.ready;

      setIsSpeaking(true);
      await avatarRef.current.speak(audioBlob);

    } catch (err) {
      console.error(err);
      setError("Could not replay the audio.");

    } finally {
      setIsSpeaking(false);
    }
  };

  // Stop avatar speech
  const stopSpeaking = () => {
    avatarRef.current?.stopSpeaking?.();
    setIsSpeaking(false);
  };

  return (
    <div className="w-full space-y-6">

      {/* AVATAR */}
      <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-blue-50 to-indigo-100">
        <div className="h-[480px] w-full">
          <TalkingAvatarView
            ref={avatarRef}
            avatarUrl={AVATARS.female}
            status={isThinking ? "thinking" : "listening"}
            onError={(err) => setError(err.message)}
          />
        </div>
      </div>

      {/* CONTROLS */}
      <div className="w-full space-y-4">

        <div className="flex flex-wrap justify-center gap-3">

          {!isListening ? (
            <button
              onClick={startListening}
              disabled={isThinking || isSpeaking}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white disabled:opacity-50"
            >
              <Mic size={18} />
              Start Speaking
            </button>
          ) : (
            <button
              onClick={stopListening}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-white"
            >
              <Square size={18} />
              Stop Listening
            </button>
          )}

          {audioBlob && (
            <button
              onClick={repeatAudio}
              disabled={isSpeaking || isThinking}
              className="flex items-center gap-2 rounded-xl border px-5 py-3 disabled:opacity-50"
            >
              <Volume2 size={18} />
              Repeat
            </button>
          )}

          {isSpeaking && (
            <button
              onClick={stopSpeaking}
              className="flex items-center gap-2 rounded-xl border px-5 py-3"
            >
              <Square size={18} />
              Stop
            </button>
          )}
        </div>

        {/* STATUS */}
        <div className="text-center text-sm text-gray-500">
          {!isReady
            ? "Preparing avatar..."
            : isListening
            ? "Listening... Press Stop when you finish."
            : isThinking
            ? "Thinking..."
            : isSpeaking
            ? "Your avatar is speaking..."
            : "Press Start Speaking to begin."}
        </div>

        {/* TRANSCRIPT */}
        {transcript && (
          <div className="rounded-xl bg-gray-100 p-4 text-sm text-gray-800">
            <p className="mb-1 font-semibold">Your speech:</p>
            {transcript}
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="rounded-xl bg-red-100 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* CONVERSATION */}
        <div className="max-h-80 space-y-3 overflow-y-auto rounded-xl border p-4">

          {messages.length === 0 ? (
            <p className="text-center text-sm text-gray-500">
              Your conversation will appear here.
            </p>
          ) : (
            messages.map((message, index) => (
              <div
                key={index}
                className={`rounded-xl p-3 text-sm ${
                  message.role === "user"
                    ? "ml-8 bg-blue-100 text-blue-900"
                    : "mr-8 bg-gray-100 text-gray-900"
                }`}
              >
                <p className="mb-1 font-semibold">
                  {message.role === "user" ? "You" : "AI Coach"}
                </p>

                {message.content}
              </div>
            ))
          )}

        </div>
      </div>
    </div>
  );
}
