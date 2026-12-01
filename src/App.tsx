import { useEffect, useState } from 'react';
import { AuthView } from './components/AuthView';
import { AptitudeView } from './components/AptitudeView';
import { CoreSubjectsView } from './components/CoreSubjectsView';
import { HrInterviewView } from './components/HrInterviewView';
import { Navbar } from './components/Navbar';
import { SubjectWorkspaceView } from './components/SubjectWorkspaceView';
import { HR_QUESTIONS, SUBJECTS_BY_KEY } from './data/portalData';
import type {
  HrLevel,
  HrState,
  MainPane,
  QuizTrack,
  QuizTrackState,
  StoredUser,
  SubjectKey,
} from './types/portal';

const USERS_STORAGE_KEY = 'slp_users';
const SESSION_STORAGE_KEY = 'slp_session';
const HR_STORAGE_KEY = 'slp_hr_state';
const QUIZ_STORAGE_KEY = 'slp_quiz_state';

const DEFAULT_HR_STATE: HrState = {
  level: 'easy',
  indexByLevel: { easy: 0, medium: 0, hard: 0 },
  drafts: {},
  revealed: {},
  completed: {},
};

const DEFAULT_QUIZ_STATE: Record<QuizTrack, QuizTrackState> = {
  apt: { level: 1, answers: {}, evaluated: false },
  reason: { level: 1, answers: {}, evaluated: false },
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
}

