import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    practicedQuestions: {
      type: [String],
      default: [],
    },

    completedPracticeSessions: {
      type: Number,
      default: 0,
      min: 0,
    },

    learnedVocabulary: {
      type: [String],
      default: [],
    },

    quizHistory: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    favoriteQuestions: {
      type: [String],
      default: [],
    },

    favoriteVocabulary: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

const Progress = mongoose.model("Progress", progressSchema);

export default Progress;