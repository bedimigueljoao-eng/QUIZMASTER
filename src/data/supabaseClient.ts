/**
 * Supabase Client Configuration & Offline-First Sync Service
 * QUIZMASTER - Phase 2.0
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { storageService, SyncOutboxItem } from './storageService';

const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

export const supabase: SupabaseClient | null = 
  supabaseUrl && supabaseAnonKey && supabaseUrl !== 'YOUR_SUPABASE_URL'
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

class SupabaseSyncService {
  private isSyncing = false;

  /**
   * Attempt to sync pending outbox operations to Supabase if online and authenticated
   */
  public async syncOutbox(): Promise<void> {
    if (!supabase || this.isSyncing) return;

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session || !session.user) return; // Must be authenticated to sync

      this.isSyncing = true;
      const outbox = storageService.getOutbox();
      if (outbox.length === 0) {
        this.isSyncing = false;
        return;
      }

      const userId = session.user.id;
      const successfullySyncedIds: string[] = [];

      for (const item of outbox) {
        try {
          if (item.action === 'UPDATE_PROGRESS') {
            const progress = item.payload;
            const { error } = await supabase
              .from('user_progress')
              .upsert({
                user_id: userId,
                level: progress.level,
                current_xp: progress.currentXp,
                next_level_xp: progress.nextLevelXp,
                total_games_played: progress.totalGamesPlayed,
                total_correct_answers: progress.totalCorrectAnswers,
                win_streak: progress.winStreak,
                best_streak: progress.bestStreak,
                accuracy_rate: progress.accuracyRate,
                updated_at: new Date().toISOString()
              }, { onConflict: 'user_id' });

            if (!error) successfullySyncedIds.push(item.id);
          } else if (item.action === 'SAVE_RESULT') {
            const result = item.payload;
            const { error } = await supabase
              .from('quiz_history')
              .upsert({
                session_id: result.sessionId,
                user_id: userId,
                category_id: result.categoryId || 'geral',
                total_questions: result.totalQuestions,
                correct_answers: result.correctAnswers,
                score_earned: result.scoreEarned,
                xp_earned: result.xpEarned,
                accuracy_percentage: result.accuracyPercentage,
                time_taken_seconds: result.timeTakenSeconds,
                completed_at: new Date().toISOString(),
                is_daily: result.isDailyChallenge ? 1 : 0
              }, { onConflict: 'session_id' });

            if (!error) successfullySyncedIds.push(item.id);
          }
        } catch (itemErr) {
          console.warn('Failed syncing outbox item:', item.id, itemErr);
        }
      }

      // Remove successfully synced items from outbox
      if (successfullySyncedIds.length > 0) {
        const remaining = outbox.filter(item => !successfullySyncedIds.includes(item.id));
        try {
          localStorage.setItem('quizmaster_sync_outbox', JSON.stringify(remaining));
        } catch (e) {
          // fallback
        }
      }
    } catch (e) {
      console.warn('Sync outbox network error:', e);
    } finally {
      this.isSyncing = false;
    }
  }
}

export const supabaseSyncService = new SupabaseSyncService();
