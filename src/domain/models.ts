/**
 * Domain Models for QUIZMASTER
 * Clean Architecture - Domain Layer
 */

export type Difficulty = 'Fácil' | 'Médio' | 'Difícil' | 'Especialista';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  categoryId: string;
  questionText: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string;
  difficulty: Difficulty;
  funFact?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  iconName: string;
  color: string;
  questionCount: number;
}

export interface QuizSession {
  id: string;
  categoryId?: string;
  questions: Question[];
  currentIndex: number;
  score: number;
  correctCount: number;
  incorrectCount: number;
  answers: QuizAnswer[];
  startTime: number;
  timeRemaining: number;
  isFinished: boolean;
  isDailyChallenge?: boolean;
}

export interface QuizAnswer {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
  timeSpentSeconds: number;
}

export interface QuizResult {
  sessionId: string;
  categoryId?: string;
  totalQuestions: number;
  correctAnswers: number;
  scoreEarned: number;
  xpEarned: number;
  accuracyPercentage: number;
  timeTakenSeconds: number;
  completedAt: string;
  isDailyChallenge?: boolean;
}

export interface UserProgress {
  userId: string;
  username: string;
  level: number;
  currentXp: number;
  nextLevelXp: number;
  totalGamesPlayed: number;
  totalCorrectAnswers: number;
  winStreak: number;
  bestStreak: number;
  accuracyRate: number;
  dailyChallengeCompletedToday: boolean;
  lastDailyDate: string;
}

export interface UserAchievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
}

export interface AppSettings {
  language: string;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  notificationsEnabled: boolean;
  darkMode: boolean;
  supabaseSyncEnabled: boolean;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
}
