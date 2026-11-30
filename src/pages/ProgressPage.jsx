import React, { useState } from 'react';
import {
  Trophy,
  CheckCircle2,
  BookOpen,
  HelpCircle,
  BarChart3,
  Trash2,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INTERVIEW_QUESTIONS, QUESTION_CATEGORIES } from '../data/questionsData';
import { VOCABULARY_CATEGORIES, VOCABULARY_WORDS } from '../data/vocabularyData';

export default function ProgressPage() {
  const { appState, averageQuizScore, resetAllProgress, navigateTo } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);

  const practicedCount = appState.practicedQuestions.length;
  const totalQuestions = INTERVIEW_QUESTIONS.length;
  const practicedPct = Math.round((practicedCount / totalQuestions) * 100);

  const learnedCount = appState.learnedVocabulary.length;
  const totalVocab = VOCABULARY_WORDS.length;
  const learnedPct = Math.round((learnedCount / totalVocab) * 100);

  const recentQuizzes = appState.quizHistory.slice(0, 8);

  const stats = [
    {
      label: 'Completed Quizzes',
      value: appState.quizHistory.length,
      subtext: 'All quiz categories',
      icon: HelpCircle,
      bg: 'bg-blue-50 text-[#2563EB]',
    },
    {
      label: 'Average Quiz Score',
      value: `${averageQuizScore}%`,
      subtext:
        appState.quizHistory.length > 0
          ? `Best: ${Math.max(...appState.quizHistory.map((q) => q.percentage))}%`
          : 'No quizzes taken yet',
      icon: Trophy,
      bg: 'bg-violet-50 text-[#8B5CF6]',
    },
    {
      label: 'Practiced Questions',
      value: `${practicedCount} / ${totalQuestions}`,
      subtext: `${appState.completedPracticeSessions} total sessions`,
      icon: CheckCircle2,
      bg: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Learned Vocabulary',
      value: `${learnedCount} / ${totalVocab}`,
      subtext: `${learnedPct}% of vocabulary list`,
      icon: BookOpen,
      bg: 'bg-sky-50 text-sky-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172554]">
            My Learning Progress
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            All quiz results, practiced questions, and learned words are saved automatically in your browser.
          </p>
        </div>

        <div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-200 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-xl px-3 py-1.5">
              <span className="text-xs font-semibold text-rose-800">
                Clear all saved data?
              </span>
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 rounded-lg bg-white text-slate-600 text-xs font-semibold border border-slate-200"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    {stat.label}
                  </p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#172554] mt-2">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{stat.subtext}</p>
                </div>
                <div
                  className={`w-11 h-11 rounded-2xl ${stat.bg} flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Learning Progress Indicators & Category Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Question Practice Progress by Category */}
        <section className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#172554]">
                Interview Questions Progress
              </h2>
              <p className="text-xs text-slate-500">
                Overall completion: {practicedPct}% ({practicedCount} of {totalQuestions})
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('practice')}
              className="text-xs font-bold text-[#2563EB] hover:underline inline-flex items-center gap-1"
            >
              <span>Practice</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] rounded-full transition-all duration-500"
              style={{ width: `${practicedPct}%` }}
            />
          </div>

          <div className="space-y-3 pt-1">
            {QUESTION_CATEGORIES.map((cat) => {
              const catQs = INTERVIEW_QUESTIONS.filter((q) => q.categoryId === cat.id);
              const catDone = catQs.filter((q) =>
                appState.practicedQuestions.includes(q.id)
              ).length;
              const pct = Math.round((catDone / catQs.length) * 100);
              return (
                <div key={cat.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#172554]">{cat.name}</span>
                    <span className="text-slate-500">
                      {catDone} / {catQs.length} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2563EB] rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Vocabulary Progress by Category */}
        <section className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#172554]">
                Vocabulary Mastery Progress
              </h2>
              <p className="text-xs text-slate-500">
                Overall mastery: {learnedPct}% ({learnedCount} of {totalVocab} words)
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('vocabulary')}
              className="text-xs font-bold text-[#8B5CF6] hover:underline inline-flex items-center gap-1"
            >
              <span>Learn Words</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#8B5CF6] to-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${learnedPct}%` }}
            />
          </div>

          <div className="space-y-3 pt-1">
            {VOCABULARY_CATEGORIES.map((cat) => {
              const catWords = VOCABULARY_WORDS.filter((w) => w.category === cat);
              const catLearned = catWords.filter((w) =>
                appState.learnedVocabulary.includes(w.id)
              ).length;
              const pct = Math.round((catLearned / catWords.length) * 100);
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#172554]">{cat}</span>
                    <span className="text-slate-500">
                      {catLearned} / {catWords.length} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#8B5CF6] rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recent Quiz Chart & History */}
      <section className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#2563EB]" />
            <h2 className="text-lg font-bold text-[#172554]">Recent Quiz Results</h2>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('quiz')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 text-[#2563EB] text-xs font-bold hover:bg-blue-100 transition-colors"
          >
            <span>Take a Quiz</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentQuizzes.length === 0 ? (
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-100 p-8 text-center space-y-2">
            <p className="text-sm font-bold text-[#172554]">No quizzes completed yet</p>
            <p className="text-xs text-slate-500">
              Complete a 10-question Mini Quiz to see your score chart and recent results here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            {/* Simple Visual Bar Chart */}
            <div className="lg:col-span-6 rounded-2xl bg-[#F8FAFC] border border-slate-100 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                Score Trend (Latest {recentQuizzes.length})
              </p>
              <div className="h-44 flex items-end justify-around gap-2 pt-4 border-b border-slate-200">
                {[...recentQuizzes].reverse().map((q, idx) => (
                  <div
                    key={q.id}
                    className="flex-1 max-w-[44px] flex flex-col items-center gap-1.5 h-full justify-end"
                  >
                    <span className="text-[11px] font-bold text-[#172554]">
                      {q.percentage}%
                    </span>
                    <div
                      className="w-full rounded-t-xl bg-gradient-to-t from-[#2563EB] to-[#8B5CF6] transition-all duration-500 min-h-[8px]"
                      style={{ height: `${Math.max(8, q.percentage)}%` }}
                      title={`${q.categoryName}: ${q.score}/${q.total} (${q.percentage}%)`}
                    />
                    <span className="text-[10px] font-semibold text-slate-400 pb-1">
                      #{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Quiz Table List */}
            <div className="lg:col-span-6 space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {recentQuizzes.map((item) => {
                const formattedDate = new Date(item.date).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-200/80 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#172554] truncate">
                        {item.categoryName}
                      </p>
                      <p className="text-xs text-slate-400 inline-flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3" />
                        <span>{formattedDate}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-xs font-semibold text-slate-600">
                        {item.score}/{item.total}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          item.percentage >= 70
                            ? 'bg-emerald-50 text-emerald-700'
                            : item.percentage >= 50
                            ? 'bg-blue-50 text-[#2563EB]'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {item.percentage}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
