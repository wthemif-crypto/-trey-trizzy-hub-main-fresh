-- Create profiles table for users
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create content table for media (music, videos, photos)
CREATE TABLE IF NOT EXISTS public.content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL CHECK (type IN ('music', 'video', 'photo', 'article')),
  file_url TEXT,
  thumbnail_url TEXT,
  duration INTEGER, -- in seconds for audio/video
  is_premium BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT true,
  view_count INTEGER DEFAULT 0,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create releases table for albums/singles/EPs
CREATE TABLE IF NOT EXISTS public.releases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('album', 'single', 'ep')),
  cover_url TEXT,
  release_date DATE,
  description TEXT,
  is_published BOOLEAN DEFAULT true,
  streaming_links JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create tracks table for individual songs
CREATE TABLE IF NOT EXISTS public.tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  release_id UUID REFERENCES public.releases(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  track_number INTEGER,
  duration INTEGER, -- in seconds
  file_url TEXT,
  is_premium BOOLEAN DEFAULT false,
  lyrics TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create admin_sessions table for admin login tracking
CREATE TABLE IF NOT EXISTS public.admin_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_token TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.releases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_sessions ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Content policies (public read, admin write via service role)
CREATE POLICY "Published content is viewable by everyone" ON public.content
  FOR SELECT USING (is_published = true);

CREATE POLICY "Premium content viewable by premium users" ON public.content
  FOR SELECT USING (
    is_published = true AND (
      is_premium = false OR
      EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE profiles.id = auth.uid() AND profiles.is_premium = true
      )
    )
  );

-- Releases policies (public read)
CREATE POLICY "Published releases viewable by everyone" ON public.releases
  FOR SELECT USING (is_published = true);

-- Tracks policies (public read for free, premium for premium)
CREATE POLICY "Free tracks viewable by everyone" ON public.tracks
  FOR SELECT USING (is_premium = false);

CREATE POLICY "Premium tracks viewable by premium users" ON public.tracks
  FOR SELECT USING (
    is_premium = false OR
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.is_premium = true
    )
  );

-- Admin sessions policy (only server can access via service role)
CREATE POLICY "Admin sessions managed by service role only" ON public.admin_sessions
  FOR ALL USING (false);
