import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ClipboardList,
  ExternalLink,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  Video,
} from 'lucide-react';
import type { SubjectData } from '../types/portal';

type WorkspaceTab = 'videos' | 'notes' | 'qa' | 'compiler';

interface SubjectWorkspaceViewProps {
  subject: SubjectData;
  onBack: () => void;
}

function executeJavaScriptSnippet(code: string): string {
  const logs: string[] = [];
  const customConsole = {
    log: (...args: unknown[]) => {
      logs.push(
        args
          .map((arg) => {
            if (typeof arg === 'string') return arg;
            try {
              return JSON.stringify(arg);
            } catch {
              return String(arg);
            }
          })
          .join(' ')
      );
    },
  };

  try {
    const fn = new Function('console', code);
    const result = fn(customConsole);
    if (logs.length > 0) {
      return logs.join('\n');
    }
    if (result !== undefined) {
      return String(result);
    }
    return 'Code executed with no console output.';
  } catch (err) {
    return `Runtime Error: ${err instanceof Error ? err.message : String(err)}`;
  }
}

export const SubjectWorkspaceView: React.FC<SubjectWorkspaceViewProps> = ({ subject, onBack }) => {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('videos');
  const [openQaIndices, setOpenQaIndices] = useState<Record<number, boolean>>({});
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [editorCodes, setEditorCodes] = useState<Record<string, string>>({});
  const [consoleOutput, setConsoleOutput] = useState('System idle. Ready to execute code.');
  const [htmlPreviewDoc, setHtmlPreviewDoc] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab('videos');
    setOpenQaIndices({});
    setChallengeIdx(0);
    setConsoleOutput('System idle. Ready to execute code.');
    setHtmlPreviewDoc(null);
  }, [subject.key]);

  const currentChallenge = subject.challenges[challengeIdx] ?? subject.challenges[0];
  const currentCode =
    currentChallenge && editorCodes[currentChallenge.id] !== undefined
      ? editorCodes[currentChallenge.id]
      : currentChallenge?.template ?? '';

  const handleSelectChallenge = (idx: number) => {
    setChallengeIdx(idx);
    setConsoleOutput('System idle. Ready to execute code.');
    setHtmlPreviewDoc(null);
  };

  const handleResetCode = () => {
    if (!currentChallenge) return;
    setEditorCodes((prev) => ({ ...prev, [currentChallenge.id]: currentChallenge.template }));
    setConsoleOutput('Editor reset to starter template.');
    setHtmlPreviewDoc(null);
  };

  const handleRunCode = () => {
    if (!currentChallenge) return;
    const trimmed = currentCode.trim();

    if (subject.key === 'html') {
      const output = trimmed || '(Empty HTML snippet)';
      setConsoleOutput(output);
      setHtmlPreviewDoc(
        `<!doctype html><html><body style="font-family:system-ui,sans-serif;padding:16px;color:#0f172a;margin:0;">${output}</body></html>`
      );
      return;
    }

    if (subject.key === 'css') {
      setConsoleOutput(`Expected Output:\n${currentChallenge.expected}`);
      setHtmlPreviewDoc(
        `<!doctype html><html><head><style>${trimmed}</style></head><body style="font-family:system-ui,sans-serif;padding:16px;margin:0;background:#f8fafc;"><div class="card-grid"><div style="background:#fff;border:1px solid #e2e8f0;padding:14px;border-radius:10px;">Card 1</div><div style="background:#fff;border:1px solid #e2e8f0;padding:14px;border-radius:10px;">Card 2</div><div style="background:#fff;border:1px solid #e2e8f0;padding:14px;border-radius:10px;">Card 3</div></div></body></html>`
      );
      return;
    }

    if (subject.key === 'javascript') {
      setHtmlPreviewDoc(null);
      const output = executeJavaScriptSnippet(currentCode);
      setConsoleOutput(`Live JavaScript Output:\n${output}\n\nExpected Output:\n${currentChallenge.expected}`);
      return;
    }

    setHtmlPreviewDoc(null);
    setConsoleOutput(
      `Expected Output:\n${currentChallenge.expected}\n\nNote: Browser preview shows expected output for ${subject.cardTitle}. Run in your local compiler or runtime for native execution.`
    );
  };

  const toggleQa = (idx: number) => {
    setOpenQaIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section aria-labelledby="workspace-heading">
      <div className="mb-7">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-slate-800 mb-4 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All Subjects</span>
        </button>

        <h2 id="workspace-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          {subject.title}
        </h2>
        <p className="text-slate-500 mt-1.5 text-sm sm:text-base max-w-3xl">
          Curated learning roadmap including video lectures, verified documentation, interview banks, and interactive problem suites.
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
          <Video className="w-4 h-4" aria-hidden="true" />
          <span>Video Lectures</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('notes')}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeTab === 'notes'
              ? 'text-indigo-600 border-indigo-600'
              : 'text-slate-500 border-transparent hover:text-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>Notes Documentation</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('qa')}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeTab === 'qa'
              ? 'text-indigo-600 border-indigo-600'
              : 'text-slate-500 border-transparent hover:text-slate-800'
          }`}
        >
          <ClipboardList className="w-4 h-4" aria-hidden="true" />
          <span>Interview Q&amp;A</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('compiler')}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeTab === 'compiler'
              ? 'text-indigo-600 border-indigo-600'
              : 'text-slate-500 border-transparent hover:text-slate-800'
          }`}
        >
          <Terminal className="w-4 h-4" aria-hidden="true" />
          <span>Coding Terminal</span>
        </button>
      </div>

      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {subject.videos.map((v, idx) => (
            <div
              key={v.name + idx}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs flex flex-col"
            >
              <div className="h-36 bg-slate-900 flex items-center justify-center relative">
                <div className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center">
                  <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                </div>
                <span className="absolute bottom-3 left-4 text-xs font-medium text-slate-300 tabular-nums">
                  Lecture {idx + 1} of {subject.videos.length}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <h3 className="text-base font-semibold text-slate-900 leading-snug">{v.name}</h3>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 self-start px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap transition-colors"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Watch Lecture</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs max-w-2xl">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Curated Study Material</h3>
          <p className="text-slate-600 leading-relaxed mb-6 text-sm sm:text-base">
            Access the documentation and notes guide for structured syllabus study, diagrams, and standard reference material for {subject.title}.
          </p>
          <a
            href={subject.notesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>Open Notes Resource</span>
          </a>
        </div>
      )}

      {activeTab === 'qa' && (
        <div className="space-y-3">
          {subject.interview.map((item, idx) => {
            const isOpen = !!openQaIndices[idx];
            return (
              <div key={item.q} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleQa(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-900">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 py-4 border-t border-slate-200 bg-slate-50/70 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'compiler' && currentChallenge && (
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5 items-start">
          <aside className="bg-white border border-slate-200 rounded-2xl p-5">
            <h3 className="text-sm font-bold text-slate-900 pb-3 mb-3 border-b border-slate-200">
              Practice Challenges
            </h3>
            <div className="space-y-2">
              {subject.challenges.map((ch, idx) => {
                const isSelected = idx === challengeIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChallenge(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {ch.title}
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-1.5">{currentChallenge.title}</h3>
              <p className="text-sm text-slate-600 mb-4">{currentChallenge.desc}</p>
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-900 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="font-semibold">Architectural Hint: </span>
                  <span>{currentChallenge.hint}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
              <div className="px-4 py-2.5 bg-slate-800 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-300">Interactive Code Workspace</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetCode}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-100 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRunCode}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Run Code</span>
                  </button>
                </div>
              </div>

              <textarea
                value={currentCode}
                onChange={(e) =>
                  setEditorCodes((prev) => ({
                    ...prev,
                    [currentChallenge.id]: e.target.value,
                  }))
                }
                spellCheck={false}
                aria-label="Code editor"
                className="w-full h-52 bg-slate-950 text-slate-100 font-mono text-sm p-4 focus:outline-none resize-y leading-relaxed"
              />
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
              <div className="text-xs font-semibold text-slate-400 mb-2">Console Output</div>
              <pre className="font-mono text-sm text-emerald-400 whitespace-pre-wrap break-words">
                {consoleOutput}
              </pre>
            </div>

            {htmlPreviewDoc && (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  Live Browser Preview
                </div>
                <iframe
                  title="Live HTML and CSS preview"
                  sandbox=""
                  srcDoc={htmlPreviewDoc}
                  className="w-full h-40 bg-white"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
