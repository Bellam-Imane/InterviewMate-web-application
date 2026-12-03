
import React, { useState } from 'react';
import { Menu, Sparkles, Volume2, Square, Loader2 } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar, { NAV_ITEMS } from './components/Sidebar';
import AudioControlsBanner from './components/AudioControlsBanner';

import DashboardPage from './pages/DashboardPage';
import QuestionsPage from './pages/QuestionsPage';
import PracticePage from './pages/PracticePage';
import TipsPage from './pages/TipsPage';
import VocabularyPage from './pages/VocabularyPage';
import QuizPage from './pages/QuizPage';
import FavoritesPage from './pages/FavoritesPage';
import ProgressPage from './pages/ProgressPage';
import HistoryPage from './pages/HistoryPage';
import AvatarPage from './pages/AvatarPage';
import AuthPage from './pages/AuthPage';

function AppShell() {
  const { activePage, navigateTo, speechState, stopSpeech } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentNav =
    NAV_ITEMS.find((item) => item.id === activePage) || NAV_ITEMS[0];

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'questions':
        return <QuestionsPage />;
      case 'practice':
        return <PracticePage />;
      case 'tips':
        return <TipsPage />;
      case 'vocabulary':
        return <VocabularyPage />;
      case 'quiz':
        return <QuizPage />;
      case 'favorites':
        return <FavoritesPage />;
      case 'progress':
        return <ProgressPage />;
      case 'history':
        return <HistoryPage />;
      case 'avatar':
        return <AvatarPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#172554]">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-[#172554] hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className="lg:hidden flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base text-[#172554]">
                Interview<span className="text-[#2563EB]">Mate</span>
              </span>
            </button>

            <div className="hidden lg:flex items-center gap-2 text-sm">
              <span className="text-slate-400 font-medium">InterviewMate</span>
              <span className="text-slate-300">/</span>
              <span className="font-bold text-[#172554]">
                {currentNav.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {speechState.isSpeaking && (
              <button
                type="button"
                onClick={stopSpeech}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 text-red-600 border border-red-200 text-xs font-bold hover:bg-red-100 transition-colors"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>Stop Audio</span>
              </button>
            )}

            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50/80 border border-blue-100 text-xs font-semibold text-[#2563EB]">
              <Volume2 className="w-3.5 h-3.5" />
              <span>Hover or tap words for Arabic</span>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-7xl w-full mx-auto">
          {renderPage()}
        </main>
      </div>

      <AudioControlsBanner />
    </div>
  );
}

function AppGate() {
  const { user, authLoading } = useApp();

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC]">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] flex items-center justify-center text-white shadow-lg shadow-blue-500/20 mb-5">
          <Sparkles className="w-7 h-7" />
        </div>
        <Loader2 className="w-6 h-6 text-blue-600 animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-500">
          Checking your session...
        </p>
        <p className="text-xs text-slate-400 mt-2">
          Welcome to InterviewMate
        </p>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return <AppShell />;
}

export default function App() {
  return (
    <AppProvider>
      <AppGate />
    </AppProvider>
  );
}
