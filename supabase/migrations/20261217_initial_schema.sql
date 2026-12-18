-- =====================================================================
-- QUIZMASTER - Supabase Database Schema & RLS Security Policies
-- Phase 2.0 Migration Script
-- =====================================================================

-- 1. Profiles Table (Public user profile)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. User Progress Table (XP, level, streaks)
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  level INTEGER DEFAULT 1,
  current_xp INTEGER DEFAULT 0,
  next_level_xp INTEGER DEFAULT 1000,
  total_games_played INTEGER DEFAULT 0,
  total_correct_answers INTEGER DEFAULT 0,
  win_streak INTEGER DEFAULT 0,
  best_streak INTEGER DEFAULT 0,
  accuracy_rate INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Quiz History Table (Match results & scores)
CREATE TABLE IF NOT EXISTS quiz_history (
  session_id TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category_id TEXT,
  total_questions INTEGER NOT NULL,
  correct_answers INTEGER NOT NULL,
  score_earned INTEGER NOT NULL,
  xp_earned INTEGER NOT NULL,
  accuracy_percentage INTEGER NOT NULL,
  time_taken_seconds INTEGER NOT NULL,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  is_daily INTEGER DEFAULT 0
);

-- 4. Achievements Table
CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_key TEXT NOT NULL,
  unlocked_at TIMESTAMPTZ DEFAULT NOW(),
  progress INTEGER DEFAULT 0,
  max_progress INTEGER DEFAULT 1,
  UNIQUE(user_id, achievement_key)
);

-- 5. User Statistics Table (Aggregated stats)
CREATE TABLE IF NOT EXISTS user_statistics (
  user_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  total_time_played_seconds INTEGER DEFAULT 0,
  favorite_category TEXT,
  perfect_games_count INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Sync Events Table (Outbox & deduplication control)
CREATE TABLE IF NOT EXISTS sync_events (
  event_id TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  synced_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================================
CREATE INDEX IF NOT EXISTS idx_quiz_history_user_id ON quiz_history(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_xp ON user_progress(current_xp DESC);
CREATE INDEX IF NOT EXISTS idx_achievements_user_id ON achievements(user_id);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE sync_events ENABLE ROW LEVEL SECURITY;

-- Profiles: Anyone can read public profiles; users can update their own profile
CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- User Progress: Private to owner (public read for global leaderboard ranking)
CREATE POLICY "User progress viewable by everyone for leaderboard" ON user_progress FOR SELECT USING (true);
CREATE POLICY "Users can insert their own progress" ON user_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own progress" ON user_progress FOR UPDATE USING (auth.uid() = user_id);

-- Quiz History: Private to owner
CREATE POLICY "Users can view their own quiz history" ON quiz_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own quiz history" ON quiz_history FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Achievements: Private to owner
CREATE POLICY "Users can view their own achievements" ON achievements FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can modify their own achievements" ON achievements FOR ALL USING (auth.uid() = user_id);

-- User Statistics: Public read for leaderboard, private write
CREATE POLICY "Statistics viewable by everyone" ON user_statistics FOR SELECT USING (true);
CREATE POLICY "Users can modify their own statistics" ON user_statistics FOR ALL USING (auth.uid() = user_id);

-- Sync Events: Private to owner
CREATE POLICY "Users can manage their own sync events" ON sync_events FOR ALL USING (auth.uid() = user_id);
