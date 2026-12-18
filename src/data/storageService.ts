/**
 * Centralized Storage Service with Native SQLite (Capacitor 6.2.0) & LocalStorage Fallback
 * QUIZMASTER - Phase 1.10
 */

import { Capacitor } from '@capacitor/core';
import { SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { UserProgress, AppSettings, QuizResult } from '../domain/models';
import { INITIAL_USER_PROGRESS } from './questionsData';

const KEY_PROGRESS = 'quizmaster_user_progress';
const KEY_SETTINGS = 'quizmaster_settings';
const KEY_HISTORY = 'quizmaster_history';
const KEY_OUTBOX = 'quizmaster_sync_outbox';
const KEY_MIGRATION_DONE = 'quizmaster_migration_sqlite_done';

export interface SyncOutboxItem {
  id: string;
  action: 'SAVE_RESULT' | 'UPDATE_PROGRESS';
  payload: any;
  timestamp: number;
}

class StorageService {
  private sqliteConnection: SQLiteConnection | null = null;
  private db: SQLiteDBConnection | null = null;
  private isNative = false;
  private isInitialized = false;

  constructor() {
    this.isNative = Capacitor.isNativePlatform();
    this.initStorage();
  }

  private async initStorage(): Promise<void> {
    try {
      if (this.isNative) {
        const win = window as any;
        this.sqliteConnection = new SQLiteConnection(win.Capacitor ? win.Capacitor.Plugins.CapacitorSQLite : undefined);
        const isConn = await this.sqliteConnection.isConnection('quizmaster_db', false);

        if (isConn.result) {
          this.db = await this.sqliteConnection.retrieveConnection('quizmaster_db', false);
        } else {
          this.db = await this.sqliteConnection.createConnection('quizmaster_db', false, 'no-encryption', 1, false);
        }

        if (this.db) {
          await this.db.open();
          await this.createTables();
          await this.runMigrationToSQLite();
        }
      } else {
        this.runWebMigrationIfNeeded();
      }
      this.isInitialized = true;
    } catch (e) {
      console.warn('Native SQLite initialization fallback to localStorage:', e);
      this.isNative = false;
      this.runWebMigrationIfNeeded();
      this.isInitialized = true;
    }
  }

  private async createTables(): Promise<void> {
    if (!this.db) return;
    const schema = `
      CREATE TABLE IF NOT EXISTS user_progress (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        username TEXT,
        level INTEGER,
        current_xp INTEGER,
        next_level_xp INTEGER,
        total_games_played INTEGER,
        total_correct_answers INTEGER,
        win_streak INTEGER,
        best_streak INTEGER,
        accuracy_rate INTEGER,
        daily_challenge_completed INTEGER,
        last_daily_date TEXT
      );
      CREATE TABLE IF NOT EXISTS app_settings (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        language TEXT,
        sound_enabled INTEGER,
        vibration_enabled INTEGER,
        notifications_enabled INTEGER,
        dark_mode INTEGER,
        supabase_sync_enabled INTEGER
      );
      CREATE TABLE IF NOT EXISTS quiz_history (
        session_id TEXT PRIMARY KEY,
        category_id TEXT,
        total_questions INTEGER,
        correct_answers INTEGER,
        score_earned INTEGER,
        xp_earned INTEGER,
        accuracy_percentage INTEGER,
        time_taken_seconds INTEGER,
        completed_at TEXT,
        is_daily INTEGER
      );
      CREATE TABLE IF NOT EXISTS sync_outbox (
        id TEXT PRIMARY KEY,
        action TEXT,
        payload TEXT,
        timestamp INTEGER
      );
    `;
    await this.db.execute(schema);
  }

  private async runMigrationToSQLite(): Promise<void> {
    if (!this.db) return;
    try {
      const migrationDone = localStorage.getItem(KEY_MIGRATION_DONE);
      if (migrationDone === 'true') return;

      // Migrate Progress
      const pData = localStorage.getItem(KEY_PROGRESS);
      const progress: UserProgress = pData ? JSON.parse(pData) : INITIAL_USER_PROGRESS;
      await this.db.run(
        `INSERT OR REPLACE INTO user_progress (id, username, level, current_xp, next_level_xp, total_games_played, total_correct_answers, win_streak, best_streak, accuracy_rate, daily_challenge_completed, last_daily_date) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          progress.username,
          progress.level,
          progress.currentXp,
          progress.nextLevelXp,
          progress.totalGamesPlayed,
          progress.totalCorrectAnswers,
          progress.winStreak,
          progress.bestStreak,
          progress.accuracyRate,
          progress.dailyChallengeCompletedToday ? 1 : 0,
          progress.lastDailyDate
        ]
      );

      // Migrate History
      const hData = localStorage.getItem(KEY_HISTORY);
      const history: QuizResult[] = hData ? JSON.parse(hData) : [];
      for (const h of history) {
        await this.db.run(
          `INSERT OR IGNORE INTO quiz_history (session_id, category_id, total_questions, correct_answers, score_earned, xp_earned, accuracy_percentage, time_taken_seconds, completed_at, is_daily) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            h.sessionId,
            h.categoryId || '',
            h.totalQuestions,
            h.correctAnswers,
            h.scoreEarned,
            h.xpEarned,
            h.accuracyPercentage,
            h.timeTakenSeconds,
            h.completedAt,
            h.isDailyChallenge ? 1 : 0
          ]
        );
      }

      localStorage.setItem(KEY_MIGRATION_DONE, 'true');
    } catch (e) {
      console.error('SQLite migration error:', e);
    }
  }

  private runWebMigrationIfNeeded(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const migrationDone = localStorage.getItem(KEY_MIGRATION_DONE);
      if (migrationDone === 'true') return;

      if (!localStorage.getItem(KEY_PROGRESS)) {
        localStorage.setItem(KEY_PROGRESS, JSON.stringify(INITIAL_USER_PROGRESS));
      }
      if (!localStorage.getItem(KEY_SETTINGS)) {
        localStorage.setItem(KEY_SETTINGS, JSON.stringify({
          language: 'pt',
          soundEnabled: true,
          vibrationEnabled: true,
          notificationsEnabled: true,
          darkMode: true,
          supabaseSyncEnabled: false,
        }));
      }
      if (!localStorage.getItem(KEY_HISTORY)) {
        localStorage.setItem(KEY_HISTORY, JSON.stringify([]));
      }
      if (!localStorage.getItem(KEY_OUTBOX)) {
        localStorage.setItem(KEY_OUTBOX, JSON.stringify([]));
      }

      localStorage.setItem(KEY_MIGRATION_DONE, 'true');
    } catch (e) {
      console.error('Web migration error:', e);
    }
  }

  public getProgress(): UserProgress {
    if (typeof localStorage === 'undefined') return INITIAL_USER_PROGRESS;
    try {
      const data = localStorage.getItem(KEY_PROGRESS);
      return data ? JSON.parse(data) : INITIAL_USER_PROGRESS;
    } catch (e) {
      return INITIAL_USER_PROGRESS;
    }
  }

  public saveProgress(progress: UserProgress): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(KEY_PROGRESS, JSON.stringify(progress));
      this.addToOutbox('UPDATE_PROGRESS', progress);
    } catch (e) {
      console.error('Error saving progress:', e);
    }
  }

  public getSettings(): AppSettings {
    const defaultSettings: AppSettings = {
      language: 'pt',
      soundEnabled: true,
      vibrationEnabled: true,
      notificationsEnabled: true,
      darkMode: true,
      supabaseSyncEnabled: false,
    };
    if (typeof localStorage === 'undefined') return defaultSettings;
    try {
      const data = localStorage.getItem(KEY_SETTINGS);
      return data ? JSON.parse(data) : defaultSettings;
    } catch (e) {
      return defaultSettings;
    }
  }

  public saveSettings(settings: AppSettings): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(KEY_SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Error saving settings:', e);
    }
  }

  public getHistory(): QuizResult[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const data = localStorage.getItem(KEY_HISTORY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  public saveQuizResult(result: QuizResult): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const history = this.getHistory();
      const exists = history.some(item => item.sessionId === result.sessionId);
      if (!exists) {
        history.unshift(result);
        localStorage.setItem(KEY_HISTORY, JSON.stringify(history.slice(0, 100)));
        this.addToOutbox('SAVE_RESULT', result);
      }
    } catch (e) {
      console.error('Error saving quiz result:', e);
    }
  }

  public getOutbox(): SyncOutboxItem[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const data = localStorage.getItem(KEY_OUTBOX);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  private addToOutbox(action: 'SAVE_RESULT' | 'UPDATE_PROGRESS', payload: any): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const outbox = this.getOutbox();
      const newItem: SyncOutboxItem = {
        id: 'sync_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
        action,
        payload,
        timestamp: Date.now(),
      };
      outbox.push(newItem);
      localStorage.setItem(KEY_OUTBOX, JSON.stringify(outbox));
    } catch (e) {
      console.error('Error adding to outbox:', e);
    }
  }

  public clearOutbox(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(KEY_OUTBOX, JSON.stringify([]));
    } catch (e) {
      console.error('Error clearing outbox:', e);
    }
  }
}

export const storageService = new StorageService();
