
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from 'react';

import {
  loadAppState,
  saveAppState,
  clearAppState,
} from '../utils/storage';

import {
  subscribeSpeech,
  speakText,
  stopSpeech,
  clearSpeechError,
} from '../utils/speech';

const AppContext = createContext(null);

const API_URL = 'http://localhost:3001';

async function authRequest(endpoint, body) {
  const response = await fetch(`${API_URL}/api/auth/${endpoint}`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Authentication failed.');
  }

  return data;
}

// All data synchronized with MongoDB
function getProgressData(state) {
  return {
    practicedQuestions: state.practicedQuestions || [],
    completedPracticeSessions: state.completedPracticeSessions || 0,
    learnedVocabulary: state.learnedVocabulary || [],
    quizHistory: state.quizHistory || [],
    favoriteQuestions: state.favoriteQuestions || [],
    favoriteVocabulary: state.favoriteVocabulary || [],
  };
}

// Merge backend data while preserving local drafts
function mergeProgress(localState, backendProgress) {
  return {
    ...localState,

    practicedQuestions: backendProgress.practicedQuestions || [],
    completedPracticeSessions:
      backendProgress.completedPracticeSessions || 0,
    learnedVocabulary: backendProgress.learnedVocabulary || [],
    quizHistory: backendProgress.quizHistory || [],

    favoriteQuestions: backendProgress.favoriteQuestions || [],
    favoriteVocabulary: backendProgress.favoriteVocabulary || [],
  };
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [progressReady, setProgressReady] = useState(false);

  const [appState, setAppState] = useState(() => loadAppState());

  const progressSaveQueue = useRef(Promise.resolve());

  const [speechState, setSpeechState] = useState({
    isSpeaking: false,
    speakingId: null,
    lang: null,
    error: null,
  });

  // Navigation
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedQuestionId, setSelectedQuestionId] = useState(null);
  const [selectedQuestionCategory, setSelectedQuestionCategory] =
    useState('all');
  const [selectedVocabCategory, setSelectedVocabCategory] =
    useState('all');

  // Tooltip
  const [activeTooltip, setActiveTooltip] = useState(null);

  // =====================================
  // LOAD USER DATA FROM MONGODB
  // =====================================

  const hydrateUserProgress = useCallback(async (userId) => {
    const localState = loadAppState(userId);

    try {
      const response = await fetch(`${API_URL}/api/progress`, {
        method: 'GET',
        credentials: 'include',
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Could not load progress.');
      }

      let finalState;

      if (data.exists) {
        // MongoDB is the source of truth for existing progress
        finalState = mergeProgress(localState, data.progress);

        // Migrate old local favorites if the MongoDB document
        // was created before favorite fields were added.
        const missingFavoriteQuestions = !Array.isArray(
          data.progress.favoriteQuestions
        );

        const missingFavoriteVocabulary = !Array.isArray(
          data.progress.favoriteVocabulary
        );

        if (missingFavoriteQuestions) {
          finalState.favoriteQuestions =
            localState.favoriteQuestions || [];
        }

        if (missingFavoriteVocabulary) {
          finalState.favoriteVocabulary =
            localState.favoriteVocabulary || [];
        }

        // Save missing favorite fields to MongoDB
        if (
          missingFavoriteQuestions ||
          missingFavoriteVocabulary
        ) {
          const migrationResponse = await fetch(
            `${API_URL}/api/progress`,
            {
              method: 'PUT',
              credentials: 'include',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                favoriteQuestions: finalState.favoriteQuestions,
                favoriteVocabulary: finalState.favoriteVocabulary,
              }),
            }
          );

          const migrationData = await migrationResponse
            .json()
            .catch(() => ({}));

          if (!migrationResponse.ok || !migrationData.success) {
            throw new Error(
              migrationData.error || 'Could not migrate favorites.'
            );
          }
        }
      } else {
        // First login: migrate existing local data to MongoDB
        finalState = localState;

        const localProgress = getProgressData(localState);

        const hasLocalData =
          localProgress.practicedQuestions.length > 0 ||
          localProgress.completedPracticeSessions > 0 ||
          localProgress.learnedVocabulary.length > 0 ||
          localProgress.quizHistory.length > 0 ||
          localProgress.favoriteQuestions.length > 0 ||
          localProgress.favoriteVocabulary.length > 0;

        if (hasLocalData) {
          const saveResponse = await fetch(
            `${API_URL}/api/progress`,
            {
              method: 'PUT',
              credentials: 'include',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(localProgress),
            }
          );

          const saveData = await saveResponse
            .json()
            .catch(() => ({}));

          if (!saveResponse.ok || !saveData.success) {
            throw new Error(
              saveData.error || 'Could not migrate local data.'
            );
          }
        }
      }

      setAppState(finalState);
      setProgressReady(true);

      return finalState;
    } catch (error) {
      console.error('User data loading failed:', error);

      // Keep local data if the backend is temporarily unavailable
      setAppState(localState);
      setProgressReady(false);

      return localState;
    }
  }, []);

  // =====================================
  // CHECK AUTHENTICATION
  // =====================================

  useEffect(() => {
    let cancelled = false;

    async function checkAuth() {
      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          method: 'GET',
          credentials: 'include',
        });

        const data = await response.json().catch(() => ({}));

        if (cancelled) return;

        if (response.ok && data.success && data.user) {
          setUser(data.user);
          await hydrateUserProgress(data.user.id);
        } else {
          setUser(null);
          setAppState(loadAppState());
          setProgressReady(false);
        }
      } catch (error) {
        console.error('Authentication check failed:', error);

        if (!cancelled) {
          setUser(null);
          setAppState(loadAppState());
          setProgressReady(false);
        }
      } finally {
        if (!cancelled) {
          setAuthLoading(false);
        }
      }
    }

    checkAuth();

    return () => {
      cancelled = true;
    };
  }, [hydrateUserProgress]);

  // =====================================
  // SAVE LOCAL DATA
  // =====================================

  useEffect(() => {
    if (authLoading) return;

    saveAppState(appState, user?.id || null);
  }, [appState, user, authLoading]);

  // =====================================
  // AUTOMATIC MONGODB SYNC
  // =====================================

  useEffect(() => {
    if (!user || !progressReady || authLoading) return;

    const progressData = getProgressData(appState);

    const timeout = setTimeout(() => {
      // Serialize requests to prevent older data overwriting newer data
      progressSaveQueue.current = progressSaveQueue.current
        .catch(() => {})
        .then(async () => {
          const response = await fetch(`${API_URL}/api/progress`, {
            method: 'PUT',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(progressData),
          });

          const data = await response.json().catch(() => ({}));

          if (!response.ok || !data.success) {
            throw new Error(data.error || 'Could not save progress.');
          }
        })
        .catch((error) => {
          console.error('MongoDB synchronization failed:', error);
        });
    }, 500);

    return () => clearTimeout(timeout);
  }, [appState, user, progressReady, authLoading]);

  // =====================================
  // SPEECH SUBSCRIPTION
  // =====================================

  useEffect(() => {
    return subscribeSpeech(setSpeechState);
  }, []);

  // Close tooltip on page change
  useEffect(() => {
    setActiveTooltip(null);
  }, [activePage]);

  // =====================================
  // REGISTER
  // =====================================

  const register = useCallback(async (name, email, password) => {
    await progressSaveQueue.current.catch(() => {});

    setAuthLoading(true);
    setProgressReady(false);

    try {
      const data = await authRequest('register', {
        name,
        email,
        password,
      });

      setUser(data.user);
      await hydrateUserProgress(data.user.id);

      return data;
    } finally {
      setAuthLoading(false);
    }
  }, [hydrateUserProgress]);

  // =====================================
  // LOGIN
  // =====================================

  const login = useCallback(async (email, password) => {
    await progressSaveQueue.current.catch(() => {});

    setAuthLoading(true);
    setProgressReady(false);

    try {
      const data = await authRequest('login', {
        email,
        password,
      });

      setUser(data.user);
      await hydrateUserProgress(data.user.id);

      return data;
    } finally {
      setAuthLoading(false);
    }
  }, [hydrateUserProgress]);

  // =====================================
  // LOGOUT
  // =====================================

  const logout = useCallback(async () => {
    await progressSaveQueue.current.catch(() => {});

    const response = await fetch(`${API_URL}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || 'Failed to log out.');
    }

    setUser(null);
    setProgressReady(false);
    setAppState(loadAppState());

    setActivePage('dashboard');

    return data;
  }, []);

  // =====================================
  // NAVIGATION
  // =====================================

  const navigateTo = useCallback((page, options = {}) => {
    setActivePage(page);

    if (options.questionId !== undefined) {
      setSelectedQuestionId(options.questionId);
    }

    if (options.questionCategory !== undefined) {
      setSelectedQuestionCategory(options.questionCategory);
    }

    if (options.vocabCategory !== undefined) {
      setSelectedVocabCategory(options.vocabCategory);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // =====================================
  // FAVORITE QUESTIONS
  // =====================================

  const toggleFavoriteQuestion = useCallback((questionId) => {
    setAppState((prev) => {
      const favorites = prev.favoriteQuestions || [];
      const exists = favorites.includes(questionId);

      return {
        ...prev,
        favoriteQuestions: exists
          ? favorites.filter((id) => id !== questionId)
          : [...favorites, questionId],
      };
    });
  }, []);

  // =====================================
  // FAVORITE VOCABULARY
  // =====================================

  const toggleFavoriteVocabulary = useCallback((vocabId) => {
    setAppState((prev) => {
      const favorites = prev.favoriteVocabulary || [];
      const exists = favorites.includes(vocabId);

      return {
        ...prev,
        favoriteVocabulary: exists
          ? favorites.filter((id) => id !== vocabId)
          : [...favorites, vocabId],
      };
    });
  }, []);

  // =====================================
  // LEARNED VOCABULARY
  // =====================================

  const toggleLearnedVocabulary = useCallback((vocabId) => {
    setAppState((prev) => {
      const exists = prev.learnedVocabulary.includes(vocabId);

      return {
        ...prev,
        learnedVocabulary: exists
          ? prev.learnedVocabulary.filter((id) => id !== vocabId)
          : [...prev.learnedVocabulary, vocabId],
      };
    });
  }, []);

  // =====================================
  // PRACTICE DRAFTS
  // =====================================

  const savePracticeDraft = useCallback((questionId, text) => {
    setAppState((prev) => ({
      ...prev,
      practiceDrafts: {
        ...prev.practiceDrafts,
        [questionId]: text,
      },
    }));
  }, []);

  // =====================================
  // RECORD PRACTICE SESSION
  // =====================================

  const recordPracticeSession = useCallback((questionId, draftText) => {
    setAppState((prev) => {
      const practiced = prev.practicedQuestions.includes(questionId)
        ? prev.practicedQuestions
        : [...prev.practicedQuestions, questionId];

      return {
        ...prev,
        practicedQuestions: practiced,
        completedPracticeSessions: prev.completedPracticeSessions + 1,
        practiceDrafts:
          draftText !== undefined
            ? { ...prev.practiceDrafts, [questionId]: draftText }
            : prev.practiceDrafts,
      };
    });
  }, []);

  // =====================================
  // RECORD QUIZ RESULT
  // =====================================

  const recordQuizResult = useCallback((result) => {
    setAppState((prev) => ({
      ...prev,
      quizHistory: [
        {
          ...result,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          date: new Date().toISOString(),
        },
        ...prev.quizHistory,
      ],
    }));
  }, []);

  // =====================================
  // RESET ALL PROGRESS
  // =====================================

  const resetAllProgress = useCallback(async () => {
    if (user) {
      await progressSaveQueue.current.catch(() => {});

      const response = await fetch(`${API_URL}/api/progress`, {
        method: 'DELETE',
        credentials: 'include',
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Could not reset progress.');
      }
    }

    const fresh = clearAppState(user?.id || null);
    setAppState(fresh);
  }, [user]);

  // =====================================
  // STATISTICS
  // =====================================

  const averageQuizScore =
    appState.quizHistory.length > 0
      ? Math.round(
          appState.quizHistory.reduce(
            (sum, item) => sum + (Number(item.percentage) || 0),
            0
          ) / appState.quizHistory.length
        )
      : 0;

  // =====================================
  // CONTEXT VALUE
  // =====================================

  const value = {
    // Authentication
    user,
    authLoading,
    login,
    register,
    logout,

    // App data
    appState,
    speechState,
    speakText,
    stopSpeech,
    clearSpeechError,

    // Navigation
    activePage,
    navigateTo,
    selectedQuestionId,
    setSelectedQuestionId,
    selectedQuestionCategory,
    setSelectedQuestionCategory,
    selectedVocabCategory,
    setSelectedVocabCategory,

    // Tooltip
    activeTooltip,
    setActiveTooltip,

    // Actions
    toggleFavoriteQuestion,
    toggleFavoriteVocabulary,
    toggleLearnedVocabulary,
    savePracticeDraft,
    recordPracticeSession,
    recordQuizResult,
    resetAllProgress,

    // Statistics
    averageQuizScore,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);

  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }

  return ctx;
}
