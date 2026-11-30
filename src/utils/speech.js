/**
 * Web Speech API (SpeechSynthesis) manager for InterviewMate.
 * Handles English (en-US preferred) and Arabic voice synthesis,
 * prevents overlapping audio, and reports when Arabic TTS is unavailable.
 */

let activeUtteranceId = 0;
let voicesCache = [];
const listeners = new Set();

let currentState = {
  isSpeaking: false,
  speakingId: null, // identifier of the button/item currently playing
  lang: null,
  error: null,
};

function notify() {
  const snapshot = { ...currentState };
  listeners.forEach((cb) => cb(snapshot));
}

function loadVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    voicesCache = voices;
  }
  return voicesCache;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
  } else {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

export function subscribeSpeech(callback) {
  listeners.add(callback);
  callback({ ...currentState });
  return () => listeners.delete(callback);
}

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function getPreferredVoice(langPrefix) {
  const voices = loadVoices();
  if (!voices.length) return null;

  if (langPrefix === 'en') {
    return (
      voices.find((v) => v.lang === 'en-US' && v.localService) ||
      voices.find((v) => v.lang === 'en-US') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en-us')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
      null
    );
  }

  if (langPrefix === 'ar') {
    return (
      voices.find((v) => v.lang.toLowerCase() === 'ar-sa') ||
      voices.find((v) => v.lang.toLowerCase() === 'ar-eg') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('ar')) ||
      null
    );
  }

  return null;
}

export function hasArabicVoice() {
  return Boolean(getPreferredVoice('ar'));
}

export function stopSpeech() {
  activeUtteranceId += 1;
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
  currentState = {
    isSpeaking: false,
    speakingId: null,
    lang: null,
    error: null,
  };
  notify();
}

export function clearSpeechError() {
  if (currentState.error) {
    currentState = { ...currentState, error: null };
    notify();
  }
}

/**
 * Speak text in English ('en') or Arabic ('ar').
 * @param {string} text
 * @param {'en'|'ar'} lang
 * @param {string} speakingId - UI identifier to highlight active speaker button
 * @returns {{ ok: boolean, message?: string }}
 */
export function speakText(text, lang = 'en', speakingId = 'global') {
  if (!text || !text.trim()) {
    return { ok: false, message: 'Nothing to pronounce.' };
  }

  if (!isSpeechSupported()) {
    const msg = 'Speech pronunciation is not supported in this browser.';
    currentState = { isSpeaking: false, speakingId: null, lang: null, error: msg };
    notify();
    return { ok: false, message: msg };
  }

  // Cancel any existing speech to prevent overlapping audio
  activeUtteranceId += 1;
  const myId = activeUtteranceId;
  const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  if (wasBusy) {
    window.speechSynthesis.cancel();
  }

  // Check Arabic voice availability before pretending audio is playing
  if (lang === 'ar') {
    const arabicVoice = getPreferredVoice('ar');
    if (!arabicVoice) {
      const msg =
        'Arabic pronunciation is unavailable on this device or browser because no Arabic voice is installed. English pronunciation remains available.';
      currentState = {
        isSpeaking: false,
        speakingId: null,
        lang: null,
        error: msg,
      };
      notify();
      return { ok: false, message: msg };
    }
  }

  const utterance = new SpeechSynthesisUtterance(text);
  const voice = getPreferredVoice(lang);

  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
  }

  utterance.rate = lang === 'en' ? 0.95 : 0.95;
  utterance.pitch = 1;

  currentState = {
    isSpeaking: true,
    speakingId,
    lang,
    error: null,
  };
  notify();

  utterance.onend = () => {
    if (activeUtteranceId === myId) {
      currentState = {
        isSpeaking: false,
        speakingId: null,
        lang: null,
        error: null,
      };
      notify();
    }
  };

  utterance.onerror = (event) => {
    if (activeUtteranceId === myId) {
      // 'interrupted' or 'canceled' are normal when switching audio
      const isCancelled = event?.error === 'interrupted' || event?.error === 'canceled';
      currentState = {
        isSpeaking: false,
        speakingId: null,
        lang: null,
        error: isCancelled ? null : 'Could not play audio on this browser. Please try again.',
      };
      notify();
    }
  };

  const startSpeaking = () => {
    if (activeUtteranceId !== myId) return;
    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      currentState = {
        isSpeaking: false,
        speakingId: null,
        lang: null,
        error: 'Unable to start speech synthesis.',
      };
      notify();
    }
  };

  if (wasBusy) {
    setTimeout(startSpeaking, 25);
  } else {
    startSpeaking();
  }
  return { ok: true };
}
