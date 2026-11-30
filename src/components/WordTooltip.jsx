import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Volume2, Square, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function WordTooltip({
  tooltip,
  onClose,
  onTooltipMouseEnter,
  onTooltipMouseLeave,
}) {
  const { speechState, speakText, stopSpeech } = useApp();
  const tooltipRef = useRef(null);
  const [position, setPosition] = useState(null);

  useEffect(() => {
    if (!tooltip) return;

    const handleOutside = (e) => {
      if (tooltipRef.current && tooltipRef.current.contains(e.target)) return;
      if (e.target.closest('[data-translatable-word="true"]')) return;
      onClose();
    };

    const handleScroll = () => {
      onClose();
    };

    document.addEventListener('pointerdown', handleOutside);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [tooltip, onClose]);

  useLayoutEffect(() => {
    if (!tooltip || !tooltipRef.current) {
      setPosition(null);
      return;
    }

    const { rect } = tooltip;
    const tipRect = tooltipRef.current.getBoundingClientRect();
    const padding = 12;
    const viewportW = document.documentElement.clientWidth || window.innerWidth;

    const centerX = rect.left + rect.width / 2;
    const halfWidth = tipRect.width / 2;
    const minLeft = padding;
    const maxLeft = Math.max(padding, viewportW - padding - tipRect.width);
    const left = Math.max(minLeft, Math.min(maxLeft, centerX - halfWidth));

    const showBelow = rect.top < tipRect.height + 80;
    const top = showBelow
      ? rect.bottom + 8
      : Math.max(76, rect.top - tipRect.height - 8);

    setPosition({ left, top });
  }, [tooltip]);

  if (!tooltip) return null;

  const { word, arabic, rect, pinned } = tooltip;
  const speakId = `word-${word.toLowerCase()}`;
  const isPlayingThis = speechState.isSpeaking && speechState.speakingId === speakId;
  const displayWord = word.charAt(0).toUpperCase() + word.slice(1);

  const fallbackLeft = Math.max(
    12,
    Math.min((document.documentElement.clientWidth || window.innerWidth) - 210, rect.left)
  );
  const fallbackTop = Math.max(12, rect.top - 96);

  return createPortal(
    <div
      ref={tooltipRef}
      role="tooltip"
      onMouseEnter={onTooltipMouseEnter}
      onMouseLeave={onTooltipMouseLeave}
      style={{
        position: 'fixed',
        left: `${position ? position.left : fallbackLeft}px`,
        top: `${position ? position.top : fallbackTop}px`,
        zIndex: 9999,
        visibility: position ? 'visible' : 'hidden',
      }}
    >
      <div className="min-w-[175px] max-w-[250px] bg-white rounded-xl border border-slate-200/90 shadow-tooltip p-3 animate-fade-in-up">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-bold uppercase tracking-wide text-blue-600 truncate">
              {displayWord}
            </div>
            <div className="arabic-text text-base font-bold text-[#172554] mt-0.5 leading-snug">
              {arabic}
            </div>
          </div>
          {pinned && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close translation tooltip"
              className="text-slate-400 hover:text-slate-600 p-0.5 rounded-md hover:bg-slate-100 transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (isPlayingThis) {
                stopSpeech();
              } else {
                speakText(word, 'en', speakId);
              }
            }}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors ${
              isPlayingThis
                ? 'bg-red-50 text-red-600 hover:bg-red-100'
                : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
            }`}
          >
            {isPlayingThis ? (
              <>
                <Square className="w-3 h-3 fill-current" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>Listen</span>
              </>
            )}
          </button>
          <span className="text-[10px] text-slate-400 font-medium">EN → AR</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
