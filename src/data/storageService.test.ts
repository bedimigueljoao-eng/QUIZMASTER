/**
 * Automated Unit Tests for StorageService & Offline-First Persistence
 * Phase 1.9 - QUIZMASTER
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

import { storageService } from './storageService';
import { INITIAL_USER_PROGRESS } from './questionsData';
import { QuizResult } from '../domain/models';

describe('StorageService & Offline-First Persistence Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize and run migration correctly', () => {
    const progress = storageService.getProgress();
    expect(progress).toBeDefined();
    expect(progress.username).toBe(INITIAL_USER_PROGRESS.username);
  });

  it('should save and retrieve user progress correctly', () => {
    const customProgress = { ...INITIAL_USER_PROGRESS, currentXp: 3000, level: 5 };
    storageService.saveProgress(customProgress);

    const loaded = storageService.getProgress();
    expect(loaded.currentXp).toBe(3000);
    expect(loaded.level).toBe(5);
  });

  it('should prevent duplicate quiz results using session IDs', () => {
    const result: QuizResult = {
      sessionId: 'session_unique_123',
      totalQuestions: 5,
      correctAnswers: 5,
      scoreEarned: 500,
      xpEarned: 150,
      accuracyPercentage: 100,
      timeTakenSeconds: 30,
      completedAt: 'Agora',
    };

    storageService.saveQuizResult(result);
    storageService.saveQuizResult(result); // Duplicate attempt

    const history = storageService.getHistory();
    expect(history.length).toBe(1);
    expect(history[0].sessionId).toBe('session_unique_123');
  });

  it('should queue operations in the sync outbox', () => {
    const outboxBefore = storageService.getOutbox();
    expect(outboxBefore.length).toBe(0);

    storageService.saveProgress({ ...INITIAL_USER_PROGRESS, currentXp: 2100 });

    const outboxAfter = storageService.getOutbox();
    expect(outboxAfter.length).toBeGreaterThan(0);
    expect(outboxAfter[outboxAfter.length - 1].action).toBe('UPDATE_PROGRESS');
  });
});
