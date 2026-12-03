import React, { useCallback, useEffect, useState } from 'react';
import {
  History,
  Calendar,
  MessageSquare,
  BookOpen,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Loader2,
  Target,
  Lightbulb,
  Trash2,
} from 'lucide-react';

const API_URL = 'http://localhost:3001';

function formatDate(date) {
  if (!date) return 'Date unavailable';

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Date unavailable';
  }

  return parsedDate.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function DetailSection({ title, icon: Icon, children, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
    green: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
  };

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colors[color]}`}>
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="font-bold text-[#172554] text-sm">{title}</h3>
      </div>

      {children}
    </section>
  );
}

export default function HistoryPage() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [expandedSession, setExpandedSession] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchSessions = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `${API_URL}/api/practice-sessions`,
        {
          method: 'GET',
          credentials: 'include',
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || 'Unable to load your practice history.'
        );
      }

      setSessions(Array.isArray(data.sessions) ? data.sessions : []);
    } catch (err) {
      console.error('History loading error:', err);
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  const toggleSession = (sessionId) => {
    setExpandedSession((current) =>
      current === sessionId ? null : sessionId
    );
  };

  // DELETE A PRACTICE SESSION
  const deleteSession = async (sessionId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this practice session? This action cannot be undone.'
    );

    if (!confirmed) return;

    setDeletingId(sessionId);
    setDeleteError('');

    try {
      const response = await fetch(
        `${API_URL}/api/practice-sessions/${sessionId}`,
        {
          method: 'DELETE',
          credentials: 'include',
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || 'Unable to delete this practice session.'
        );
      }

      setSessions((currentSessions) =>
        currentSessions.filter(
          (session) => (session._id || session.id) !== sessionId
        )
      );

      setExpandedSession((current) =>
        current === sessionId ? null : current
      );

    } catch (err) {
      console.error('Delete session error:', err);
      setDeleteError(err.message || 'Failed to delete session.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <History className="w-5 h-5" />
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Your Learning Journey
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172554]">
            Practice History
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Review your previous interview practice sessions and AI feedback.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchSessions}
          disabled={loading || deletingId !== null}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh History
        </button>
      </div>

      {/* Delete error */}
      {deleteError && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{deleteError}</span>
        </div>
      )}

      {/* Session count */}
      {!loading && !error && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>

          <div>
            <p className="text-2xl font-extrabold text-[#172554]">
              {sessions.length}
            </p>
            <p className="text-xs font-medium text-slate-500">
              Saved Practice Sessions
            </p>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="font-semibold text-[#172554]">
            Loading your practice history...
          </p>
          <p className="text-sm text-slate-400 mt-1">
            Please wait a moment.
          </p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="bg-white rounded-3xl border border-rose-200 p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3">
            <AlertCircle className="w-6 h-6" />
          </div>

          <h2 className="font-bold text-[#172554]">
            Unable to load history
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchSessions}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && sessions.length === 0 && (
        <div className="bg-white rounded-3xl border border-slate-200 p-10 sm:p-14 text-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-5">
            <MessageSquare className="w-8 h-8" />
          </div>

          <h2 className="text-lg font-bold text-[#172554]">
            No practice sessions yet
          </h2>

          <p className="text-sm text-slate-500 max-w-md mx-auto mt-2 leading-relaxed">
            Your completed interview practice sessions will appear here.
            Start practicing to build your learning history!
          </p>
        </div>
      )}

      {/* Sessions list */}
      {!loading && !error && sessions.length > 0 && (
        <div className="space-y-4">
          {sessions.map((session, index) => {
            const sessionId = session._id || session.id;
            const isExpanded = expandedSession === sessionId;
            const isDeleting = deletingId === sessionId;

            return (
              <article
                key={sessionId}
                className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden"
              >
                {/* Session header */}
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                        #{sessions.length - index}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{formatDate(session.createdAt)}</span>
                        </div>

                        <h2 className="font-bold text-[#172554] leading-relaxed">
                          {session.question || 'Interview Practice'}
                        </h2>

                        {session.estimatedLevel && (
                          <span className="inline-flex mt-2 px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold">
                            Level: {session.estimatedLevel}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0">

                      <button
                        type="button"
                        onClick={() => toggleSession(sessionId)}
                        disabled={isDeleting}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600 text-sm font-semibold transition-colors disabled:opacity-50"
                      >
                        {isExpanded ? 'Hide Details' : 'View Details'}
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteSession(sessionId)}
                        disabled={isDeleting || deletingId !== null}
                        title="Delete this practice session"
                        className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 text-sm font-semibold transition-colors disabled:opacity-50"
                      >
                        {isDeleting ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                        Delete
                      </button>

                    </div>
                  </div>

                  {/* User answer preview */}
                  <div className="mt-5 rounded-2xl bg-slate-50 border border-slate-100 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-2">
                      Your Answer
                    </p>

                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {session.userAnswer || 'No answer recorded.'}
                    </p>
                  </div>
                </div>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="border-t border-slate-100 bg-[#FCFDFF] p-5 sm:p-6 space-y-6">

                    {session.suggestedAnswer && (
                      <DetailSection
                        title="AI Suggested Answer"
                        icon={Sparkles}
                        color="purple"
                      >
                        <div className="rounded-2xl bg-purple-50/60 border border-purple-100 p-4">
                          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                            {session.suggestedAnswer}
                          </p>
                        </div>
                      </DetailSection>
                    )}

                    {session.improvedAnswer && (
                      <DetailSection
                        title="Improved Answer"
                        icon={CheckCircle2}
                        color="green"
                      >
                        <div className="rounded-2xl bg-emerald-50/60 border border-emerald-100 p-4">
                          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                            {session.improvedAnswer}
                          </p>
                        </div>
                      </DetailSection>
                    )}

                    {session.grammarCorrections?.length > 0 && (
                      <DetailSection
                        title="Grammar Corrections"
                        icon={BookOpen}
                        color="amber"
                      >
                        <div className="space-y-2">
                          {session.grammarCorrections.map((item, correctionIndex) => {
                            const original =
                              typeof item === 'string'
                                ? item
                                : item.original || item.incorrect || '';

                            const corrected =
                              typeof item === 'string'
                                ? ''
                                : item.corrected || item.correction || '';

                            const explanation =
                              typeof item === 'string'
                                ? ''
                                : item.explanation || item.reason || '';

                            return (
                              <div
                                key={correctionIndex}
                                className="rounded-xl border border-slate-200 bg-white p-4"
                              >
                                {original && (
                                  <p className="text-sm text-rose-600 line-through">
                                    {original}
                                  </p>
                                )}

                                {corrected && (
                                  <p className="text-sm font-semibold text-emerald-700 mt-1">
                                    {corrected}
                                  </p>
                                )}

                                {explanation && (
                                  <p className="text-xs text-slate-500 mt-2">
                                    {explanation}
                                  </p>
                                )}

                                {!original && !corrected && (
                                  <p className="text-sm text-slate-700">
                                    {JSON.stringify(item)}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </DetailSection>
                    )}

                    {session.vocabularyFeedback && (
                      <DetailSection
                        title="Vocabulary Feedback"
                        icon={BookOpen}
                        color="blue"
                      >
                        <div className="rounded-2xl bg-blue-50/60 border border-blue-100 p-4">
                          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                            {session.vocabularyFeedback}
                          </p>
                        </div>
                      </DetailSection>
                    )}

                    {session.strengths?.length > 0 && (
                      <DetailSection
                        title="Your Strengths"
                        icon={CheckCircle2}
                        color="green"
                      >
                        <ul className="space-y-2">
                          {session.strengths.map((item, itemIndex) => (
                            <li
                              key={itemIndex}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>
                                {typeof item === 'string' ? item : JSON.stringify(item)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </DetailSection>
                    )}

                    {session.improvements?.length > 0 && (
                      <DetailSection
                        title="Areas to Improve"
                        icon={Target}
                        color="amber"
                      >
                        <ul className="space-y-2">
                          {session.improvements.map((item, itemIndex) => (
                            <li
                              key={itemIndex}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                              <span>
                                {typeof item === 'string' ? item : JSON.stringify(item)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </DetailSection>
                    )}

                    {session.overallFeedback && (
                      <DetailSection
                        title="Overall AI Feedback"
                        icon={Sparkles}
                        color="purple"
                      >
                        <div className="rounded-2xl bg-indigo-50/60 border border-indigo-100 p-4">
                          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                            {session.overallFeedback}
                          </p>
                        </div>
                      </DetailSection>
                    )}

                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}