export default function App() {
  const [sessionName, setSessionName] = useState<string | null>(() => {
    try {
      return localStorage.getItem(SESSION_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [activePane, setActivePane] = useState<MainPane>('core-subjects');
  const [selectedSubjectKey, setSelectedSubjectKey] = useState<SubjectKey | null>(null);

  const [hrState, setHrState] = useState<HrState>(() =>
    readJson<HrState>(HR_STORAGE_KEY, DEFAULT_HR_STATE)
  );
  const [quizState, setQuizState] = useState<Record<QuizTrack, QuizTrackState>>(() =>
    readJson<Record<QuizTrack, QuizTrackState>>(QUIZ_STORAGE_KEY, DEFAULT_QUIZ_STATE)
  );

  useEffect(() => {
    writeJson(HR_STORAGE_KEY, hrState);
  }, [hrState]);

  useEffect(() => {
    writeJson(QUIZ_STORAGE_KEY, quizState);
  }, [quizState]);

  const handleLogin = (rawEmail: string, pass: string): { ok: boolean; message?: string } => {
    const email = rawEmail.trim().toLowerCase();
    if (!email || !pass) {
      return { ok: false, message: 'Please enter both email address and password.' };
    }

    const users = readJson<Record<string, StoredUser>>(USERS_STORAGE_KEY, {});
    if (users[email]) {
      if (users[email].pass !== pass) {
        return { ok: false, message: 'Incorrect password for this account.' };
      }
      const displayName = users[email].name || 'Learner';
      try {
        localStorage.setItem(SESSION_STORAGE_KEY, displayName);
      } catch {
        // Ignore storage error
      }
      setSessionName(displayName);
      setActivePane('core-subjects');
      return { ok: true };
    }

    const derivedName = email.split('@')[0] || 'Learner';
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, derivedName);
    } catch {
      // Ignore storage error
    }
    setSessionName(derivedName);
    setActivePane('core-subjects');
    return { ok: true };
  };

  const handleRegister = (
    rawName: string,
    rawEmail: string,
    pass: string
  ): { ok: boolean; message: string } => {
    const name = rawName.trim();
    const email = rawEmail.trim().toLowerCase();

    if (!name || !email || !pass) {
      return { ok: false, message: 'Please fill in your name, email, and password.' };
    }

    const users = readJson<Record<string, StoredUser>>(USERS_STORAGE_KEY, {});
    users[email] = { name, pass };
    writeJson(USERS_STORAGE_KEY, users);

    return { ok: true, message: 'Account registered! Sign in to continue.' };
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setSessionName(null);
    setSelectedSubjectKey(null);
    setActivePane('core-subjects');
  };

  const handleNavigate = (pane: MainPane) => {
    setActivePane(pane);
    if (pane !== 'subject-workspace') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectSubject = (key: SubjectKey) => {
    setSelectedSubjectKey(key);
    setActivePane('subject-workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectQuizAnswer = (track: QuizTrack, questionId: string, optionIdx: number) => {
    setQuizState((prev) => ({
      ...prev,
      [track]: {
        ...prev[track],
        answers: {
          ...prev[track].answers,
          [questionId]: optionIdx,
        },
      },
    }));
  };

  const handleEvaluateQuiz = (track: QuizTrack) => {
    setQuizState((prev) => ({
      ...prev,
      [track]: {
        ...prev[track],
        evaluated: true,
      },
    }));
  };

  const handleAdvanceQuizLevel = (track: QuizTrack) => {
    setQuizState((prev) => {
      const nextLevel = Math.min(3, prev[track].level + 1) as 1 | 2 | 3;
      return {
        ...prev,
        [track]: {
          ...prev[track],
          level: nextLevel,
          evaluated: false,
        },
      };
    });
  };

  const handleResetQuizLevel = (track: QuizTrack) => {
    setQuizState((prev) => ({
      ...prev,
      [track]: {
        level: 1,
        answers: {},
        evaluated: false,
      },
    }));
  };

  const handleSelectHrLevel = (level: HrLevel) => {
    setHrState((prev) => ({ ...prev, level }));
  };

  const handleSaveHrDraft = (qNum: number, value: string) => {
    setHrState((prev) => ({
      ...prev,
      drafts: { ...prev.drafts, [qNum]: value },
    }));
  };

  const handleToggleHrAnswer = (qNum: number) => {
    setHrState((prev) => ({
      ...prev,
      revealed: { ...prev.revealed, [qNum]: !prev.revealed[qNum] },
    }));
  };

  const handleToggleHrCompleted = (qNum: number) => {
    setHrState((prev) => ({
      ...prev,
      completed: { ...prev.completed, [qNum]: !prev.completed[qNum] },
    }));
  };

  const handleStepHrQuestion = (delta: -1 | 1) => {
    setHrState((prev) => {
      const list = HR_QUESTIONS.filter((item) => item.level === prev.level);
      const currentIdx = prev.indexByLevel[prev.level] || 0;
      const nextIdx = currentIdx + delta;
      if (nextIdx < 0 || nextIdx >= list.length) return prev;
      return {
        ...prev,
        indexByLevel: {
          ...prev.indexByLevel,
          [prev.level]: nextIdx,
        },
      };
    });
  };

  if (!sessionName) {
    return <AuthView onLogin={handleLogin} onRegister={handleRegister} />;
  }

  const activeSubject = selectedSubjectKey ? SUBJECTS_BY_KEY[selectedSubjectKey] : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <Navbar
        activePane={activePane}
        userName={sessionName}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
        {activePane === 'core-subjects' && (
          <CoreSubjectsView onSelectSubject={handleSelectSubject} />
        )}

        {activePane === 'subject-workspace' && activeSubject && (
          <SubjectWorkspaceView
            subject={activeSubject}
            onBack={() => handleNavigate('core-subjects')}
          />
        )}

        {activePane === 'aptitude' && (
          <AptitudeView
            quizState={quizState}
            onSelectAnswer={handleSelectQuizAnswer}
            onEvaluate={handleEvaluateQuiz}
            onAdvanceLevel={handleAdvanceQuizLevel}
            onResetLevel={handleResetQuizLevel}
          />
        )}

        {activePane === 'hr' && (
          <HrInterviewView
            hrState={hrState}
            onSelectLevel={handleSelectHrLevel}
            onSaveDraft={handleSaveHrDraft}
            onToggleAnswer={handleToggleHrAnswer}
            onToggleCompleted={handleToggleHrCompleted}
            onStepQuestion={handleStepHrQuestion}
          />
        )}
      </main>
    </div>
  );
}
