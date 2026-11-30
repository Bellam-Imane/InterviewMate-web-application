import React, { useRef, useCallback } from 'react';
import { lookupArabicWord } from '../data/dictionaryData';
import { useApp } from '../context/AppContext';
import WordTooltip from './WordTooltip';

/**
 * Renders English text where every translatable word shows an Arabic tooltip
 * on desktop hover or mobile tap—never displaying Arabic automatically.
 */
export default function TranslatableText({ text, className = '' }) {
  const { activeTooltip, setActiveTooltip } = useApp();
  const hideTimerRef = useRef(null);
  const instanceIdRef = useRef(`tt-${Math.random().toString(36).slice(2, 9)}`);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHide = useCallback(() => {
    clearHideTimer();
    hideTimerRef.current = setTimeout(() => {
      setActiveTooltip((prev) => {
        if (!prev || prev.pinned) return prev;
        if (prev.ownerId === instanceIdRef.current) return null;
        return prev;
      });
    }, 150);
  }, [clearHideTimer, setActiveTooltip]);

  const openForElement = useCallback(
    (el, word, arabic, pinned = false) => {
      clearHideTimer();
      const rect = el.getBoundingClientRect();
      setActiveTooltip({
        ownerId: instanceIdRef.current,
        word,
        arabic,
        rect,
        pinned,
      });
    },
    [clearHideTimer, setActiveTooltip]
  );

  if (!text) return null;

  // Split preserving whitespace tokens
  const tokens = text.split(/(\s+)/);

  const isOwnerActive = activeTooltip && activeTooltip.ownerId === instanceIdRef.current;

  return (
    <>
      <span className={className}>
        {tokens.map((token, idx) => {
          if (/^\s+$/.test(token)) {
            return <React.Fragment key={idx}>{token}</React.Fragment>;
          }

          const match = token.match(/^([^A-Za-z0-9]*)([A-Za-z]+(?:[-'’][A-Za-z0-9]+)*)([^A-Za-z0-9]*)$/);
          if (!match) {
            return <React.Fragment key={idx}>{token}</React.Fragment>;
          }

          const [, leading, coreWord, trailing] = match;
          const entry = lookupArabicWord(coreWord);

          if (!entry) {
            return <React.Fragment key={idx}>{token}</React.Fragment>;
          }

          const isSelected =
            isOwnerActive &&
            activeTooltip.word.toLowerCase() === entry.word.toLowerCase() &&
            activeTooltip.tokenIdx === idx;

          return (
            <React.Fragment key={idx}>
              {leading}
              <span
                data-translatable-word="true"
                tabIndex={0}
                onMouseEnter={(e) => {
                  // Ignore synthesized hover on touch devices if already pinned
                  if (e.nativeEvent?.sourceCapabilities?.firesTouchEvents) return;
                  clearHideTimer();
                  const rect = e.currentTarget.getBoundingClientRect();
                  setActiveTooltip({
                    ownerId: instanceIdRef.current,
                    tokenIdx: idx,
                    word: entry.word,
                    arabic: entry.arabic,
                    rect,
                    pinned: false,
                  });
                }}
                onMouseLeave={scheduleHide}
                onClick={(e) => {
                  e.stopPropagation();
                  const rect = e.currentTarget.getBoundingClientRect();
                  setActiveTooltip((prev) => {
                    const sameWord =
                      prev &&
                      prev.ownerId === instanceIdRef.current &&
                      prev.tokenIdx === idx &&
                      prev.pinned;
                    if (sameWord) return null;
                    return {
                      ownerId: instanceIdRef.current,
                      tokenIdx: idx,
                      word: entry.word,
                      arabic: entry.arabic,
                      rect,
                      pinned: true,
                    };
                  });
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openForElement(e.currentTarget, entry.word, entry.arabic, true);
                  } else if (e.key === 'Escape') {
                    setActiveTooltip(null);
                  }
                }}
                className={`inline rounded px-0.5 -mx-0.5 transition-colors cursor-pointer underline decoration-dotted decoration-blue-300/80 underline-offset-4 hover:bg-blue-50 hover:text-blue-700 hover:decoration-blue-500 ${
                  isSelected ? 'bg-blue-100/80 text-blue-800 decoration-blue-600' : ''
                }`}
              >
                {coreWord}
              </span>
              {trailing}
            </React.Fragment>
          );
        })}
      </span>

      {isOwnerActive && (
        <WordTooltip
          tooltip={activeTooltip}
          onClose={() => setActiveTooltip(null)}
          onTooltipMouseEnter={clearHideTimer}
          onTooltipMouseLeave={scheduleHide}
        />
      )}
    </>
  );
}
