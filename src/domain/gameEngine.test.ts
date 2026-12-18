/**
 * Automated Unit Tests for QUIZMASTER Game Engine & Persistence
 * Auditoria Técnica - Fase 1
 */

import { describe, it, expect, beforeEach } from 'vitest';

// Polyfill localStorage for Node test environment
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => { store[key] = value.toString(); },
    clear: () => { store = {}; },
    removeItem: (key: string) => { delete store[key]; }
  };
})();

Object.defineProperty(global, 'localStorage', {
  value: localStorageMock
});

import { 
  startQuizSession, 
  processAnswer, 
  finalizeQuizSession, 
  loadUserProgress, 
  saveUserProgress, 
  loadQuizHistory,
  getAllQuestions 
} from './gameEngine';
import { INITIAL_USER_PROGRESS } from '../data/questionsData';

describe('QUIZMASTER Game Engine & Persistence Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    saveUserProgress(INITIAL_USER_PROGRESS);
  });

  it('should load initial user progress correctly', () => {
    const progress = loadUserProgress();
    expect(progress).toBeDefined();
    expect(progress.username).toBe('Mestre Convidado');
    expect(progress.level).toBe(4);
    expect(progress.currentXp).toBe(1850);
  });

  it('should start a quiz session with valid questions', () => {
    const session = startQuizSession('geografia', false);
    expect(session).toBeDefined();
    expect(session.questions.length).toBeGreaterThan(0);
    expect(session.currentIndex).toBe(0);
    expect(session.score).toBe(0);
    expect(session.isFinished).toBe(false);
  });

  it('should process answers correctly and update score', () => {
    const session = startQuizSession('ciencia', false);
    const q = session.questions[0];
    const correctOptionId = q.correctOptionId;

    const { updatedSession, isCorrect } = processAnswer(session, correctOptionId, 2);
    expect(isCorrect).toBe(true);
    expect(updatedSession.correctCount).toBe(1);
    expect(updatedSession.score).toBeGreaterThan(0);
    expect(updatedSession.currentIndex).toBe(1);
  });

  it('should handle incorrect answers without score bonus', () => {
    const session = startQuizSession('historia', false);
    const q = session.questions[0];
    const wrongOptionId = q.options.find(o => o.id !== q.correctOptionId)?.id || 'wrong';

    const { updatedSession, isCorrect } = processAnswer(session, wrongOptionId, 5);
    expect(isCorrect).toBe(false);
    expect(updatedSession.incorrectCount).toBe(1);
    expect(updatedSession.score).toBe(0);
  });

  it('should finalize quiz session and calculate XP & Accuracy correctly', () => {
    let session = startQuizSession('desporto', false);
    // Answer first question correctly
    const q1 = session.questions[0];
    const res1 = processAnswer(session, q1.correctOptionId, 3);
    session = res1.updatedSession;

    const finalResult = finalizeQuizSession(session);
    expect(finalResult).toBeDefined();
    expect(finalResult.totalQuestions).toBe(session.questions.length);
    expect(finalResult.xpEarned).toBeGreaterThan(0);
    expect(finalResult.accuracyPercentage).toBeGreaterThanOrEqual(0);

    const history = loadQuizHistory();
    expect(history.length).toBeGreaterThan(0);
    expect(history[0].sessionId).toBe(session.id);
  });

  it('should retrieve questions across all defined categories', () => {
    const allQ = getAllQuestions();
    expect(allQ.length).toBeGreaterThan(15);
  });
});
