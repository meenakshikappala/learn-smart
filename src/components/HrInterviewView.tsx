import React from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { HR_QUESTIONS } from '../data/portalData';
import type { HrLevel, HrState } from '../types/portal';

interface HrInterviewViewProps {
  hrState: HrState;
  onSelectLevel: (level: HrLevel) => void;
  onSaveDraft: (qNum: number, value: string) => void;
  onToggleAnswer: (qNum: number) => void;
  onToggleCompleted: (qNum: number) => void;
  onStepQuestion: (delta: -1 | 1) => void;
}

const HR_LEVEL_LABELS: Record<HrLevel, { label: string; badgeClass: string }> = {
  easy: {
    label: 'Easy (1-10) - Basic HR Preparation',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  medium: {
    label: 'Medium (11-20) - Personality & Workplace Skills',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  hard: {
    label: 'Hard (21-30) - Situational & Placement Questions',
    badgeClass: 'bg-red-50 text-red-800 border-red-200',
  },
};

export const HrInterviewView: React.FC<HrInterviewViewProps> = ({
  hrState,
  onSelectLevel,
  onSaveDraft,
  onToggleAnswer,
  onToggleCompleted,
  onStepQuestion,
}) => {
  const levelQuestions = HR_QUESTIONS.filter((item) => item.level === hrState.level);
  const currentIdx = hrState.indexByLevel[hrState.level] || 0;
  const currentQuestion = levelQuestions[currentIdx] ?? levelQuestions[0];

  const completedCount = Object.values(hrState.completed).filter(Boolean).length;
  const totalCount = HR_QUESTIONS.length;

  const badge = HR_LEVEL_LABELS[hrState.level] ?? HR_LEVEL_LABELS.easy;
  const draftText = currentQuestion ? hrState.drafts[currentQuestion.num] || '' : '';
  const isRevealed = currentQuestion ? !!hrState.revealed[currentQuestion.num] : false;
  const isCompleted = currentQuestion ? !!hrState.completed[currentQuestion.num] : false;

  return (
    <section aria-labelledby="hr-heading">
      <div className="mb-7">
        <h2 id="hr-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Top 30 HR Interview Preparation
        </h2>
        <p className="text-slate-500 mt-1.5 text-sm sm:text-base max-w-3xl">
          Practice one question at a time across Easy, Medium, and Hard levels, draft your answer first, then view the suggested response.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl px-5 py-4 mb-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectLevel('easy')}
            className={`px-4 py-2 rounded-xl border text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              hrState.level === 'easy'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Easy (1-10)
          </button>
          <button
            type="button"
            onClick={() => onSelectLevel('medium')}
            className={`px-4 py-2 rounded-xl border text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              hrState.level === 'medium'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Medium (11-20)
          </button>
          <button
            type="button"
            onClick={() => onSelectLevel('hard')}
            className={`px-4 py-2 rounded-xl border text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              hrState.level === 'hard'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Hard (21-30)
          </button>
        </div>

        <div className="text-sm font-semibold text-slate-700 tabular-nums">
          Completed: {completedCount} / {totalCount}
        </div>
      </div>

      {currentQuestion && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs font-bold ${badge.badgeClass}`}>
              {badge.label}
            </span>
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              Question {currentIdx + 1} of {levelQuestions.length} · {hrState.level.toUpperCase()}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-5 leading-snug">
            <span className="text-indigo-600 tabular-nums">Q{currentQuestion.num}.</span> {currentQuestion.q}
          </h3>

          <div className="mb-5">
            <label htmlFor="hr-draft-input" className="block text-sm font-semibold text-slate-700 mb-2">
              Your Practice Answer (try answering before viewing the suggested answer):
            </label>
            <textarea
              id="hr-draft-input"
              value={draftText}
              onChange={(e) => onSaveDraft(currentQuestion.num, e.target.value)}
              placeholder="Write how you would answer this question naturally in your own words..."
              className="w-full min-h-[110px] rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/15 resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onToggleAnswer(currentQuestion.num)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                {isRevealed ? (
                  <>
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                    <span>Hide Answer</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>View Answer</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleCompleted(currentQuestion.num)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Completed</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Mark as Completed</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onStepQuestion(-1)}
                disabled={currentIdx === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-45 disabled:hover:bg-slate-100 disabled:cursor-not-allowed text-slate-800 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous Question</span>
              </button>

              <button
                type="button"
                onClick={() => onStepQuestion(1)}
                disabled={currentIdx === levelQuestions.length - 1}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-45 disabled:hover:bg-slate-100 disabled:cursor-not-allowed text-slate-800 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {isRevealed && (
            <div className="mt-4 rounded-xl border border-indigo-200 bg-slate-50 px-5 py-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">Suggested Answer: </span>
              <span>{currentQuestion.a}</span>
            </div>
          )}

          <p className="text-xs sm:text-sm text-slate-500 mt-4">
            <span className="font-semibold text-slate-700">Tip:</span> Understand the key points and speak naturally instead of memorizing answers word for word.
          </p>
        </div>
      )}
    </section>
  );
};
