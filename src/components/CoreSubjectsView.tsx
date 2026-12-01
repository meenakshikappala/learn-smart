import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SUBJECT_LIST } from '../data/portalData';
import type { SubjectKey } from '../types/portal';
import { SubjectIcon } from './SubjectIcon';

interface CoreSubjectsViewProps {
  onSelectSubject: (key: SubjectKey) => void;
}

export const CoreSubjectsView: React.FC<CoreSubjectsViewProps> = ({ onSelectSubject }) => {
  const [query, setQuery] = useState('');

  const filteredSubjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SUBJECT_LIST;
    return SUBJECT_LIST.filter(
      (sub) =>
        sub.cardTitle.toLowerCase().includes(q) ||
        sub.title.toLowerCase().includes(q) ||
        sub.shortDesc.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section aria-labelledby="subjects-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 id="subjects-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Technical Expertise Fields
          </h2>
          <p className="text-slate-500 mt-1.5 max-w-2xl text-sm sm:text-base leading-relaxed">
            Select a specialization domain to explore lectures, official reading notes, interview question banks, and coding exercises.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-72 shrink-0">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter subjects..."
              aria-label="Filter subjects"
              className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-9 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/15 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500 mb-5 tabular-nums">
        <span>{filteredSubjects.length} of {SUBJECT_LIST.length} domains</span>
        <span aria-hidden="true">·</span>
        <span>Video Lectures, Notes, Q&amp;A &amp; Coding Challenges</span>
      </div>

      {filteredSubjects.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
          <p className="text-slate-700 font-semibold">No matching subjects found for &ldquo;{query}&rdquo;</p>
          <p className="text-sm text-slate-500 mt-1">Try searching for Python, Java, DBMS, React, or Cloud.</p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-slate-800 transition-colors cursor-pointer"
          >
            Show All Subjects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSubjects.map((sub) => (
            <button
              key={sub.key}
              type="button"
              onClick={() => onSelectSubject(sub.key)}
              className="group text-left bg-white border border-slate-200 rounded-2xl p-6 hover:border-indigo-500 hover:-translate-y-0.5 shadow-xs hover:shadow-md transition-all duration-150 flex flex-col items-start cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-5 group-hover:bg-indigo-50/60 transition-colors">
                <SubjectIcon subjectKey={sub.key} color={sub.accentColor} />
              </div>

              <h3 className="text-base font-bold text-slate-900 tracking-tight mb-2">{sub.cardTitle}</h3>
              <p className="text-sm text-slate-500 leading-relaxed flex-1">{sub.shortDesc}</p>

              <div className="mt-5 pt-4 w-full border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span>
                  {sub.videos.length} lectures · {sub.challenges.length} coding
                </span>
                <ArrowRight
                  className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
