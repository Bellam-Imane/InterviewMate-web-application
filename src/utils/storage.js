
/**
 * LocalStorage persistence helpers for InterviewMate.
 * Each logged-in user has separate application data.
 */

const STORAGE_KEY = 'interviewmate_app_state_v1';

export const DEFAULT_STATE = {
  favoriteQuestions: [],
  favoriteVocabulary: [],
  practicedQuestions: [],
  completedPracticeSessions: 0,
  practiceDrafts: {},
  learnedVocabulary: [],
  quizHistory: [],
};

// Separate storage for each user.
// Existing storage remains available for guest data.
function getStorageKey(userId = null) {
  return userId
    ? `${STORAGE_KEY}_user_${userId}`
    : STORAGE_KEY;
}

export function loadAppState(userId = null) {
  try {
    const raw = localStorage.getItem(getStorageKey(userId));

    if (!raw) return { ...DEFAULT_STATE };

    const parsed = JSON.parse(raw);

    return {
      ...DEFAULT_STATE,
      ...parsed,
      favoriteQuestions: Array.isArray(parsed.favoriteQuestions)
        ? parsed.favoriteQuestions
        : [],
      favoriteVocabulary: Array.isArray(parsed.favoriteVocabulary)
        ? parsed.favoriteVocabulary
        : [],
      practicedQuestions: Array.isArray(parsed.practicedQuestions)
        ? parsed.practicedQuestions
        : [],
      learnedVocabulary: Array.isArray(parsed.learnedVocabulary)
        ? parsed.learnedVocabulary
        : [],
      quizHistory: Array.isArray(parsed.quizHistory)
        ? parsed.quizHistory
        : [],
      practiceDrafts:
        parsed.practiceDrafts &&
        typeof parsed.practiceDrafts === 'object' &&
        !Array.isArray(parsed.practiceDrafts)
          ? parsed.practiceDrafts
          : {},
      completedPracticeSessions:
        typeof parsed.completedPracticeSessions === 'number'
          ? parsed.completedPracticeSessions
          : 0,
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveAppState(state, userId = null) {
  try {
    localStorage.setItem(
      getStorageKey(userId),
      JSON.stringify(state)
    );
  } catch {
    // Ignore storage quota or private-mode errors gracefully.
  }
}

export function clearAppState(userId = null) {
  try {
    localStorage.removeItem(getStorageKey(userId));
  } catch {
    // Ignore storage errors.
  }

  return { ...DEFAULT_STATE };
}
