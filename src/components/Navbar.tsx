import React from 'react';
import { GraduationCap } from 'lucide-react';
import type { MainPane } from '../types/portal';

interface NavbarProps {
  activePane: MainPane;
  userName: string;
  onNavigate: (pane: MainPane) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePane,
  userName,
  onNavigate,
  onLogout,
}) => {
  const isCoreActive = activePane === 'core-subjects' || activePane === 'subject-workspace';

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('core-subjects')}
          className="flex items-center gap-2.5 text-lg font-bold text-slate-900 tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
        >
          <GraduationCap className="w-6 h-6 text-indigo-600 shrink-0" aria-hidden="true" />
          <span>Smart Learning Portal</span>
        </button>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('core-subjects')}
            className={`py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
              isCoreActive
                ? 'text-indigo-600 border-indigo-600'
                : 'text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            Core Subjects
          </button>
          <button
            type="button"
            onClick={() => onNavigate('aptitude')}
            className={`py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
              activePane === 'aptitude'
                ? 'text-indigo-600 border-indigo-600'
                : 'text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            Aptitude &amp; Reasoning
          </button>
          <button
            type="button"
            onClick={() => onNavigate('hr')}
            className={`py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
              activePane === 'hr'
                ? 'text-indigo-600 border-indigo-600'
                : 'text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            HR Interview Prep
          </button>
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden sm:inline text-sm font-medium text-slate-600 max-w-[140px] truncate">
            {userName}
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="px-3.5 py-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile Primary"
        className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto"
      >
        <button
          type="button"
          onClick={() => onNavigate('core-subjects')}
          className={`text-xs font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
            isCoreActive ? 'text-indigo-600 border-indigo-600' : 'text-slate-600 border-transparent'
          }`}
        >
          Core Subjects
        </button>
        <button
          type="button"
          onClick={() => onNavigate('aptitude')}
          className={`text-xs font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
            activePane === 'aptitude' ? 'text-indigo-600 border-indigo-600' : 'text-slate-600 border-transparent'
          }`}
        >
          Aptitude &amp; Reasoning
        </button>
        <button
          type="button"
          onClick={() => onNavigate('hr')}
          className={`text-xs font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
            activePane === 'hr' ? 'text-indigo-600 border-indigo-600' : 'text-slate-600 border-transparent'
          }`}
        >
          HR Interview Prep
        </button>
      </nav>
    </header>
  );
};
