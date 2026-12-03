
import mongoose from "mongoose";

const practiceSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    question: {
      type: String,
      required: true,
    },

    userAnswer: {
      type: String,
      required: true,
    },

    suggestedAnswer: {
      type: String,
      default: "",
    },

    improvedAnswer: {
      type: String,
      default: "",
    },

    grammarCorrections: {
      type: mongoose.Schema.Types.Mixed,
      default: [],
    },

    vocabularyFeedback: {
      type: mongoose.Schema.Types.Mixed,
      default: [],
    },

    estimatedLevel: {
      type: String,
      default: "Not evaluated",
    },

    overallFeedback: {
      type: String,
      default: "",
    },

    completedAt: {
      type: Date,
      default: Date.now,
    },

    strengths: {
        type: [String],
        default: [],
     },

    improvements: {
        type: [String],
        default: [],
    },

  },
  { timestamps: true }
);

const PracticeSession = mongoose.model(
  "PracticeSession",
  practiceSessionSchema
);

export default PracticeSession;
