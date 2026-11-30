import React from 'react';
import { Volume2, Square, AlertCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AudioControlsBanner() {
  const { speechState, stopSpeech, clearSpeechError } = useApp();

  return (
    <>
      {/* Friendly error toast when Arabic voice or SpeechSynthesis is unavailable */}
      {speechState.error && (
        <div
          role="alert"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 bg-white border border-amber-200 rounded-2xl shadow-tooltip p-4 flex items-start gap-3 animate-fade-in-up"
        >
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#172554]">Voice Unavailable</p>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{speechState.error}</p>
          </div>
          <button
            type="button"
            onClick={clearSpeechError}
            aria-label="Dismiss audio message"
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Global Active Audio Bar */}
      {speechState.isSpeaking && (
        <div className="fixed bottom-4 right-4 z-50 bg-[#172554] text-white rounded-2xl shadow-tooltip px-4 py-3 flex items-center gap-3 animate-fade-in-up border border-blue-400/30">
          <div className="flex items-center gap-1 h-4">
            <span className="w-1 h-3 bg-blue-400 rounded-full animate-pulse-wave" />
            <span
              className="w-1 h-4 bg-violet-400 rounded-full animate-pulse-wave"
              style={{ animationDelay: '0.15s' }}
            />
            <span
              className="w-1 h-2.5 bg-blue-300 rounded-full animate-pulse-wave"
              style={{ animationDelay: '0.3s' }}
            />
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
            <Volume2 className="w-4 h-4 text-blue-300" />
            <span>
              Speaking {speechState.lang === 'ar' ? 'Arabic' : 'English'}...
            </span>
          </div>
          <button
            type="button"
            onClick={stopSpeech}
            className="inline-flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors"
          >
            <Square className="w-3 h-3 fill-current" />
            <span>Stop Audio</span>
          </button>
        </div>
      )}
    </>
  );
}
