import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { loadAppState, saveAppState, clearAppState } from '../utils/storage';
import { subscribeSpeech, speakText, stopSpeech, clearSpeechError } from '../utils/speech';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [appState, setAppState] = useState(() => loadAppState());
  const [speechState, setSpeechState] = useState({
    isSpeaking: false,
    speakingId: null,
    lang: null,
    error: null,
  });

  // Active navigation & optional deep-linked item
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedQuestionId, setSelectedQuestionId] = useState(null);
  const [selectedQuestionCategory, setSelectedQuestionCategory] = useState('all');
  const [selectedVocabCategory, setSelectedVocabCategory] = useState('all');

  // Shared floating word tooltip state (ensures only one word tooltip is open at a time)
  const [activeTooltip, setActiveTooltip] = useState(null);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  useEffect(() => {
    return subscribeSpeech(setSpeechState);
  }, []);

  // Close word tooltip on page change or scroll
  useEffect(() => {
    setActiveTooltip(null);
  }, [activePage]);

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

  const toggleFavoriteQuestion = useCallback((questionId) => {
    setAppState((prev) => {
      const exists = prev.favoriteQuestions.includes(questionId);
      return {
        ...prev,
        favoriteQuestions: exists
          ? prev.favoriteQuestions.filter((id) => id !== questionId)
          : [...prev.favoriteQuestions, questionId],
      };
    });
  }, []);

  const toggleFavoriteVocabulary = useCallback((vocabId) => {
    setAppState((prev) => {
      const exists = prev.favoriteVocabulary.includes(vocabId);
      return {
        ...prev,
        favoriteVocabulary: exists
          ? prev.favoriteVocabulary.filter((id) => id !== vocabId)
          : [...prev.favoriteVocabulary, vocabId],
      };
    });
  }, []);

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

  const savePracticeDraft = useCallback((questionId, text) => {
    setAppState((prev) => ({
      ...prev,
      practiceDrafts: {
        ...prev.practiceDrafts,
        [questionId]: text,
      },
    }));
  }, []);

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

  const resetAllProgress = useCallback(() => {
    const fresh = clearAppState();
    setAppState(fresh);
  }, []);

  const averageQuizScore =
    appState.quizHistory.length > 0
      ? Math.round(
          appState.quizHistory.reduce((sum, item) => sum + item.percentage, 0) /
            appState.quizHistory.length
        )
      : 0;

  const value = {
    appState,
    speechState,
    speakText,
    stopSpeech,
    clearSpeechError,
    activePage,
    navigateTo,
    selectedQuestionId,
    setSelectedQuestionId,
    selectedQuestionCategory,
    setSelectedQuestionCategory,
    selectedVocabCategory,
    setSelectedVocabCategory,
    activeTooltip,
    setActiveTooltip,
    toggleFavoriteQuestion,
    toggleFavoriteVocabulary,
    toggleLearnedVocabulary,
    savePracticeDraft,
    recordPracticeSession,
    recordQuizResult,
    resetAllProgress,
    averageQuizScore,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
