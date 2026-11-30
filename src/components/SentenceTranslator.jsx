import React, { useState, useEffect } from 'react';
import { Languages, Volume2, Square, EyeOff } from 'lucide-react';
import TranslatableText from './TranslatableText';
import { useApp } from '../context/AppContext';

/**
 * Displays an English sentence/paragraph with word-by-word hover/tap translation,
 * plus an explicit "Translate Sentence" toggle that reveals the full Arabic translation
 * alongside "Listen to English", "Listen to Arabic", and "Hide Translation" buttons.
 */
export default function SentenceTranslator({
  id,
  englishText,
  arabicText,
  textClassName = 'text-base text-[#172554] leading-relaxed',
  compact = false,
  resetKey,
}) {
  const [showArabic, setShowArabic] = useState(false);
  const { speechState, speakText, stopSpeech } = useApp();

  // Reset translation visibility when switching questions
  useEffect(() => {
    setShowArabic(false);
  }, [resetKey, id]);

  const enSpeakId = `${id}-en`;
  const arSpeakId = `${id}-ar`;
  const isSpeakingEn = speechState.isSpeaking && speechState.speakingId === enSpeakId;
  const isSpeakingAr = speechState.isSpeaking && speechState.speakingId === arSpeakId;

  return (
    <div className="space-y-3">
      <div className={textClassName}>
        <TranslatableText text={englishText} />
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (isSpeakingEn) {
              stopSpeech();
            } else {
              speakText(englishText, 'en', enSpeakId);
            }
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl font-medium transition-all border ${
            compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs sm:text-sm'
          } ${
            isSpeakingEn
              ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
              : 'bg-blue-50/80 text-blue-700 border-blue-200/80 hover:bg-blue-100'
          }`}
        >
          {isSpeakingEn ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Stop English</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4" />
              <span>Listen to English</span>
            </>
          )}
        </button>

        {!showArabic ? (
          <button
            type="button"
            onClick={() => setShowArabic(true)}
            className={`inline-flex items-center gap-1.5 rounded-xl font-medium bg-violet-50 text-violet-700 border border-violet-200/80 hover:bg-violet-100 transition-all ${
              compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs sm:text-sm'
            }`}
          >
            <Languages className="w-4 h-4" />
            <span>Translate Sentence</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowArabic(false)}
            className={`inline-flex items-center gap-1.5 rounded-xl font-medium bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200/80 transition-all ${
              compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs sm:text-sm'
            }`}
          >
            <EyeOff className="w-4 h-4" />
            <span>Hide Translation</span>
          </button>
        )}
      </div>

      {/* Revealed Arabic translation block */}
      {showArabic && (
        <div className="rounded-xl bg-gradient-to-br from-violet-50/90 via-white to-blue-50/70 border border-violet-200/80 p-4 animate-fade-in-up">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-700">
              Arabic Translation
            </span>
          </div>

          <p className="arabic-text text-base sm:text-lg font-semibold text-[#172554] leading-relaxed">
            {arabicText}
          </p>

          <div className="mt-3 pt-3 border-t border-violet-200/60 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (isSpeakingEn) {
                  stopSpeech();
                } else {
                  speakText(englishText, 'en', enSpeakId);
                }
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                isSpeakingEn
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-blue-700 border-blue-200 hover:bg-blue-50'
              }`}
            >
              {isSpeakingEn ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{isSpeakingEn ? 'Stop Audio' : 'Listen to English'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (isSpeakingAr) {
                  stopSpeech();
                } else {
                  speakText(arabicText, 'ar', arSpeakId);
                }
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                isSpeakingAr
                  ? 'bg-violet-600 text-white border-violet-600'
                  : 'bg-white text-violet-700 border-violet-200 hover:bg-violet-50'
              }`}
            >
              {isSpeakingAr ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{isSpeakingAr ? 'Stop Audio' : 'Listen to Arabic'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowArabic(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 transition-all ml-auto"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Hide Translation</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
