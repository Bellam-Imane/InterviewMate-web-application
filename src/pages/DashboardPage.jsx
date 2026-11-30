import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Heart,
  HelpCircle,
  Lightbulb,
  MessageSquareQuote,
  PenTool,
  Play,
  Sparkles,
  Trophy,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INTERVIEW_QUESTIONS, QUESTION_CATEGORIES } from '../data/questionsData';
import SentenceTranslator from '../components/SentenceTranslator';
import DynamicIcon from '../components/IconMap';

const CATEGORY_DISPLAY_OVERRIDES = {
  experience: 'Work Experience',
};

export default function DashboardPage() {
  const { appState, averageQuizScore, navigateTo } = useApp();

  const totalFavorites =
    appState.favoriteQuestions.length + appState.favoriteVocabulary.length;

  // Deterministic "Daily Interview Question" based on current date
  const dailyQuestion = useMemo(() => {
    const today = new Date();
    const seed = today.getFullYear() * 1000 + today.getMonth() * 40 + today.getDate();
    return INTERVIEW_QUESTIONS[seed % INTERVIEW_QUESTIONS.length];
  }, []);

  const dailyCategory = QUESTION_CATEGORIES.find(
    (c) => c.id === dailyQuestion.categoryId
  );

  const stats = [
    {
      label: 'Total Interview Questions',
      value: INTERVIEW_QUESTIONS.length,
      subtext: 'Across 6 core categories',
      icon: MessageSquareQuote,
      gradient: 'from-blue-500 to-blue-600',
      bg: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Completed Practice Sessions',
      value: appState.completedPracticeSessions,
      subtext: `${appState.practicedQuestions.length} unique questions practiced`,
      icon: CheckCircle2,
      gradient: 'from-violet-500 to-purple-600',
      bg: 'bg-violet-50 text-violet-600',
    },
    {
      label: 'Quiz Average Score',
      value: `${averageQuizScore}%`,
      subtext: `${appState.quizHistory.length} quiz${appState.quizHistory.length === 1 ? '' : 'zes'} completed`,
      icon: Trophy,
      gradient: 'from-indigo-500 to-blue-600',
      bg: 'bg-indigo-50 text-indigo-600',
    },
    {
      label: 'Saved Favorites',
      value: totalFavorites,
      subtext: `${appState.favoriteQuestions.length} questions · ${appState.favoriteVocabulary.length} words`,
      icon: Heart,
      gradient: 'from-purple-500 to-pink-500',
      bg: 'bg-purple-50 text-purple-600',
    },
  ];

  const quickActions = [
    {
      title: 'Practice Interview',
      description: 'Write and refine your answers one question at a time.',
      icon: PenTool,
      page: 'practice',
      accent: 'bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white',
    },
    {
      title: 'Learn Vocabulary',
      description: 'Master 48 high-impact professional English words.',
      icon: BookOpen,
      page: 'vocabulary',
      accent: 'bg-violet-50 text-[#8B5CF6] group-hover:bg-[#8B5CF6] group-hover:text-white',
    },
    {
      title: 'Take a Quiz',
      description: 'Test your vocabulary, grammar, and interview skills.',
      icon: HelpCircle,
      page: 'quiz',
      accent: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
    },
    {
      title: 'Read Interview Tips',
      description: 'Learn body language, confidence, and closing tips.',
      icon: Lightbulb,
      page: 'tips',
      accent: 'bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Hero + Daily Question */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Welcome Banner */}
        <section className="xl:col-span-7 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#8B5CF6] text-white p-6 sm:p-8 shadow-card flex flex-col justify-between">
          {/* Decorative soft circles */}
          <div className="absolute -top-12 -right-12 w-52 h-52 rounded-full bg-white/10 blur-xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-10 w-48 h-48 rounded-full bg-purple-300/15 blur-xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI-Free Smart English Interview Coach</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                Welcome to InterviewMate!
              </h1>

              <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-lg">
                Your journey to interview confidence starts here.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo('practice')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#2563EB] font-bold text-sm shadow-lg shadow-blue-950/20 hover:bg-blue-50 hover:-translate-y-0.5 transition-all"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start Practicing</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('questions')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/25 transition-all"
                >
                  <span>Browse Questions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Friendly Professional SVG Illustration */}
            <div className="md:col-span-5 flex justify-center">
              <svg
                viewBox="0 0 260 220"
                className="w-52 sm:w-60 h-auto drop-shadow-lg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0.92" />
                  </linearGradient>
                  <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>

                {/* Background halo */}
                <circle cx="132" cy="112" r="88" fill="white" fillOpacity="0.12" />
                <circle cx="132" cy="112" r="68" fill="white" fillOpacity="0.1" />

                {/* Main dashboard / notebook card */}
                <rect x="34" y="46" width="188" height="128" rx="18" fill="url(#cardGrad)" />
                <rect x="48" y="62" width="68" height="10" rx="5" fill="#2563EB" fillOpacity="0.2" />
                <rect x="48" y="80" width="112" height="8" rx="4" fill="#172554" fillOpacity="0.15" />
                <rect x="48" y="95" width="92" height="8" rx="4" fill="#172554" fillOpacity="0.1" />

                {/* Progress bar inside card */}
                <rect x="48" y="118" width="160" height="10" rx="5" fill="#E2E8F0" />
                <rect x="48" y="118" width="116" height="10" rx="5" fill="url(#accentGrad)" />

                {/* Candidate avatar badge */}
                <circle cx="72" cy="150" r="14" fill="#DBEAFE" />
                <circle cx="72" cy="146" r="5" fill="#2563EB" />
                <path
                  d="M62 158 C64 152, 80 152, 82 158"
                  stroke="#2563EB"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <rect x="94" y="143" width="66" height="7" rx="3.5" fill="#172554" fillOpacity="0.18" />
                <rect x="94" y="154" width="44" height="6" rx="3" fill="#8B5CF6" fillOpacity="0.35" />

                {/* Floating speech bubble */}
                <rect x="148" y="22" width="84" height="44" rx="14" fill="#FFFFFF" />
                <path d="M168 66 L160 76 L180 66 Z" fill="#FFFFFF" />
                <circle cx="174" cy="44" r="4" fill="#2563EB" />
                <circle cx="190" cy="44" r="4" fill="#6366F1" />
                <circle cx="206" cy="44" r="4" fill="#8B5CF6" />

                {/* Floating checkmark badge */}
                <circle cx="204" cy="146" r="20" fill="#10B981" />
                <path
                  d="M195 146 L201 152 L213 139"
                  stroke="white"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </section>

        {/* Daily Interview Question Card */}
        <section className="xl:col-span-5 bg-white rounded-3xl border border-slate-200/80 shadow-soft p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B5CF6] bg-violet-50 px-3 py-1.5 rounded-full">
                <Calendar className="w-3.5 h-3.5" />
                <span>Daily Interview Question</span>
              </div>
              {dailyCategory && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-[#2563EB]">
                  {dailyCategory.shortName}
                </span>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-100">
              <SentenceTranslator
                id={`daily-${dailyQuestion.id}`}
                englishText={dailyQuestion.question}
                arabicText={dailyQuestion.questionAr}
                textClassName="text-lg font-bold text-[#172554] leading-snug"
                compact
              />
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Tip: Hover or tap any word to check its Arabic meaning, or click{' '}
              <span className="font-semibold text-[#172554]">Translate Sentence</span> for the full sentence.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                navigateTo('questions', {
                  questionId: dailyQuestion.id,
                  questionCategory: dailyQuestion.categoryId,
                })
              }
              className="text-xs sm:text-sm font-semibold text-[#2563EB] hover:text-blue-700 inline-flex items-center gap-1"
            >
              <span>View Sample Answer</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                navigateTo('practice', { questionId: dailyQuestion.id })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white text-xs sm:text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Practice Now</span>
            </button>
          </div>
        </section>
      </div>

      {/* Statistics Cards */}
      <section aria-label="Learning Statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft hover:shadow-card transition-all"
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
                  <div className={`w-11 h-11 rounded-2xl ${stat.bg} flex items-center justify-center shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Learning Categories */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#172554]">Learning Categories</h2>
            <p className="text-sm text-slate-500">
              Explore curated questions, sample answers, and key vocabulary by topic.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('questions', { questionCategory: 'all' })}
            className="text-sm font-semibold text-[#2563EB] hover:text-blue-700 inline-flex items-center gap-1"
          >
            <span>View All Questions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {QUESTION_CATEGORIES.map((category) => {
            const count = INTERVIEW_QUESTIONS.filter(
              (q) => q.categoryId === category.id
            ).length;
            const title = CATEGORY_DISPLAY_OVERRIDES[category.id] || category.name;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  navigateTo('questions', { questionCategory: category.id })
                }
                className="group text-left bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${category.color} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                    >
                      <DynamicIcon name={category.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {count} Questions
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#172554] group-hover:text-[#2563EB] transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#2563EB]">
                  <span>Explore Category</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-[#172554]">Quick Actions</h2>
          <p className="text-sm text-slate-500">
            Jump straight into your next English interview preparation activity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.title}
                type="button"
                onClick={() => navigateTo(action.page)}
                className="group text-left bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft hover:shadow-card hover:border-blue-200 transition-all flex items-start gap-4"
              >
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${action.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#172554] group-hover:text-[#2563EB] transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {action.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
