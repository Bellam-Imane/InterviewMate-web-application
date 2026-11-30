import React, { useState, useEffect, useMemo } from 'react';
import {
  Shuffle,
  ArrowRight,
  Heart,
  Eye,
  EyeOff,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Save,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INTERVIEW_QUESTIONS, QUESTION_CATEGORIES } from '../data/questionsData';
import SentenceTranslator from '../components/SentenceTranslator';
import TranslatableText from '../components/TranslatableText';

export default function PracticePage() {
  const {
    appState,
    selectedQuestionId,
    setSelectedQuestionId,
    toggleFavoriteQuestion,
    savePracticeDraft,
    recordPracticeSession,
  } = useApp();

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showSampleAnswer, setShowSampleAnswer] = useState(false);
  const [sessionSavedBanner, setSessionSavedBanner] = useState(false);

  const pool = useMemo(() => {
    if (categoryFilter === 'all') return INTERVIEW_QUESTIONS;
    return INTERVIEW_QUESTIONS.filter((q) => q.categoryId === categoryFilter);
  }, [categoryFilter]);

  const currentQuestion = useMemo(() => {
    const found = pool.find((q) => q.id === selectedQuestionId);
    return found || pool[0];
  }, [pool, selectedQuestionId]);

  const [answerText, setAnswerText] = useState('');

  // Sync draft when switching questions
  useEffect(() => {
    if (currentQuestion) {
      setAnswerText(appState.practiceDrafts[currentQuestion.id] || '');
      setShowSampleAnswer(false);
      setSessionSavedBanner(false);
    }
  }, [currentQuestion?.id]);

  const handleTextChange = (val) => {
    setAnswerText(val);
    if (currentQuestion) {
      savePracticeDraft(currentQuestion.id, val);
    }
  };

  const handleNextQuestion = () => {
    if (!pool.length) return;
    const idx = pool.findIndex((q) => q.id === currentQuestion?.id);
    const nextIdx = (idx + 1) % pool.length;
    setSelectedQuestionId(pool[nextIdx].id);
  };

  const handleRandomQuestion = () => {
    if (pool.length <= 1) return;
    const candidates = pool.filter((q) => q.id !== currentQuestion?.id);
    const random = candidates[Math.floor(Math.random() * candidates.length)];
    setSelectedQuestionId(random.id);
  };

  const handleCompleteSession = () => {
    if (!currentQuestion) return;
    recordPracticeSession(currentQuestion.id, answerText);
    setSessionSavedBanner(true);
  };

  const isFavorite = currentQuestion
    ? appState.favoriteQuestions.includes(currentQuestion.id)
    : false;
  const isPracticed = currentQuestion
    ? appState.practicedQuestions.includes(currentQuestion.id)
    : false;

  const categoryObj = currentQuestion
    ? QUESTION_CATEGORIES.find((c) => c.id === currentQuestion.categoryId)
    : null;

  const wordCount = answerText.trim() ? answerText.trim().split(/\s+/).length : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172554]">
            Practice Mode
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Focus on one question at a time. Draft your own English response, then compare with the sample answer.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={categoryFilter}
            onChange={(e) => {
              const nextCat = e.target.value;
              setCategoryFilter(nextCat);
              const nextPool =
                nextCat === 'all'
                  ? INTERVIEW_QUESTIONS
                  : INTERVIEW_QUESTIONS.filter((q) => q.categoryId === nextCat);
              if (nextPool.length > 0) {
                setSelectedQuestionId(nextPool[0].id);
              }
            }}
            aria-label="Filter practice questions by category"
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-[#172554] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB]"
          >
            <option value="all">All Categories</option>
            {QUESTION_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Focused Practice Card */}
      {currentQuestion && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 sm:p-8 space-y-6">
          {/* Card Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              {categoryObj && (
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full border ${categoryObj.badgeBg}`}
                >
                  {categoryObj.name}
                </span>
              )}
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                {currentQuestion.difficulty}
              </span>
              {isPracticed && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Practiced</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleFavoriteQuestion(currentQuestion.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  isFavorite
                    ? 'bg-rose-50 text-rose-600 border-rose-200'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`}
                />
                <span>{isFavorite ? 'Saved to Favorites' : 'Save to Favorites'}</span>
              </button>

              <button
                type="button"
                onClick={handleRandomQuestion}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-200 hover:bg-violet-100 transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Random</span>
              </button>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#2563EB] text-white hover:bg-blue-700 transition-colors"
              >
                <span>Next Question</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Question Display + Speech + Translation */}
          <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-100">
            <SentenceTranslator
              id={`prac-q-${currentQuestion.id}`}
              resetKey={currentQuestion.id}
              englishText={currentQuestion.question}
              arabicText={currentQuestion.questionAr}
              textClassName="text-xl sm:text-2xl font-bold text-[#172554] leading-snug"
            />
          </div>

          {/* User Answer Textarea */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="practice-answer-input"
                className="text-sm font-bold text-[#172554]"
              >
                Your Answer (in English)
              </label>
              <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                <span>{wordCount} words</span>
                <span className="text-slate-300">|</span>
                <span>{answerText.length} characters</span>
              </div>
            </div>

            <textarea
              id="practice-answer-input"
              rows={6}
              value={answerText}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder="Write your interview answer here... Aim for 3 to 5 clear sentences with a concrete example."
              className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-sm sm:text-base text-[#172554] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all resize-y leading-relaxed"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCompleteSession}
                  disabled={!answerText.trim()}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    answerText.trim()
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white shadow-sm hover:opacity-95'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Save className="w-4 h-4" />
                  <span>Complete Practice Session</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowSampleAnswer((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white border border-slate-200 text-[#172554] hover:bg-slate-50 transition-colors"
                >
                  {showSampleAnswer ? (
                    <>
                      <EyeOff className="w-4 h-4 text-slate-500" />
                      <span>Hide Sample Answer</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4 text-[#8B5CF6]" />
                      <span>Show Sample Answer</span>
                    </>
                  )}
                </button>
              </div>

              {answerText && (
                <button
                  type="button"
                  onClick={() => handleTextChange('')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-600 px-3 py-2 rounded-xl hover:bg-red-50 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear Draft</span>
                </button>
              )}
            </div>

            {sessionSavedBanner && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-2.5 text-sm text-emerald-800 animate-fade-in-up">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  Practice session recorded! Total completed sessions:{' '}
                  <strong>{appState.completedPracticeSessions}</strong>.
                </span>
              </div>
            )}
          </div>

          {/* Revealed Sample Answer */}
          {showSampleAnswer && (
            <div className="rounded-2xl bg-gradient-to-br from-blue-50/60 to-violet-50/60 border border-blue-200/70 p-5 space-y-2 animate-fade-in-up">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B5CF6]">
                <Sparkles className="w-4 h-4" />
                <span>Sample Answer Reference</span>
              </div>
              <SentenceTranslator
                id={`prac-ans-${currentQuestion.id}`}
                resetKey={currentQuestion.id}
                englishText={currentQuestion.sampleAnswer}
                arabicText={currentQuestion.sampleAnswerAr}
                textClassName="text-base text-[#172554] leading-relaxed"
              />
            </div>
          )}

          {/* Helpful Answering Tips */}
          <div className="rounded-2xl bg-amber-50/70 border border-amber-200/70 p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              <span>Helpful Answering Tips</span>
            </div>
            <div className="text-sm text-[#172554] leading-relaxed">
              <TranslatableText text={currentQuestion.explanation} />
            </div>
            <p className="text-xs text-amber-900/75 pt-1">
              Structure tip: Keep your answer focused, use active verbs, and include one specific example or result.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
