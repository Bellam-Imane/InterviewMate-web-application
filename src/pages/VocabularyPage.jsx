import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Volume2,
  Square,
  Heart,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
  Calendar,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VOCABULARY_CATEGORIES, VOCABULARY_WORDS } from '../data/vocabularyData';
import TranslatableText from '../components/TranslatableText';

export default function VocabularyPage() {
  const {
    appState,
    toggleFavoriteVocabulary,
    toggleLearnedVocabulary,
    selectedVocabCategory,
    setSelectedVocabCategory,
    speechState,
    speakText,
    stopSpeech,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState({});

  // Word of the Day deterministic by date
  const wordOfTheDay = useMemo(() => {
    const today = new Date();
    const seed = today.getFullYear() * 1000 + today.getMonth() * 35 + today.getDate();
    return VOCABULARY_WORDS[seed % VOCABULARY_WORDS.length];
  }, []);

  // Reset revealed Arabic meanings when changing category filter
  useEffect(() => {
    setRevealedIds({});
  }, [selectedVocabCategory]);

  const filteredWords = useMemo(() => {
    return VOCABULARY_WORDS.filter((item) => {
      const matchesCat =
        selectedVocabCategory === 'all' || item.category === selectedVocabCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCat;
      return (
        matchesCat &&
        (item.word.toLowerCase().includes(q) ||
          item.synonym.toLowerCase().includes(q) ||
          item.example.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q))
      );
    });
  }, [selectedVocabCategory, searchQuery]);

  const toggleReveal = (id) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const wotdSpeakId = `wotd-${wordOfTheDay.id}`;
  const isWotdPlaying =
    speechState.isSpeaking && speechState.speakingId === wotdSpeakId;
  const isWotdFav = appState.favoriteVocabulary.includes(wordOfTheDay.id);
  const isWotdLearned = appState.learnedVocabulary.includes(wordOfTheDay.id);
  const isWotdRevealed = Boolean(revealedIds[`wotd-${wordOfTheDay.id}`]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172554]">
            English Vocabulary Builder
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Learn {VOCABULARY_WORDS.length} high-impact professional words. Hover or tap words inside examples to translate instantly.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search word, synonym, or example..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#172554] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB]"
          />
        </div>
      </div>

      {/* Word of the Day Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#8B5CF6] text-white p-6 sm:p-7 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/20">
                <Calendar className="w-3.5 h-3.5" />
                <span>Word of the Day</span>
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/15">
                {wordOfTheDay.category}
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10">
                {wordOfTheDay.partOfSpeech}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {wordOfTheDay.word}
              </h2>
              <span className="text-sm text-blue-100">
                Synonym: <strong className="text-white">{wordOfTheDay.synonym}</strong>
              </span>
            </div>

            {isWotdRevealed && (
              <div className="arabic-text inline-block bg-white/15 backdrop-blur-xs px-3.5 py-1.5 rounded-xl text-base font-bold text-white animate-fade-in-up">
                {wordOfTheDay.arabic}
              </div>
            )}

            <p className="text-sm sm:text-base text-blue-50 leading-relaxed">
              &ldquo;{wordOfTheDay.example}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (isWotdPlaying) stopSpeech();
                else speakText(wordOfTheDay.word, 'en', wotdSpeakId);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#2563EB] font-bold text-xs sm:text-sm hover:bg-blue-50 transition-colors shadow-sm"
            >
              {isWotdPlaying ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>Pronounce</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleReveal(`wotd-${wordOfTheDay.id}`)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm border border-white/25 transition-colors"
            >
              {isWotdRevealed ? (
                <>
                  <EyeOff className="w-4 h-4" />
                  <span>Hide Arabic</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4" />
                  <span>Show Arabic</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleFavoriteVocabulary(wordOfTheDay.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm border transition-colors ${
                isWotdFav
                  ? 'bg-rose-500 border-rose-400 text-white'
                  : 'bg-white/15 border-white/25 text-white hover:bg-white/25'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWotdFav ? 'fill-white' : ''}`} />
              <span>{isWotdFav ? 'Saved' : 'Favorite'}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleLearnedVocabulary(wordOfTheDay.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm border transition-colors ${
                isWotdLearned
                  ? 'bg-emerald-500 border-emerald-400 text-white'
                  : 'bg-white/15 border-white/25 text-white hover:bg-white/25'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isWotdLearned ? 'Learned' : 'Mark Learned'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedVocabCategory('all')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
              selectedVocabCategory === 'all'
                ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            All Words ({VOCABULARY_WORDS.length})
          </button>

          {VOCABULARY_CATEGORIES.map((cat) => {
            const count = VOCABULARY_WORDS.filter((w) => w.category === cat).length;
            const active = selectedVocabCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedVocabCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                  active
                    ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-[#8B5CF6]" />
          <span>
            {appState.learnedVocabulary.length} / {VOCABULARY_WORDS.length} learned
          </span>
        </div>
      </div>

      {/* Vocabulary Cards Grid */}
      {filteredWords.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-10 text-center shadow-soft">
          <p className="text-base font-bold text-[#172554]">No vocabulary words found</p>
          <p className="text-sm text-slate-500 mt-1">
            Try another keyword or switch category filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedVocabCategory('all');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
          >
            Show All Vocabulary
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredWords.map((item) => {
            const wordSpeakId = `voc-word-${item.id}`;
            const exSpeakId = `voc-ex-${item.id}`;
            const isPlayingWord =
              speechState.isSpeaking && speechState.speakingId === wordSpeakId;
            const isPlayingEx =
              speechState.isSpeaking && speechState.speakingId === exSpeakId;
            const isFav = appState.favoriteVocabulary.includes(item.id);
            const isLearned = appState.learnedVocabulary.includes(item.id);
            const isRevealed = Boolean(revealedIds[item.id]);

            return (
              <article
                key={item.id}
                className={`bg-white rounded-2xl border p-5 shadow-soft hover:shadow-card transition-all flex flex-col justify-between space-y-4 ${
                  isLearned ? 'border-emerald-200' : 'border-slate-200/80'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Badges & Favorite */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2563EB]">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {item.partOfSpeech}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFavoriteVocabulary(item.id)}
                      aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        isFav
                          ? 'bg-rose-50 border-rose-200 text-rose-500'
                          : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-rose-500'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
                    </button>
                  </div>

                  {/* English Word + Pronunciation */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-[#172554]">
                      <TranslatableText text={item.word} />
                    </h3>

                    <button
                      type="button"
                      onClick={() => {
                        if (isPlayingWord) stopSpeech();
                        else speakText(item.word, 'en', wordSpeakId);
                      }}
                      title="Pronounce word"
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                        isPlayingWord
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-blue-50 border-blue-200 text-[#2563EB] hover:bg-blue-100'
                      }`}
                    >
                      {isPlayingWord ? (
                        <Square className="w-3 h-3 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isPlayingWord ? 'Stop' : 'Listen'}</span>
                    </button>
                  </div>

                  {/* Synonym */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
                    <span>Synonym:</span>
                    <span className="font-semibold text-[#172554]">
                      <TranslatableText text={item.synonym} />
                    </span>
                  </div>

                  {/* Arabic Translation (Hidden by default) */}
                  {isRevealed && (
                    <div className="rounded-xl bg-violet-50 border border-violet-200/80 px-3.5 py-2.5 animate-fade-in-up space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-violet-700 block">
                        Arabic Meaning
                      </span>
                      <p className="arabic-text text-base font-bold text-[#172554]">
                        {item.arabic}
                      </p>
                    </div>
                  )}

                  {/* Example Sentence with Word Hover Translation */}
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-100 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Example Sentence
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (isPlayingEx) stopSpeech();
                          else speakText(item.example, 'en', exSpeakId);
                        }}
                        className={`text-[11px] font-semibold inline-flex items-center gap-1 ${
                          isPlayingEx ? 'text-red-600' : 'text-[#2563EB] hover:underline'
                        }`}
                      >
                        {isPlayingEx ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3 h-3" />
                            <span>Hear Example</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-sm text-[#172554] leading-relaxed">
                      <TranslatableText text={item.example} />
                    </p>
                  </div>
                </div>

                {/* Card Footer Controls */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => toggleReveal(item.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-violet-50 text-violet-700 hover:bg-violet-100 transition-colors"
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide Meaning</span>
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
                    onClick={() => toggleLearnedVocabulary(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                      isLearned
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isLearned ? 'Learned' : 'Mark Learned'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
