
import React from 'react';
import {
  LayoutDashboard,
  MessageSquareQuote,
  PenTool,
  Lightbulb,
  BookOpen,
  HelpCircle,
  Heart,
  BarChart3,
  History,
  Sparkles,
  X,
  Volume2,
  Square,
  Bot,
  LogOut,
  UserRound,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home / Dashboard', shortLabel: 'Dashboard', icon: LayoutDashboard },
  { id: 'questions', label: 'Interview Questions', shortLabel: 'Questions', icon: MessageSquareQuote },
  { id: 'practice', label: 'Practice Mode', shortLabel: 'Practice', icon: PenTool },
  { id: 'tips', label: 'Interview Tips', shortLabel: 'Tips', icon: Lightbulb },
  { id: 'vocabulary', label: 'English Vocabulary', shortLabel: 'Vocabulary', icon: BookOpen },
  { id: 'quiz', label: 'Mini Quiz', shortLabel: 'Mini Quiz', icon: HelpCircle },
  { id: 'favorites', label: 'My Favorites', shortLabel: 'Favorites', icon: Heart },
  { id: 'progress', label: 'My Progress', shortLabel: 'Progress', icon: BarChart3 },
  { id: 'history', label: 'Practice History', shortLabel: 'History', icon: History },
  { id: 'avatar', label: 'AI Speaking Partner', shortLabel: 'AI Partner', icon: Bot },
];

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const {
    activePage,
    navigateTo,
    appState,
    speechState,
    stopSpeech,
    user,
    logout,
  } = useApp();

  const totalFavorites =
    appState.favoriteQuestions.length + appState.favoriteVocabulary.length;

  const handleSelect = (pageId) => {
    navigateTo(pageId);
    if (onCloseMobile) onCloseMobile();
  };

  const handleLogout = async () => {
    try {
      await logout();

      if (onCloseMobile) onCloseMobile();
    } catch (error) {
      console.error('Logout failed:', error);
      alert('Unable to log out. Please try again.');
    }
  };

  const userInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || 'U';

  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/80">
      <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-3 text-left group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>

          <div>
            <span className="block text-lg font-extrabold tracking-tight text-[#172554]">
              Interview<span className="text-[#2563EB]">Mate</span>
            </span>
            <span className="block text-[11px] font-medium text-slate-400">
              English & Interview Coach
            </span>
          </div>
        </button>

        {mobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav
        className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
        aria-label="Main Navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 ${
                isActive
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#6366F1] text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-[#172554]'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`w-[18px] h-[18px] ${
                    isActive ? 'text-white' : 'text-slate-400'
                  }`}
                />
                <span>{item.label}</span>
              </span>

              {item.id === 'favorites' && totalFavorites > 0 && (
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-blue-50 text-[#2563EB]'
                  }`}
                >
                  {totalFavorites}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-3">
        {speechState.isSpeaking && (
          <button
            type="button"
            onClick={stopSpeech}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold transition-colors"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>Stop Active Audio</span>
          </button>
        )}

        <div className="rounded-2xl bg-gradient-to-br from-blue-50 via-indigo-50/70 to-purple-50 border border-blue-100/80 p-3.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB] mb-1">
            <Volume2 className="w-4 h-4" />
            <span>Smart Learning Tip</span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Hover over or tap any English word to see its Arabic meaning and hear its pronunciation.
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
              {userInitial}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#172554] truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-slate-400 truncate">
                {user?.email || ''}
              </p>
            </div>

            <UserRound className="w-4 h-4 text-slate-300 shrink-0" />
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-68 xl:w-72 shrink-0 h-screen sticky top-0 z-30">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#172554]/40 backdrop-blur-xs"
            onClick={onCloseMobile}
          />

          <div className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
