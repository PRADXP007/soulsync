-- SoulSync Database Schema for Supabase / PostgreSQL

-- Create Users / Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  intent TEXT DEFAULT 'deep',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Rooms Table
CREATE TABLE IF NOT EXISTS public.rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(10) UNIQUE NOT NULL,
  host_id UUID NOT NULL,
  guest_id UUID,
  game_mode TEXT DEFAULT 'deep',
  current_question_index INT DEFAULT 0,
  total_questions INT DEFAULT 5,
  status TEXT DEFAULT 'waiting', -- waiting, active, completed
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Questions Table
CREATE TABLE IF NOT EXISTS public.questions (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  mode TEXT NOT NULL,
  text TEXT NOT NULL,
  subtitle TEXT,
  depth_level INT DEFAULT 3
);

-- Create Player Answers Table
CREATE TABLE IF NOT EXISTS public.answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES public.rooms(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  user_id UUID NOT NULL,
  user_name TEXT NOT NULL,
  content TEXT NOT NULL,
  round_number INT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Round Results Table
CREATE TABLE IF NOT EXISTS public.round_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES public.rooms(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  round_number INT NOT NULL,
  similarity_score INT NOT NULL,
  key_alignment TEXT NOT NULL,
  growth_area TEXT NOT NULL,
  ai_explanation TEXT NOT NULL,
  host_answer TEXT,
  guest_answer TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Realtime on Rooms and Answers tables for instant multiplayer sync
ALTER PUBLICATION supabase_realtime ADD TABLE rooms;
ALTER PUBLICATION supabase_realtime ADD TABLE answers;
ALTER PUBLICATION supabase_realtime ADD TABLE round_results;
