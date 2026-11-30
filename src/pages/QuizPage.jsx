import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Sparkles,
  Play,
  ArrowLeft,
} from 'lucide-react';
import { QUIZ_CATEGORIES, QUIZ_QUESTIONS } from '../data/quizData';
import { useApp } from '../context/AppContext';
import DynamicIcon from '../components/IconMap';

function getMotivationalMessage(percentage) {
  if (percentage >= 90) {
    return {
      title: 'Outstanding Performance!',
      message: 'You demonstrated mastery of professional English and interview strategy. You are ready to impress recruiters!',
      badge: 'Expert Level',
      color: 'from-emerald-500 to-teal-600',
    };
  }
  if (percentage >= 70) {
    return {
      title: 'Great Job!',
      message: 'You have a strong foundation. Review the few missed explanations and try another category to sharpen your edge.',
      badge: 'Strong Candidate',
      color: 'from-[#2563EB] to-[#8B5CF6]',
    };
  }
  if (percentage >= 50) {
    return {
      title: 'Good Progress!',
      message: 'You are building solid momentum. Spend a few minutes in Vocabulary and Interview Tips, then retake this quiz!',
      badge: 'Growing Confidence',
      color: 'from-indigo-500 to-blue-600',
    };
  }
  return {
    title: 'Keep Practicing — Every Step Counts!',
    message: 'Learning interview English takes repetition. Explore the Questions Library and Vocabulary Builder, then come back stronger!',
    badge: 'Keep Going',
    color: 'from-amber-500 to-orange-500',
  };
}

