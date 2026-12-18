/**
 * Game Engine & Business Logic for QUIZMASTER
 * Refactored to use centralized StorageService (Phase 1.9)
 */

import { Question, QuizSession, QuizResult, UserProgress, AppSettings } from './models';
import { INITIAL_QUESTIONS } from '../data/questionsData';
import { storageService } from '../data/storageService';

export function loadUserProgress(): UserProgress {
  return storageService.getProgress();
}

export function saveUserProgress(progress: UserProgress): void {
  storageService.saveProgress(progress);
}

export function loadAppSettings(): AppSettings {
  return storageService.getSettings();
}

export function saveAppSettings(settings: AppSettings): void {
  storageService.saveSettings(settings);
}

export function loadQuizHistory(): QuizResult[] {
  return storageService.getHistory();
}

export function saveQuizResult(result: QuizResult): void {
  storageService.saveQuizResult(result);
}

export function getAllQuestions(): Question[] {
  try {
    const custom = localStorage.getItem('quizmaster_custom_questions');
    const customQuestions: Question[] = custom ? JSON.parse(custom) : [];
    return [...INITIAL_QUESTIONS, ...customQuestions];
  } catch (e) {
    return INITIAL_QUESTIONS;
  }
}

export function startQuizSession(categoryId?: string, isDaily?: boolean): QuizSession {
  const allQ = getAllQuestions();
  let filtered = categoryId ? allQ.filter(q => q.categoryId === categoryId) : allQ;
  
  // Shuffle questions
  filtered = [...filtered].sort(() => Math.random() - 0.5);
  
  // Take 5 questions per session
  const sessionQuestions = filtered.slice(0, 5);
  
  return {
    id: 'session_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    categoryId,
    questions: sessionQuestions.length > 0 ? sessionQuestions : allQ.slice(0, 5),
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    incorrectCount: 0,
    answers: [],
    startTime: Date.now(),
    timeRemaining: 20,
    isFinished: false,
    isDailyChallenge: isDaily,
  };
}

export function processAnswer(
  session: QuizSession,
  selectedOptionId: string,
  timeSpentSeconds: number
): { updatedSession: QuizSession; isCorrect: boolean } {
  const currentQ = session.questions[session.currentIndex];
  if (!currentQ) return { updatedSession: session, isCorrect: false };

  const isCorrect = currentQ.correctOptionId === selectedOptionId;
  const pointsEarned = isCorrect ? Math.max(50, 100 - (timeSpentSeconds * 2)) : 0;

  const answerRecord = {
    questionId: currentQ.id,
    selectedOptionId,
    isCorrect,
    timeSpentSeconds,
  };

  const nextIndex = session.currentIndex + 1;
  const isFinished = nextIndex >= session.questions.length;

  const updatedSession: QuizSession = {
    ...session,
    currentIndex: nextIndex,
    score: session.score + pointsEarned,
    correctCount: session.correctCount + (isCorrect ? 1 : 0),
    incorrectCount: session.incorrectCount + (isCorrect ? 0 : 1),
    answers: [...session.answers, answerRecord],
    isFinished,
    timeRemaining: 20,
  };

  return { updatedSession, isCorrect };
}

export function finalizeQuizSession(session: QuizSession): QuizResult {
  const total = session.questions.length;
  const correct = session.correctCount;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const xpEarned = correct * 35 + (accuracy === 100 ? 100 : 0);
  const scoreEarned = session.score;
  const timeTaken = Math.round((Date.now() - session.startTime) / 1000);

  const result: QuizResult = {
    sessionId: session.id,
    categoryId: session.categoryId,
    totalQuestions: total,
    correctAnswers: correct,
    scoreEarned,
    xpEarned,
    accuracyPercentage: accuracy,
    timeTakenSeconds: timeTaken,
    completedAt: 'Agora mesmo',
    isDailyChallenge: session.isDailyChallenge,
  };

  // Update user progress safely
  const progress = loadUserProgress();
  const newXp = progress.currentXp + xpEarned;
  let newLevel = progress.level;
  let nextLevelXp = progress.nextLevelXp;

  if (newXp >= nextLevelXp) {
    newLevel += 1;
    nextLevelXp += 1000;
  }

  const newStreak = correct > 0 ? progress.winStreak + 1 : 0;
  const updatedProgress: UserProgress = {
    ...progress,
    level: newLevel,
    currentXp: newXp,
    nextLevelXp,
    totalGamesPlayed: progress.totalGamesPlayed + 1,
    totalCorrectAnswers: progress.totalCorrectAnswers + correct,
    winStreak: newStreak,
    bestStreak: Math.max(progress.bestStreak, newStreak),
    accuracyRate: Math.round((progress.accuracyRate * progress.totalGamesPlayed + accuracy) / (progress.totalGamesPlayed + 1)),
    dailyChallengeCompletedToday: session.isDailyChallenge ? true : progress.dailyChallengeCompletedToday,
    lastDailyDate: session.isDailyChallenge ? new Date().toISOString().split('T')[0] : progress.lastDailyDate,
  };

  saveUserProgress(updatedProgress);
  saveQuizResult(result);

  return result;
}
