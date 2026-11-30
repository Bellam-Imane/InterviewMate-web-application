import React, { useState, useMemo } from 'react';
import {
  Heart,
  Search,
  Trash2,
  ArrowUpRight,
  BookOpen,
  MessageSquareQuote,
  Volume2,
  Square,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INTERVIEW_QUESTIONS, QUESTION_CATEGORIES } from '../data/questionsData';
import { VOCABULARY_WORDS } from '../data/vocabularyData';
import SentenceTranslator from '../components/SentenceTranslator';
import TranslatableText from '../components/TranslatableText';

export default function FavoritesPage() {
  const {
    appState,
    toggleFavoriteQuestion,
    toggleFavoriteVocabulary,
    navigateTo,
    speechState,
    speakText,
    stopSpeech,
  } = useApp();

  const [filterType, setFilterType] = useState('all'); // 'all' | 'questions' | 'vocabulary'
  const [searchQuery, setSearchQuery] = useState('');
  const [revealedVocab, setRevealedVocab] = useState({});

  const savedQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INTERVIEW_QUESTIONS.filter((item) => {
      if (!appState.favoriteQuestions.includes(item.id)) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.sampleAnswer.toLowerCase().includes(q)
      );
    });
  }, [appState.favoriteQuestions, searchQuery]);

  const savedVocabulary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOCABULARY_WORDS.filter((item) => {
      if (!appState.favoriteVocabulary.includes(item.id)) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.synonym.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
      );
    });
  }, [appState.favoriteVocabulary, searchQuery]);

  const totalCount =
    appState.favoriteQuestions.length + appState.favoriteVocabulary.length;

  const showQuestions = filterType === 'all' || filterType === 'questions';
  const showVocab = filterType === 'all' || filterType === 'vocabulary';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172554]">
            My Favorites
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review your saved interview questions and vocabulary words in one place.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved items..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#172554] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB]"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: `All Saved (${totalCount})` },
          { id: 'questions', label: `Questions (${appState.favoriteQuestions.length})` },
          { id: 'vocabulary', label: `Vocabulary (${appState.favoriteVocabulary.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterType(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
              filterType === tab.id
                ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Empty State */}
      {totalCount === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-10 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-500 mx-auto flex items-center justify-center">
            <Heart className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[#172554]">No Favorites Saved Yet</h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Click the heart icon on any interview question or vocabulary word to save it here for quick revision.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigateTo('questions')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-semibold hover:bg-blue-700"
            >
              <MessageSquareQuote className="w-4 h-4" />
              <span>Browse Questions</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('vocabulary')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-50 text-violet-700 border border-violet-200 text-sm font-semibold hover:bg-violet-100"
            >
              <BookOpen className="w-4 h-4" />
              <span>Explore Vocabulary</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Saved Questions */}
          {showQuestions && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <MessageSquareQuote className="w-5 h-5 text-[#2563EB]" />
                <h2 className="text-lg font-bold text-[#172554]">
                  Saved Interview Questions ({savedQuestions.length})
                </h2>
              </div>

              {savedQuestions.length === 0 ? (
                <p className="text-sm text-slate-500 bg-white rounded-2xl border border-slate-200/80 p-5">
                  No saved questions match your current filter.
                </p>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {savedQuestions.map((q) => {
                    const cat = QUESTION_CATEGORIES.find((c) => c.id === q.categoryId);
                    return (
                      <div
                        key={q.id}
                        className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-5 flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            {cat && (
                              <span
                                className={`text-xs font-bold px-2.5 py-1 rounded-full border ${cat.badgeBg}`}
                              >
                                {cat.shortName}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => toggleFavoriteQuestion(q.id)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 px-2.5 py-1 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>

                          <SentenceTranslator
                            id={`fav-q-${q.id}`}
                            englishText={q.question}
                            arabicText={q.questionAr}
                            textClassName="text-base font-bold text-[#172554] leading-snug"
                            compact
                          />
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              navigateTo('questions', {
                                questionId: q.id,
                                questionCategory: q.categoryId,
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline"
                          >
                            <span>Open Full Question & Answer</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => navigateTo('practice', { questionId: q.id })}
                            className="px-3 py-1.5 rounded-lg bg-blue-50 text-[#2563EB] text-xs font-semibold hover:bg-blue-100 transition-colors"
                          >
                            Practice
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Saved Vocabulary */}
          {showVocab && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#8B5CF6]" />
                <h2 className="text-lg font-bold text-[#172554]">
                  Saved Vocabulary Words ({savedVocabulary.length})
                </h2>
              </div>

              {savedVocabulary.length === 0 ? (
                <p className="text-sm text-slate-500 bg-white rounded-2xl border border-slate-200/80 p-5">
                  No saved vocabulary words match your current filter.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {savedVocabulary.map((v) => {
                    const speakId = `fav-voc-${v.id}`;
                    const isPlaying =
                      speechState.isSpeaking && speechState.speakingId === speakId;
                    const isRevealed = Boolean(revealedVocab[v.id]);

                    return (
                      <div
                        key={v.id}
                        className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-5 flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-50 text-[#8B5CF6]">
                              {v.category}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleFavoriteVocabulary(v.id)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 px-2 py-1 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-lg font-extrabold text-[#172554]">
                              {v.word}
                            </h3>
                            <button
                              type="button"
                              onClick={() => {
                                if (isPlaying) stopSpeech();
                                else speakText(v.word, 'en', speakId);
                              }}
                              className={`p-2 rounded-xl border transition-colors ${
                                isPlaying
                                  ? 'bg-blue-600 border-blue-600 text-white'
                                  : 'bg-blue-50 border-blue-200 text-[#2563EB] hover:bg-blue-100'
                              }`}
                              aria-label={`Pronounce ${v.word}`}
                            >
                              {isPlaying ? (
                                <Square className="w-3.5 h-3.5 fill-current" />
                              ) : (
                                <Volume2 className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>

                          <p className="text-xs text-slate-500">
                            Synonym: <strong className="text-[#172554]">{v.synonym}</strong>
                          </p>

                          {isRevealed && (
                            <p className="arabic-text text-base font-bold text-[#8B5CF6] bg-violet-50 px-3 py-1.5 rounded-xl animate-fade-in-up">
                              {v.arabic}
                            </p>
                          )}

                          <p className="text-xs text-slate-600 leading-relaxed bg-[#F8FAFC] p-3 rounded-xl border border-slate-100">
                            <TranslatableText text={v.example} />
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedVocab((prev) => ({
                                ...prev,
                                [v.id]: !prev[v.id],
                              }))
                            }
                            className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:underline"
                          >
                            {isRevealed ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Hide Arabic</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Show Arabic</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              navigateTo('vocabulary', { vocabCategory: v.category })
                            }
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline"
                          >
                            <span>Open Category</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
