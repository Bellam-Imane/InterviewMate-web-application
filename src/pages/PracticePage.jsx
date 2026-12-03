
import React, { useState, useEffect, useMemo } from 'react';
import {
  Shuffle,
  ArrowRight,
  Heart,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Save,
  Sparkles,
  Loader2,
  AlertCircle,
  BookOpen,
  Target,
  Check,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import {
  INTERVIEW_QUESTIONS,
  QUESTION_CATEGORIES,
} from '../data/questionsData';

import SentenceTranslator from '../components/SentenceTranslator';
import TranslatableText from '../components/TranslatableText';

const API_URL = 'http://localhost:3001';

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

  const [answerText, setAnswerText] = useState('');
  const [suggestedAnswer, setSuggestedAnswer] = useState('');

  const [analysis, setAnalysis] = useState(null);

  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [suggestionError, setSuggestionError] = useState('');
  const [analysisError, setAnalysisError] = useState('');
  const [saveError, setSaveError] = useState('');

  const [sessionSavedBanner, setSessionSavedBanner] = useState(false);

  const pool = useMemo(() => {
    if (categoryFilter === 'all') return INTERVIEW_QUESTIONS;

    return INTERVIEW_QUESTIONS.filter(
      (q) => q.categoryId === categoryFilter
    );
  }, [categoryFilter]);

  const currentQuestion = useMemo(() => {
    const found = pool.find((q) => q.id === selectedQuestionId);
    return found || pool[0];
  }, [pool, selectedQuestionId]);

  // Reset question-specific states when the question changes
  useEffect(() => {
    if (!currentQuestion) return;

    setAnswerText(
      appState.practiceDrafts[currentQuestion.id] || ''
    );

    setSuggestedAnswer('');
    setAnalysis(null);

    setSuggestionError('');
    setAnalysisError('');
    setSaveError('');

    setIsSuggesting(false);
    setIsAnalyzing(false);
    setIsSaving(false);

    setSessionSavedBanner(false);
  }, [currentQuestion?.id]);

  const handleTextChange = (value) => {
    setAnswerText(value);

    if (currentQuestion) {
      savePracticeDraft(currentQuestion.id, value);
    }

    // A previous analysis is no longer valid after editing the answer
    setAnalysis(null);
    setAnalysisError('');
    setSaveError('');
    setSessionSavedBanner(false);
  };

  const handleNextQuestion = () => {
    if (!pool.length) return;

    const index = pool.findIndex(
      (q) => q.id === currentQuestion?.id
    );

    const nextIndex = (index + 1) % pool.length;
    setSelectedQuestionId(pool[nextIndex].id);
  };

  const handleRandomQuestion = () => {
    if (pool.length <= 1) return;

    const candidates = pool.filter(
      (q) => q.id !== currentQuestion?.id
    );

    const random =
      candidates[Math.floor(Math.random() * candidates.length)];

    setSelectedQuestionId(random.id);
  };

  // =====================================
  // GEMINI: SUGGEST AN ANSWER
  // =====================================

  const handleSuggestAnswer = async () => {
    if (!currentQuestion || isSuggesting) return;

    setIsSuggesting(true);
    setSuggestionError('');
    setSuggestedAnswer('');
    setSaveError('');
    setSessionSavedBanner(false);

    try {
      const response = await fetch(
        `${API_URL}/api/suggest-answer`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            question: currentQuestion.question,
            level: 'B1',
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || 'Gemini could not suggest an answer.'
        );
      }

      if (!data.suggestedAnswer) {
        throw new Error('Gemini returned an empty suggestion.');
      }

      setSuggestedAnswer(data.suggestedAnswer);
    } catch (error) {
      console.error('Gemini suggestion error:', error);

      setSuggestionError(
        error.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSuggesting(false);
    }
  };

  // =====================================
  // GEMINI: CORRECT AND IMPROVE ANSWER
  // =====================================

  const handleAnalyzeAnswer = async () => {
    if (!currentQuestion || !answerText.trim() || isAnalyzing) {
      return;
    }

    setIsAnalyzing(true);
    setAnalysis(null);
    setAnalysisError('');
    setSaveError('');
    setSessionSavedBanner(false);

    try {
      const response = await fetch(
        `${API_URL}/api/analyze-answer`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            question: currentQuestion.question,
            answer: answerText.trim(),
            sampleAnswer:
              suggestedAnswer ||
              currentQuestion.sampleAnswer ||
              '',
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || 'Gemini could not analyze your answer.'
        );
      }

      if (!data.analysis) {
        throw new Error('Gemini returned an empty analysis.');
      }

      setAnalysis(data.analysis);
    } catch (error) {
      console.error('Gemini analysis error:', error);

      setAnalysisError(
        error.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  // =====================================
  // SAVE COMPLETED SESSION TO MONGODB
  // =====================================

  const handleCompleteSession = async () => {
    if (
      !currentQuestion ||
      !answerText.trim() ||
      isSaving
    ) {
      return;
    }

    setIsSaving(true);
    setSaveError('');
    setSessionSavedBanner(false);

    try {
      const response = await fetch(
        `${API_URL}/api/practice-sessions`,
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            question: currentQuestion.question,
            userAnswer: answerText.trim(),

            suggestedAnswer: suggestedAnswer || '',

            improvedAnswer: analysis?.improvedAnswer || '',

            grammarCorrections:
              analysis?.grammarCorrections || [],

            vocabularyFeedback:
              analysis?.vocabularyFeedback || '',

            strengths: analysis?.strengths || [],

            improvements: analysis?.improvements || [],

            estimatedLevel:
              analysis?.estimatedLevel || 'Not evaluated',

            overallFeedback:
              analysis?.overallFeedback || '',
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || 'Could not save your practice session.'
        );
      }

      // Update local app progress only after MongoDB confirms saving
      recordPracticeSession(currentQuestion.id, answerText.trim());

      setSessionSavedBanner(true);
    } catch (error) {
      console.error('Save practice session error:', error);

      setSaveError(
        error.message || 'Could not save your session. Please try again.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const isFavorite = currentQuestion
    ? appState.favoriteQuestions.includes(currentQuestion.id)
    : false;

  const isPracticed = currentQuestion
    ? appState.practicedQuestions.includes(currentQuestion.id)
    : false;

  const categoryObj = currentQuestion
    ? QUESTION_CATEGORIES.find(
        (c) => c.id === currentQuestion.categoryId
      )
    : null;

  const wordCount = answerText.trim()
    ? answerText.trim().split(/\s+/).length
    : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172554]">
            Practice Mode
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Answer interview questions and improve your English with Gemini.
          </p>
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => {
            const nextCategory = e.target.value;
            setCategoryFilter(nextCategory);

            const nextPool =
              nextCategory === 'all'
                ? INTERVIEW_QUESTIONS
                : INTERVIEW_QUESTIONS.filter(
                    (q) => q.categoryId === nextCategory
                  );

            if (nextPool.length > 0) {
              setSelectedQuestionId(nextPool[0].id);
            }
          }}
          aria-label="Filter questions by category"
          className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-[#172554] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="all">All Categories</option>

          {QUESTION_CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {currentQuestion && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 sm:p-8 space-y-6">

          {/* QUESTION HEADER */}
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
                  Practiced
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">

              <button
                type="button"
                onClick={() =>
                  toggleFavoriteQuestion(currentQuestion.id)
                }
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border ${
                  isFavorite
                    ? 'bg-rose-50 text-rose-600 border-rose-200'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${
                    isFavorite ? 'fill-rose-500 text-rose-500' : ''
                  }`}
                />
                {isFavorite ? 'Saved to Favorites' : 'Save to Favorites'}
              </button>

              <button
                type="button"
                onClick={handleRandomQuestion}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-200 hover:bg-violet-100"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Random
              </button>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#2563EB] text-white hover:bg-blue-700"
              >
                Next Question
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* QUESTION */}
          <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-100">
            <SentenceTranslator
              id={`prac-q-${currentQuestion.id}`}
              resetKey={currentQuestion.id}
              englishText={currentQuestion.question}
              arabicText={currentQuestion.questionAr}
              textClassName="text-xl sm:text-2xl font-bold text-[#172554] leading-snug"
            />
          </div>

          {/* GEMINI SUGGESTION */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleSuggestAnswer}
              disabled={isSuggesting}
              className={`w-full flex items-center justify-center gap-2.5 px-5 py-4 rounded-xl text-sm font-bold transition-all ${
                !isSuggesting
                  ? 'bg-violet-50 text-violet-700 border border-violet-200 hover:bg-violet-100'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {isSuggesting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Gemini is preparing a sample answer...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  {suggestedAnswer ? 'Generate Another Suggestion' : 'Suggest an Answer'}
                </>
              )}
            </button>

            <p className="text-xs text-center text-slate-400">
              Get a sample answer from Gemini before writing your own response.
            </p>

            {suggestionError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-sm text-red-700">
                <AlertCircle className="w-5 h-5 shrink-0" />
                {suggestionError}
              </div>
            )}

            {suggestedAnswer && (
              <div className="rounded-2xl bg-violet-50/70 border border-violet-200 p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-violet-600" />
                  <h3 className="font-bold text-violet-900">
                    Gemini's Sample Answer
                  </h3>
                </div>

                <p className="text-sm text-[#172554] leading-relaxed whitespace-pre-line">
                  {suggestedAnswer}
                </p>

                <p className="text-xs text-violet-700">
                  Use this answer as inspiration. Try to write your own answer with your real experiences.
                </p>
              </div>
            )}
          </div>

          {/* ANSWER INPUT */}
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
              placeholder="Write your interview answer here. Don't worry about mistakes. Gemini will help you improve it."
              className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-sm sm:text-base text-[#172554] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] resize-y leading-relaxed"
            />

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center justify-between gap-3">

              <button
                type="button"
                onClick={handleCompleteSession}
                disabled={!answerText.trim() || isSaving}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  answerText.trim() && !isSaving
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white hover:opacity-95'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving Session...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Complete Practice Session
                  </>
                )}
              </button>

              {answerText && (
                <button
                  type="button"
                  onClick={() => handleTextChange('')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-600 px-3 py-2 rounded-xl hover:bg-red-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Clear Draft
                </button>
              )}
            </div>

            {saveError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-sm text-red-700">
                <AlertCircle className="w-5 h-5 shrink-0" />
                {saveError}
              </div>
            )}

            {sessionSavedBanner && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-2.5 text-sm text-emerald-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  Practice session saved successfully! Total completed sessions:{' '}
                  <strong>{appState.completedPracticeSessions}</strong>.
                </span>
              </div>
            )}
          </div>

          {/* GEMINI ANALYSIS BUTTON */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleAnalyzeAnswer}
              disabled={!answerText.trim() || isAnalyzing}
              className={`w-full flex items-center justify-center gap-2.5 px-5 py-4 rounded-xl text-sm font-bold transition-all ${
                answerText.trim() && !isAnalyzing
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md hover:shadow-lg hover:opacity-95'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Gemini is correcting your answer...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Correct My Answer & Suggest a Better Response
                </>
              )}
            </button>

            <p className="text-xs text-center text-slate-400">
              Gemini will correct your answer first, then suggest a better version based on your ideas.
            </p>
          </div>

          {/* ANALYSIS ERROR */}
          {analysisError && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-sm text-red-700">
              <AlertCircle className="w-5 h-5 shrink-0" />
              {analysisError}
            </div>
          )}

          {/* GEMINI RESULTS */}
          {analysis && (
            <div className="space-y-5 animate-fade-in-up">

              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-violet-600" />
                </div>

                <div>
                  <h2 className="text-lg font-extrabold text-[#172554]">
                    Your Personalized Feedback
                  </h2>
                  <p className="text-xs text-slate-500">
                    Analysis of your own answer
                  </p>
                </div>
              </div>

              {/* LEVEL */}
              {analysis.estimatedLevel && (
                <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-violet-50 border border-blue-100 p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[#172554]">
                      Your Estimated English Level
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Based on this written answer
                    </p>
                  </div>

                  <span className="text-2xl font-extrabold text-violet-700">
                    {analysis.estimatedLevel}
                  </span>
                </div>
              )}

              {/* GRAMMAR */}
              <div className="rounded-2xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-[#172554]">
                    Grammar Corrections
                  </h3>
                </div>

                {analysis.grammarCorrections?.length > 0 ? (
                  analysis.grammarCorrections.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-slate-50 p-4 space-y-2"
                    >
                      <div>
                        <p className="text-xs font-bold text-red-500 mb-1">
                          Your sentence
                        </p>
                        <p className="text-sm text-slate-600 line-through">
                          {item.original}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-bold text-emerald-600 mb-1">
                          Correct sentence
                        </p>
                        <p className="text-sm font-semibold text-[#172554]">
                          {item.corrected}
                        </p>
                      </div>

                      {item.explanation && (
                        <p className="text-xs text-slate-500 pt-1">
                          {item.explanation}
                        </p>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="rounded-xl bg-emerald-50 p-4 flex items-center gap-2 text-sm text-emerald-700">
                    <CheckCircle2 className="w-5 h-5" />
                    No important grammar mistakes were found!
                  </div>
                )}
              </div>

              {/* VOCABULARY */}
              {analysis.vocabularyFeedback && (
                <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
                  <h3 className="font-bold text-[#172554]">
                    Vocabulary Feedback
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {analysis.vocabularyFeedback}
                  </p>
                </div>
              )}

              {/* STRENGTHS */}
              {analysis.strengths?.length > 0 && (
                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-emerald-900">
                      What You Did Well
                    </h3>
                  </div>

                  <ul className="space-y-2">
                    {analysis.strengths.map((item, index) => (
                      <li key={index} className="flex gap-2 text-sm text-emerald-900">
                        <Check className="w-4 h-4 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* IMPROVEMENTS */}
              {analysis.improvements?.length > 0 && (
                <div className="rounded-2xl bg-amber-50/70 border border-amber-100 p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-amber-600" />
                    <h3 className="font-bold text-amber-900">
                      What You Can Improve
                    </h3>
                  </div>

                  <ul className="space-y-2">
                    {analysis.improvements.map((item, index) => (
                      <li key={index} className="flex gap-2 text-sm text-amber-900">
                        <span>•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* IMPROVED ANSWER */}
              {analysis.improvedAnswer && (
                <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-200 p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-violet-600" />
                    <h3 className="font-bold text-[#172554]">
                      A Better Version of Your Answer
                    </h3>
                  </div>

                  <p className="text-sm text-[#172554] leading-relaxed whitespace-pre-line">
                    {analysis.improvedAnswer}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      handleTextChange(analysis.improvedAnswer)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-blue-200 text-blue-700 text-xs font-bold hover:bg-blue-50"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Use This Answer
                  </button>
                </div>
              )}

              {/* FINAL FEEDBACK */}
              {analysis.overallFeedback && (
                <div className="rounded-2xl bg-[#172554] p-5 space-y-2">
                  <h3 className="font-bold text-white">
                    Final Feedback
                  </h3>
                  <p className="text-sm text-blue-100 leading-relaxed">
                    {analysis.overallFeedback}
                  </p>
                </div>
              )}

              <p className="text-xs text-center text-slate-400">
                Your estimated level is approximate and is not an official English assessment.
              </p>
            </div>
          )}

          {/* HELPFUL TIPS */}
          <div className="rounded-2xl bg-amber-50/70 border border-amber-200/70 p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              Helpful Answering Tips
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
