
import React, { useState } from 'react';
import {
  Sparkles,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
  GraduationCap,
  MessageSquare,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AuthPage() {
  const { login, register } = useApp();

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isRegister = mode === 'register';

  const switchMode = () => {
    setMode(isRegister ? 'login' : 'register');
    setError('');
    setName('');
    setEmail('');
    setPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isRegister && name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (password.length < 6) {
      setError('Your password must contain at least 6 characters.');
      return;
    }

    try {
      setLoading(true);

      if (isRegister) {
        await register(name.trim(), email.trim(), password);
      } else {
        await login(email.trim(), password);
      }
    } catch (err) {
      setError(
        err.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 sm:p-6">

      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden grid lg:grid-cols-2 border border-slate-100">

        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-[#172554] via-[#1E40AF] to-[#4F46E5] text-white relative overflow-hidden">

          <div className="absolute w-80 h-80 rounded-full bg-white/5 -top-32 -right-32" />
          <div className="absolute w-64 h-64 rounded-full bg-white/5 -bottom-24 -left-24" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-16">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="w-6 h-6" />
              </div>

              <div>
                <h1 className="text-xl font-extrabold">
                  Interview<span className="text-blue-300">Mate</span>
                </h1>
                <p className="text-xs text-blue-200">
                  English & Interview Coach
                </p>
              </div>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight mb-5">
              Prepare smarter.
              <br />
              Speak confidently.
              <br />
              <span className="text-blue-300">Get hired.</span>
            </h2>

            <p className="text-blue-100 leading-relaxed max-w-md">
              Improve your English, practice real interview questions,
              and build the confidence you need to succeed.
            </p>
          </div>

          <div className="relative z-10 space-y-5">

            <div className="flex items-center gap-4 bg-white/10 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Practice with AI</p>
                <p className="text-xs text-blue-200">
                  Get feedback on your answers
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white/10 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Build your vocabulary</p>
                <p className="text-xs text-blue-200">
                  Learn useful English expressions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white/10 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Track your progress</p>
                <p className="text-xs text-blue-200">
                  See how far your skills have improved
                </p>
              </div>
            </div>

            <p className="text-xs text-blue-200/70 pt-3">
              Your journey to better communication starts here.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">

          <div className="w-full max-w-md">

            {/* Mobile brand */}
            <div className="lg:hidden flex items-center justify-center gap-3 mb-9">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>

              <div>
                <h1 className="text-xl font-extrabold text-[#172554]">
                  Interview<span className="text-[#2563EB]">Mate</span>
                </h1>
                <p className="text-xs text-slate-400">
                  English & Interview Coach
                </p>
              </div>
            </div>

            <div className="mb-8">
              <p className="text-sm font-semibold text-[#2563EB] mb-2">
                {isRegister ? 'GET STARTED' : 'WELCOME BACK'}
              </p>

              <h2 className="text-3xl font-extrabold text-[#172554] mb-3">
                {isRegister ? 'Create your account' : 'Welcome back!'}
              </h2>

              <p className="text-sm text-slate-500 leading-relaxed">
                {isRegister
                  ? 'Create an account to start your interview preparation journey.'
                  : 'Sign in to continue improving your English and interview skills.'}
              </p>
            </div>

            {/* Mode switch */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl mb-7">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  !isRegister
                    ? 'bg-white text-[#2563EB] shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Login
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  isRegister
                    ? 'bg-white text-[#2563EB] shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              {isRegister && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>

                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={60}
                      disabled={loading}
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-[#172554] outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all disabled:opacity-60"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    disabled={loading}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-[#172554] outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete={
                      isRegister ? 'new-password' : 'current-password'
                    }
                    required
                    minLength={6}
                    disabled={loading}
                    className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-[#172554] outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all disabled:opacity-60"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {isRegister && (
                  <p className="text-xs text-slate-400 mt-2">
                    Use at least 6 characters.
                  </p>
                )}
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#6366F1] hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-blue-500/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Please wait...</span>
                  </>
                ) : (
                  <>
                    <span>
                      {isRegister ? 'Create Account' : 'Login to InterviewMate'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-sm text-slate-500 mt-7">
              {isRegister
                ? 'Already have an account?'
                : "Don't have an account?"}

              <button
                type="button"
                onClick={switchMode}
                disabled={loading}
                className="ml-1.5 font-bold text-[#2563EB] hover:text-blue-700 transition-colors"
              >
                {isRegister ? 'Login' : 'Create one'}
              </button>
            </p>

            <p className="text-center text-xs text-slate-400 mt-8">
              © 2026 InterviewMate. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
