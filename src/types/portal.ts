export type SubjectKey =
  | 'python'
  | 'java'
  | 'c'
  | 'dbms'
  | 'html'
  | 'os'
  | 'ds'
  | 'css'
  | 'javascript'
  | 'react'
  | 'nodejs'
  | 'networks'
  | 'ai'
  | 'ml'
  | 'cybersecurity'
  | 'cloud';

export interface VideoResource {
  name: string;
  url: string;
}

export interface InterviewQA {
  q: string;
  a: string;
}

export interface CodingChallenge {
  id: string;
  title: string;
  desc: string;
  hint: string;
  template: string;
  expected: string;
}

export interface SubjectData {
  key: SubjectKey;
  cardTitle: string;
  shortDesc: string;
  title: string;
  accentColor: string;
  notesUrl: string;
  videos: VideoResource[];
  interview: InterviewQA[];
  challenges: CodingChallenge[];
}

export interface AptitudeVideo {
  topic: string;
  url: string;
}

export interface QuizQuestion {
  id: string;
  q: string;
  hint: string;
  o: string[];
  a: number;
}

export interface LeveledQuizzes {
  level1: QuizQuestion[];
  level2: QuizQuestion[];
  level3: QuizQuestion[];
}

export type HrLevel = 'easy' | 'medium' | 'hard';

export interface HrQuestion {
  num: number;
  level: HrLevel;
  q: string;
  a: string;
}

export type MainPane = 'core-subjects' | 'subject-workspace' | 'aptitude' | 'hr';

export type QuizTrack = 'apt' | 'reason';

export interface QuizTrackState {
  level: 1 | 2 | 3;
  answers: Record<string, number>;
  evaluated: boolean;
}

export interface HrState {
  level: HrLevel;
  indexByLevel: Record<HrLevel, number>;
  drafts: Record<number, string>;
  revealed: Record<number, boolean>;
  completed: Record<number, boolean>;
}

export interface StoredUser {
  name: string;
  pass: string;
}
