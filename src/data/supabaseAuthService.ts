/**
 * Supabase Authentication, Real Sync & Global Leaderboard Service
 * QUIZMASTER - Phase 2.1
 */

import { supabase } from './supabaseClient';
import { storageService } from './storageService';
import { UserProgress, QuizResult } from '../domain/models';

export interface LeaderboardEntry {
  userId: string;
  username: string;
  level: number;
  xp: number;
  rank: number;
}

class SupabaseAuthService {
  /**
   * Check if Supabase client is active and configured
   */
  public isConfigured(): boolean {
    return supabase !== null;
  }

  /**
   * Sign up new user with email, password, and username
   */
  public async signUp(email: string, pass: string, username: string): Promise<{ success: boolean; error?: string }> {
    if (!supabase) return { success: false, error: 'Supabase não configurado.' };

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password: pass,
      });

      if (authError) return { success: false, error: authError.message };
      if (!data.user) return { success: false, error: 'Erro ao criar utilizador.' };

      // Create public profile
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({ id: data.user.id, username });

      if (profileError) {
        return { success: false, error: profileError.message };
      }

      // Initialize user progress with current local progress
      const localProgress = storageService.getProgress();
      await supabase
        .from('user_progress')
        .insert({
          user_id: data.user.id,
          level: localProgress.level,
          current_xp: localProgress.currentXp,
          next_level_xp: localProgress.nextLevelXp,
          total_games_played: localProgress.totalGamesPlayed,
          total_correct_answers: localProgress.totalCorrectAnswers,
          win_streak: localProgress.winStreak,
          best_streak: localProgress.bestStreak,
          accuracy_rate: localProgress.accuracyRate,
        });

      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message || 'Erro inesperado no registo.' };
    }
  }

  /**
   * Sign in existing user and merge local progress with remote
   */
  public async signIn(email: string, pass: string): Promise<{ success: boolean; error?: string }> {
    if (!supabase) return { success: false, error: 'Supabase não configurado.' };

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password: pass,
      });

      if (authError) return { success: false, error: authError.message };
      if (!data.user) return { success: false, error: 'Erro ao iniciar sessão.' };

      // Fetch remote progress and merge conflict resolution (highest XP wins)
      const { data: remoteProg } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', data.user.id)
        .single();

      const localProg = storageService.getProgress();

      if (remoteProg) {
        const remoteXp = remoteProg.current_xp || 0;
        if (localProg.currentXp > remoteXp) {
          // Local progress is ahead, push to remote
          await supabase
            .from('user_progress')
            .update({
              level: localProg.level,
              current_xp: localProg.currentXp,
              next_level_xp: localProg.nextLevelXp,
              total_games_played: localProg.totalGamesPlayed,
              total_correct_answers: localProg.totalCorrectAnswers,
              win_streak: localProg.winStreak,
              best_streak: localProg.bestStreak,
              accuracy_rate: localProg.accuracyRate,
              updated_at: new Date().toISOString()
            })
            .eq('user_id', data.user.id);
        } else {
          // Remote progress is ahead or equal, update local
          const merged: UserProgress = {
            ...localProg,
            level: remoteProg.level,
            currentXp: remoteProg.current_xp,
            nextLevelXp: remoteProg.next_level_xp,
            totalGamesPlayed: remoteProg.total_games_played,
            totalCorrectAnswers: remoteProg.total_correct_answers,
            winStreak: remoteProg.win_streak,
            bestStreak: remoteProg.best_streak,
            accuracyRate: remoteProg.accuracy_rate,
          };
          storageService.saveProgress(merged);
        }
      }

      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message || 'Erro ao iniciar sessão.' };
    }
  }

  /**
   * Sign out current user
   */
  public async signOut(): Promise<void> {
    if (!supabase) return;
    await supabase.auth.signOut();
  }

  /**
   * Fetch real global leaderboard from Supabase
   */
  public async fetchGlobalLeaderboard(limit = 10): Promise<LeaderboardEntry[]> {
    if (!supabase) return [];

    try {
      const { data, error } = await supabase
        .from('user_progress')
        .select(`
          current_xp,
          level,
          user_id,
          profiles (
            username
          )
        `)
        .order('current_xp', { ascending: false })
        .limit(limit);

      if (error || !data) return [];

      return data.map((item: any, index: number) => ({
        userId: item.user_id,
        username: item.profiles?.username || 'Mestre Anónimo',
        level: item.level || 1,
        xp: item.current_xp || 0,
        rank: index + 1,
      }));
    } catch (e) {
      console.error('Error fetching global leaderboard:', e);
      return [];
    }
  }
}

export const supabaseAuthService = new SupabaseAuthService();
