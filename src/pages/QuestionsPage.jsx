import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Heart,
  Volume2,
  Square,
  Lightbulb,
  BookMarked,
  PenTool,
  CheckCircle2,
  Eye,
  EyeOff,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INTERVIEW_QUESTIONS, QUESTION_CATEGORIES } from '../data/questionsData';
import SentenceTranslator from '../components/SentenceTranslator';
import DynamicIcon from '../components/IconMap';
import TranslatableText from '../components/TranslatableText';

export default function QuestionsPage() {
  const {
    appState,
    toggleFavoriteQuestion,
    selectedQuestionId,
    setSelectedQuestionId,
    selectedQuestionCategory,
    setSelectedQuestionCategory,
    navigateTo,
    speechState,
    speakText,
    stopSpeech,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [revealedVocabIds, setRevealedVocabIds] = useState({});

  const filteredQuestions = useMemo(() => {
    return INTERVIEW_QUESTIONS.filter((q) => {
      const matchesCat =
        selectedQuestionCategory === 'all' || q.categoryId === selectedQuestionCategory;
      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCat;
      const matchesText =
        q.question.toLowerCase().includes(query) ||
        q.sampleAnswer.toLowerCase().includes(query) ||
        q.vocabulary.some((v) => v.word.toLowerCase().includes(query));
      return matchesCat && matchesText;
    });
  }, [selectedQuestionCategory, searchQuery]);

  // Ensure an active question is selected whenever filter changes
  const activeQuestion = useMemo(() => {
    const found = filteredQuestions.find((q) => q.id === selectedQuestionId);
    return found || filteredQuestions[0] || null;
  }, [filteredQuestions, selectedQuestionId]);

  useEffect(() => {
    if (activeQuestion && activeQuestion.id !== selectedQuestionId) {
      setSelectedQuestionId(activeQuestion.id);
    }
  }, [activeQuestion, selectedQuestionId, setSelectedQuestionId]);

  // Reset revealed vocabulary meanings when switching questions so Arabic stays hidden by default
  useEffect(() => {
    setRevealedVocabIds({});
  }, [activeQuestion?.id]);

  const activeCategory = activeQuestion
    ? QUESTION_CATEGORIES.find((c) => c.id === activeQuestion.categoryId)
    : null;

  const isFavorite = activeQuestion
    ? appState.favoriteQuestions.includes(activeQuestion.id)
    : false;

  const isPracticed = activeQuestion
    ? appState.practicedQuestions.includes(activeQuestion.id)
    : false;

  const toggleVocabReveal = (word) => {
    setRevealedVocabIds((prev) => ({ ...prev, [word]: !prev[word] }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172554]">
            Interview Questions Library
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Select any question to study sample answers, key vocabulary, pronunciation, and optional Arabic translation.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions or keywords..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#172554] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] shadow-xs"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedQuestionCategory('all')}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
            selectedQuestionCategory === 'all'
              ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-[#172554]'
          }`}
        >
          All Categories ({INTERVIEW_QUESTIONS.length})
        </button>

        {QUESTION_CATEGORIES.map((cat) => {
          const count = INTERVIEW_QUESTIONS.filter((q) => q.categoryId === cat.id).length;
          const active = selectedQuestionCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedQuestionCategory(cat.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                active
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-[#172554]'
              }`}
            >
              <DynamicIcon name={cat.icon} className="w-3.5 h-3.5" />
              <span>{cat.shortName}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-md ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Content Split View */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-10 text-center shadow-soft">
          <p className="text-base font-bold text-[#172554]">No matching questions found</p>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search keyword or switching to All Categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedQuestionCategory('all');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Selector List */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-2.5 max-h-[540px] lg:max-h-[760px] overflow-y-auto pr-1">
            {filteredQuestions.map((item, idx) => {
              const selected = activeQuestion?.id === item.id;
              const fav = appState.favoriteQuestions.includes(item.id);
              const done = appState.practicedQuestions.includes(item.id);
              const cat = QUESTION_CATEGORIES.find((c) => c.id === item.categoryId);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedQuestionId(item.id)}
                  className={`w-full text-left rounded-2xl p-4 border transition-all flex items-start justify-between gap-3 ${
                    selected
                      ? 'bg-gradient-to-r from-blue-50 to-violet-50/70 border-[#2563EB] shadow-sm'
                      : 'bg-white border-slate-200/80 hover:border-blue-200 hover:shadow-soft'
                  }`}
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-slate-400">
                        #{idx + 1}
                      </span>
                      {cat && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {cat.shortName}
                        </span>
                      )}
                      {done && (
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" />
                          Practiced
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm font-semibold leading-snug ${
                        selected ? 'text-[#2563EB]' : 'text-[#172554]'
                      }`}
                    >
                      {item.question}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                    {fav && (
                      <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                    )}
                    <ChevronRight
                      className={`w-4 h-4 ${
                        selected ? 'text-[#2563EB]' : 'text-slate-300'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Question Details */}
          {activeQuestion && (
            <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 sm:p-7 space-y-6">
              {/* Top Meta & Favorite */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  {activeCategory && (
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${activeCategory.badgeBg}`}
                    >
                      <DynamicIcon name={activeCategory.icon} className="w-3.5 h-3.5" />
                      <span>{activeCategory.name}</span>
                    </span>
                  )}
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    {activeQuestion.difficulty}
                  </span>
                  {isPracticed && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Practiced</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleFavoriteQuestion(activeQuestion.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                      isFavorite
                        ? 'bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`}
                    />
                    <span>{isFavorite ? 'Saved' : 'Save Favorite'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      navigateTo('practice', { questionId: activeQuestion.id })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white shadow-sm hover:opacity-95 transition-opacity"
                  >
                    <PenTool className="w-4 h-4" />
                    <span>Practice</span>
                  </button>
                </div>
              </div>

              {/* Interview Question */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Interview Question
                </span>
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-slate-100">
                  <SentenceTranslator
                    id={`q-${activeQuestion.id}`}
                    resetKey={activeQuestion.id}
                    englishText={activeQuestion.question}
                    arabicText={activeQuestion.questionAr}
                    textClassName="text-xl sm:text-2xl font-bold text-[#172554] leading-snug"
                  />
                </div>
              </div>

              {/* Sample Answer */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8B5CF6]">
                  Sample English Answer
                </span>
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-blue-50/40 to-violet-50/40 border border-blue-100/80">
                  <SentenceTranslator
                    id={`ans-${activeQuestion.id}`}
                    resetKey={activeQuestion.id}
                    englishText={activeQuestion.sampleAnswer}
                    arabicText={activeQuestion.sampleAnswerAr}
                    textClassName="text-base text-[#172554] leading-relaxed"
                  />
                </div>
              </div>

              {/* How to Answer Explanation */}
              <div className="rounded-2xl bg-amber-50/70 border border-amber-200/70 p-4 sm:p-5 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  <span>How to Answer</span>
                </div>
                <div className="text-sm text-[#172554] leading-relaxed">
                  <TranslatableText text={activeQuestion.explanation} />
                </div>
              </div>

              {/* Useful Vocabulary */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <BookMarked className="w-4 h-4 text-[#2563EB]" />
                    <span>Useful Vocabulary</span>
                  </div>
                  <span className="text-xs text-slate-400">
                    Click eye icon to reveal Arabic meaning
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeQuestion.vocabulary.map((v) => {
                    const speakId = `qvoc-${activeQuestion.id}-${v.word}`;
                    const isPlaying =
                      speechState.isSpeaking && speechState.speakingId === speakId;
                    const isRevealed = Boolean(revealedVocabIds[v.word]);

                    return (
                      <div
                        key={v.word}
                        className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-[#172554] capitalize">
                            <TranslatableText text={v.word} />
                          </div>
                          {isRevealed && (
                            <div className="arabic-text text-sm font-semibold text-[#8B5CF6] mt-0.5 animate-fade-in-up">
                              {v.arabic}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleVocabReveal(v.word)}
                            title={isRevealed ? 'Hide Arabic meaning' : 'Show Arabic meaning'}
                            aria-label={isRevealed ? 'Hide Arabic meaning' : 'Show Arabic meaning'}
                            className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-violet-700 hover:border-violet-200 transition-colors"
                          >
                            {isRevealed ? (
                              <EyeOff className="w-3.5 h-3.5" />
                            ) : (
                              <Eye className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (isPlaying) {
                                stopSpeech();
                              } else {
                                speakText(v.word, 'en', speakId);
                              }
                            }}
                            title="Listen to pronunciation"
                            aria-label={`Pronounce ${v.word}`}
                            className={`p-2 rounded-lg border transition-colors ${
                              isPlaying
                                ? 'bg-blue-600 border-blue-600 text-white'
                                : 'bg-white border-slate-200 text-blue-600 hover:bg-blue-50'
                            }`}
                          >
                            {isPlaying ? (
                              <Square className="w-3.5 h-3.5 fill-current" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
