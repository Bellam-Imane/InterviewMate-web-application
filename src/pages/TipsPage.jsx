import React from 'react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { INTERVIEW_TIPS } from '../data/tipsData';
import DynamicIcon from '../components/IconMap';
import TranslatableText from '../components/TranslatableText';
import SentenceTranslator from '../components/SentenceTranslator';

export default function TipsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] rounded-3xl p-6 sm:p-8 text-white shadow-card">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>7 Essential Interview Guides</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Interview Tips & Communication Guide
        </h1>
        <p className="text-blue-100 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
          Practical advice and ready-to-use English phrases to help you sound calm, confident, and professional. Hover or tap any word to translate it.
        </p>
      </div>

      {/* Tip Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {INTERVIEW_TIPS.map((tip) => (
          <article
            key={tip.id}
            className="bg-white rounded-3xl border border-slate-200/80 shadow-soft hover:shadow-card transition-all p-6 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              {/* Top Header */}
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tip.color} text-white flex items-center justify-center shrink-0 shadow-sm`}
                >
                  <DynamicIcon name={tip.icon} className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Tip #{tip.number}
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-[#172554]">
                    {tip.title}
                  </h2>
                </div>
              </div>

              {/* Summary */}
              <p className="text-sm text-slate-600 leading-relaxed">
                <TranslatableText text={tip.summary} />
              </p>

              {/* Key Points */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Key Advice
                </h3>
                <ul className="space-y-1.5">
                  {tip.keyPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-[#172554] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                      <span>
                        <TranslatableText text={point} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Do's and Don'ts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/70 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Do</span>
                  </div>
                  {tip.dos.map((d, i) => (
                    <p key={i} className="text-xs text-emerald-950 leading-relaxed">
                      <TranslatableText text={d} />
                    </p>
                  ))}
                </div>

                <div className="rounded-2xl bg-rose-50/70 border border-rose-200/70 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700">
                    <XCircle className="w-4 h-4" />
                    <span>Avoid</span>
                  </div>
                  {tip.donts.map((d, i) => (
                    <p key={i} className="text-xs text-rose-950 leading-relaxed">
                      <TranslatableText text={d} />
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Practical English Phrase */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8B5CF6]">
                Practical Example Phrase
              </span>
              <SentenceTranslator
                id={tip.id}
                englishText={tip.examplePhrase}
                arabicText={tip.examplePhraseAr}
                textClassName="text-sm font-medium text-[#172554] leading-relaxed"
                compact
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
