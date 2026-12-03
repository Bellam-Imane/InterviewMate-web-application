
import express from "express";
import mongoose from "mongoose";
import Progress from "../models/Progress.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

// =====================================
// GET USER PROGRESS
// =====================================
router.get("/", async (req, res) => {
  try {
    let progress = await Progress.findOne({
      userId: req.userId,
    }).lean();

    if (!progress) {
      progress = {
        practicedQuestions: [],
        completedPracticeSessions: 0,
        learnedVocabulary: [],
        quizHistory: [],
        favoriteQuestions: [],
        favoriteVocabulary: [],
      };
    }

    res.json({
      success: true,
      exists: Boolean(await Progress.exists({ userId: req.userId })),
      progress,
    });
  } catch (error) {
    console.error("Get progress error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to retrieve progress.",
    });
  }
});

// =====================================
// UPDATE USER PROGRESS
// =====================================
router.put("/", async (req, res) => {
  try {
    const {
      practicedQuestions,
      completedPracticeSessions,
      learnedVocabulary,
      quizHistory,
      favoriteQuestions,
      favoriteVocabulary,
    } = req.body;

    const updates = {};

    const arrayFields = {
      practicedQuestions,
      learnedVocabulary,
      quizHistory,
      favoriteQuestions,
      favoriteVocabulary,
    };

    for (const [field, value] of Object.entries(arrayFields)) {
      if (value !== undefined) {
        if (!Array.isArray(value)) {
          return res.status(400).json({
            success: false,
            error: `${field} must be an array.`,
          });
        }

        if (
          field !== "quizHistory" &&
          !value.every((item) => typeof item === "string")
        ) {
          return res.status(400).json({
            success: false,
            error: `${field} must contain only strings.`,
          });
        }

        updates[field] = value;
      }
    }

    if (completedPracticeSessions !== undefined) {
      if (
        !Number.isInteger(completedPracticeSessions) ||
        completedPracticeSessions < 0
      ) {
        return res.status(400).json({
          success: false,
          error: "Invalid completedPracticeSessions value.",
        });
      }

      updates.completedPracticeSessions = completedPracticeSessions;
    }

    const progress = await Progress.findOneAndUpdate(
      { userId: req.userId },
      { $set: updates },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.json({
      success: true,
      message: "Progress saved successfully.",
      progress,
    });
  } catch (error) {
    console.error("Update progress error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to save progress.",
    });
  }
});

// =====================================
// DELETE USER PROGRESS
// =====================================
router.delete("/", async (req, res) => {
  try {
    await Progress.findOneAndDelete({
      userId: req.userId,
    });

    res.json({
      success: true,
      message: "Progress reset successfully.",
    });
  } catch (error) {
    console.error("Delete progress error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to reset progress.",
    });
  }
});

export default router;
