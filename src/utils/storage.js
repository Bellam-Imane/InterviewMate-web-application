/**
 * LocalStorage persistence helpers for InterviewMate.
 * Stores favorites, practiced questions, practice drafts, learned vocabulary, and quiz results.
 */

const STORAGE_KEY = 'interviewmate_app_state_v1';

export const DEFAULT_STATE = {
  favoriteQuestions: [], // array of question IDs
  favoriteVocabulary: [], // array of vocabulary IDs
  practicedQuestions: [], // array of unique question IDs practiced
  completedPracticeSessions: 0, // total completed practice sessions
  practiceDrafts: {}, // { [questionId]: string }
  learnedVocabulary: [], // array of vocabulary IDs marked as learned
  quizHistory: [], // array of { id, categoryId, categoryName, score, total, percentage, date }
};

export function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      favoriteQuestions: Array.isArray(parsed.favoriteQuestions) ? parsed.favoriteQuestions : [],
      favoriteVocabulary: Array.isArray(parsed.favoriteVocabulary) ? parsed.favoriteVocabulary : [],
      practicedQuestions: Array.isArray(parsed.practicedQuestions) ? parsed.practicedQuestions : [],
      learnedVocabulary: Array.isArray(parsed.learnedVocabulary) ? parsed.learnedVocabulary : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      practiceDrafts: parsed.practiceDrafts && typeof parsed.practiceDrafts === 'object' ? parsed.practiceDrafts : {},
      completedPracticeSessions:
        typeof parsed.completedPracticeSessions === 'number' ? parsed.completedPracticeSessions : 0,
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveAppState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function clearAppState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return { ...DEFAULT_STATE };
}
