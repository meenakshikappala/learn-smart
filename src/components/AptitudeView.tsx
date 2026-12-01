import React, { useState } from 'react';
import {
  Brain,
  Calculator,
  CheckCircle2,
  Clapperboard,
  Lightbulb,
  Play,
  XCircle,
} from 'lucide-react';
import { APTITUDE_PRACTICE, APTITUDE_VIDEOS, REASONING_PRACTICE } from '../data/portalData';
import type { QuizTrack, QuizTrackState } from '../types/portal';

type AptitudeSubTab = 'videos' | 'aptitude' | 'reasoning';

interface AptitudeViewProps {
  quizState: Record<QuizTrack, QuizTrackState>;
  onSelectAnswer: (track: QuizTrack, questionId: string, optionIdx: number) => void;
  onEvaluate: (track: QuizTrack) => void;
  onAdvanceLevel: (track: QuizTrack) => void;
  onResetLevel: (track: QuizTrack) => void;
}

const LEVEL_META: Record<1 | 2 | 3, { label: string; style: string }> = {
  1: { label: 'Level 1 - Easy', style: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  2: { label: 'Level 2 - Medium', style: 'bg-amber-50 text-amber-800 border-amber-200' },
  3: { label: 'Level 3 - Hard', style: 'bg-red-50 text-red-800 border-red-200' },
};

export const AptitudeView: React.FC<AptitudeViewProps> = ({
  quizState,
  onSelectAnswer,
  onEvaluate,
  onAdvanceLevel,
  onResetLevel,
}) => {
  const [activeTab, setActiveTab] = useState<AptitudeSubTab>('videos');
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  const toggleHint = (id: string) => {
    setOpenHints((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderQuizPanel = (track: QuizTrack) => {
    const isApt = track === 'apt';
    const dataset = isApt ? APTITUDE_PRACTICE : REASONING_PRACTICE;
    const state = quizState[track];
    const levelKey = `level${state.level}` as 'level1' | 'level2' | 'level3';
    const questions = dataset[levelKey] ?? dataset.level1;
    const meta = LEVEL_META[state.level] ?? LEVEL_META[1];

    let score = 0;
    if (state.evaluated) {
      questions.forEach((q) => {
        if (state.answers[q.id] === q.a) score++;
      });
    }
    const passed = score >= Math.ceil(questions.length * 0.6);

    return (
      <div className="space-y-5">
        <div className="bg-white border border-slate-200 rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs font-bold ${meta.style}`}>
              {meta.label}
            </span>
            <span className="text-xs text-slate-500 tabular-nums">
              {Object.keys(state.answers).filter((id) => questions.some((q) => q.id === id)).length} of{' '}
              {questions.length} answered
            </span>
          </div>

          <button
            type="button"
            onClick={() => onEvaluate(track)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
          >
            Evaluate Level Score
          </button>
        </div>

        {questions.map((q) => {
          const selected = state.answers[q.id];
          const hintOpen = !!openHints[q.id];

          return (
            <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
              <h3 className="text-base font-semibold text-slate-900 mb-4">{q.q}</h3>

              <div className="space-y-2.5 mb-4">
                {q.o.map((opt, optIdx) => {
                  const isCorrectOption = state.evaluated && optIdx === q.a;
                  const isWrongSelected = state.evaluated && selected === optIdx && optIdx !== q.a;

                  let rowClass = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                  if (isCorrectOption) {
                    rowClass = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                  } else if (isWrongSelected) {
                    rowClass = 'border-red-400 bg-red-50 text-red-900';
                  }

                  return (
                    <label
                      key={opt}
                      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${rowClass}`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name={q.id}
                          checked={selected === optIdx}
                          onChange={() => onSelectAnswer(track, q.id, optIdx)}
                          className="accent-indigo-600"
                        />
                        <span>{opt}</span>
                      </span>

                      {isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Correct</span>
                        </span>
                      )}
                      {isWrongSelected && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Incorrect</span>
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => toggleHint(q.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-amber-500 text-amber-700 hover:bg-amber-50 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{hintOpen ? 'Hide Hint' : 'Show Hint'}</span>
              </button>

              {hintOpen && (
                <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-sm text-amber-900">
                  {q.hint}
                </div>
              )}
            </div>
          );
        })}

        {state.evaluated && (
          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 text-center space-y-3">
            <div className="text-lg font-bold text-indigo-950 tabular-nums">
              Score: {score} / {questions.length}
            </div>
            <p className="text-sm text-indigo-900">
              {passed
                ? 'Great job! You cleared this level.'
                : 'Review the highlighted answers and try again.'}
            </p>
            <div>
              {state.level < 3 ? (
                <button
                  type="button"
                  onClick={() => onAdvanceLevel(track)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Move to Level {state.level + 1}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onResetLevel(track)}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Restart from Level 1
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section aria-labelledby="aptitude-heading">
      <div className="mb-7">
        <h2 id="aptitude-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Reasoning &amp; Aptitude Preparation
        </h2>
        <p className="text-slate-500 mt-1.5 text-sm sm:text-base">
          Comprehensive video modules and 3-tier leveled assessments for placement rounds.
        </p>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200 mb-7 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('videos')}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeTab === 'videos'
              ? 'text-indigo-600 border-indigo-600'
              : 'text-slate-500 border-transparent hover:text-slate-800'
          }`}
        >
          <Clapperboard className="w-4 h-4" aria-hidden="true" />
          <span>Video Lessons</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('aptitude')}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeTab === 'aptitude'
              ? 'text-indigo-600 border-indigo-600'
              : 'text-slate-500 border-transparent hover:text-slate-800'
          }`}
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          <span>Aptitude Practice</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('reasoning')}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeTab === 'reasoning'
              ? 'text-indigo-600 border-indigo-600'
              : 'text-slate-500 border-transparent hover:text-slate-800'
          }`}
        >
          <Brain className="w-4 h-4" aria-hidden="true" />
          <span>Reasoning Practice</span>
        </button>
      </div>

      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {APTITUDE_VIDEOS.map((v, idx) => (
            <div
              key={v.topic}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs flex flex-col"
            >
              <div className="h-36 bg-slate-900 flex items-center justify-center relative">
                <div className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center">
                  <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                </div>
                <span className="absolute bottom-3 left-4 text-xs font-medium text-slate-300 tabular-nums">
                  Module {idx + 1} of {APTITUDE_VIDEOS.length}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <h3 className="text-base font-semibold text-slate-900">{v.topic}</h3>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 self-start px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap transition-colors"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Watch Lesson</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'aptitude' && renderQuizPanel('apt')}
      {activeTab === 'reasoning' && renderQuizPanel('reason')}
    </section>
  );
};
