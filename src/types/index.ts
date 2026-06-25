export enum Subject {
  ANATOMY = "해부생리",
  ECG = "심전도",
  FIRST_AID = "응급처치",
  PHARMACOLOGY = "약리학",
  TRAUMA = "외상",
  PEDIATRIC = "소아응급",
}

export enum Level {
  LEVEL_1 = "1급",
  LEVEL_2 = "2급",
}

export enum QuizMode {
  FLASHCARD = "플래시카드",
  OX_QUIZ = "OX퀴즈",
  MOCK_EXAM = "모의고사",
}

export interface Question {
  id: string;
  subject: Subject;
  level: Level[];
  question: string;
  options: string[];
  answer: number; // 0-based index
  explanation: string;
}

export interface QuizSession {
  mode: QuizMode;
  level: Level;
  subject?: Subject;
  questions: Question[];
  currentIndex: number;
  answers: (number | null)[];
  startedAt: Date;
}

export interface StudyStats {
  totalAnswered: number;
  correctCount: number;
  subjectStats: Partial<Record<Subject, { total: number; correct: number }>>;
}

// SRS stage:
// 0 = 미학습, 1 = 학습중(1일), 2 = 복습1(7일), 3 = 복습2(30일), 4 = 마스터
export interface SRSCard {
  questionId: string;
  stage: 0 | 1 | 2 | 3 | 4;
  lastStudied: string | null; // YYYY-MM-DD
  nextReview: string | null;  // YYYY-MM-DD, null when stage=0 or 4
  totalCorrect: number;
  totalWrong: number;
}