export default function QuizPage() {
  const { recordQuizResult, appState } = useApp();

  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [answersLog, setAnswersLog] = useState([]);
  const [isFinished, setIsFinished] = useState(false);

  const activeCategory = QUIZ_CATEGORIES.find((c) => c.id === activeCategoryId);
  const questions = activeCategoryId ? QUIZ_QUESTIONS[activeCategoryId] || [] : [];
  const currentQuestion = questions[currentIndex];

  const startQuiz = (categoryId) => {
    setActiveCategoryId(categoryId);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setAnswersLog([]);
    setIsFinished(false);
  };

  const handleSelectOption = (optionIndex) => {
    if (selectedOption !== null) return; // prevent changing answer after immediate feedback
    setSelectedOption(optionIndex);

    const isCorrect = optionIndex === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setAnswersLog((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selected: optionIndex,
        correct: currentQuestion.correctIndex,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const total = questions.length;
      const percentage = Math.round((score / total) * 100);
      recordQuizResult({
        categoryId: activeCategoryId,
        categoryName: activeCategory?.name || 'Quiz',
        score,
        total,
        percentage,
      });
      setIsFinished(true);
    }
  };

  // 1. Category Selection View
  if (!activeCategoryId) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172554]">
            Mini Quiz Arena
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Choose a category below to start a 10-question interactive quiz with instant explanations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {QUIZ_CATEGORIES.map((cat) => {
            const catCount = (QUIZ_QUESTIONS[cat.id] || []).length;
            const pastAttempts = appState.quizHistory.filter(
              (h) => h.categoryId === cat.id
            );
            const bestScore =
              pastAttempts.length > 0
                ? Math.max(...pastAttempts.map((h) => h.percentage))
                : null;

            return (
              <div
                key={cat.id}
                className="bg-white rounded-3xl border border-slate-200/80 shadow-soft hover:shadow-card transition-all p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.color} text-white flex items-center justify-center shadow-sm`}
                    >
                      <DynamicIcon name={cat.icon} className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      {bestScore !== null && (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                          Best: {bestScore}%
                        </span>
                      )}
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                        {catCount} Questions
                      </span>
                    </div>
                  </div>

                  <h2 className="text-lg font-bold text-[#172554]">{cat.name}</h2>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => startQuiz(cat.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white text-sm font-bold shadow-sm hover:opacity-95 transition-opacity"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start 10-Question Quiz</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Final Score Summary View
  if (isFinished) {
    const total = questions.length;
    const percentage = Math.round((score / total) * 100);
    const feedback = getMotivationalMessage(percentage);

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
          <div
            className={`bg-gradient-to-r ${feedback.color} text-white p-8 text-center space-y-3`}
          >
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-xs mx-auto flex items-center justify-center">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/20">
              {feedback.badge}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{feedback.title}</h1>
            <p className="text-sm text-white/90 max-w-md mx-auto leading-relaxed">
              {feedback.message}
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-100 p-4">
                <p className="text-xs font-semibold text-slate-500">Category</p>
                <p className="text-sm font-bold text-[#172554] mt-1">
                  {activeCategory?.name}
                </p>
              </div>
              <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4">
                <p className="text-xs font-semibold text-blue-700">Final Score</p>
                <p className="text-2xl font-extrabold text-[#2563EB] mt-0.5">
                  {score} / {total}
                </p>
              </div>
              <div className="rounded-2xl bg-violet-50 border border-violet-100 p-4">
                <p className="text-xs font-semibold text-violet-700">Percentage</p>
                <p className="text-2xl font-extrabold text-[#8B5CF6] mt-0.5">
                  {percentage}%
                </p>
              </div>
            </div>

            {/* Quick Answer Breakdown */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Question Breakdown
              </p>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {answersLog.map((item, idx) => (
                  <div
                    key={item.questionId}
                    className={`h-9 rounded-xl flex items-center justify-center text-xs font-bold border ${
                      item.isCorrect
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}
                  >
                    Q{idx + 1}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => startQuiz(activeCategoryId)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white text-sm font-bold shadow-sm hover:opacity-95"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart Quiz</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveCategoryId(null)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-[#172554] text-sm font-bold hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Categories</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Active Question View
  const progressPercent = ((currentIndex + (selectedOption !== null ? 1 : 0)) / questions.length) * 100;
  const isAnswered = selectedOption !== null;
  const isCorrectSelection =
    isAnswered && selectedOption === currentQuestion.correctIndex;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setActiveCategoryId(null)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#172554]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Categories</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-[#2563EB]">
            {activeCategory?.name}
          </span>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-violet-50 text-[#8B5CF6]">
            Score: {score} / {questions.length}
          </span>
        </div>
      </div>

      {/* Quiz Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 sm:p-8 space-y-6">
        {/* Progress Indicator */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span>{Math.round(progressPercent)}% Complete</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <h2 className="text-lg sm:text-xl font-bold text-[#172554] leading-snug">
          {currentQuestion.question}
        </h2>

        {/* Answer Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx];
            const isThisSelected = selectedOption === idx;
            const isThisCorrect = idx === currentQuestion.correctIndex;

            let optionClasses =
              'bg-[#F8FAFC] border-slate-200 text-[#172554] hover:border-blue-300 hover:bg-blue-50/40';
            if (isAnswered) {
              if (isThisCorrect) {
                optionClasses =
                  'bg-emerald-50 border-emerald-400 text-emerald-950 ring-1 ring-emerald-300';
              } else if (isThisSelected) {
                optionClasses =
                  'bg-rose-50 border-rose-400 text-rose-950 ring-1 ring-rose-300';
              } else {
                optionClasses = 'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-2xl border font-medium text-sm sm:text-base transition-all flex items-center justify-between gap-3 ${optionClasses}`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 ${
                      isAnswered && isThisCorrect
                        ? 'bg-emerald-600 text-white'
                        : isAnswered && isThisSelected
                        ? 'bg-rose-600 text-white'
                        : 'bg-white border border-slate-200 text-[#172554]'
                    }`}
                  >
                    {letter}
                  </span>
                  <span>{option}</span>
                </span>

                {isAnswered && isThisCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {isAnswered && isThisSelected && !isThisCorrect && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback + Explanation */}
        {isAnswered && (
          <div
            className={`rounded-2xl p-4 sm:p-5 border space-y-2 animate-fade-in-up ${
              isCorrectSelection
                ? 'bg-emerald-50/80 border-emerald-200'
                : 'bg-amber-50/80 border-amber-200'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-bold">
              {isCorrectSelection ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span className="text-emerald-800">Correct Answer!</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-amber-600" />
                  <span className="text-amber-900">
                    Correct Answer: {currentQuestion.options[currentQuestion.correctIndex]}
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-[#172554] leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Next Button */}
        {isAnswered && (
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white text-sm font-bold shadow-sm hover:opacity-95 transition-opacity"
            >
              <span>
                {currentIndex + 1 < questions.length
                  ? 'Next Question'
                  : 'View Final Results'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
