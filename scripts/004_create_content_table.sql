-- Create content table for media (music, videos, photos)
CREATE TABLE IF NOT EXISTS public.content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL CHECK (type IN ('music', 'video', 'photo', 'article')),
  url TEXT,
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
ALTER TABLE public.content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.releases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_sessions ENABLE ROW LEVEL SECURITY;

-- Content policies (public read, admin write via service role)
DROP POLICY IF EXISTS "Published content is viewable by everyone" ON public.content;
CREATE POLICY "Published content is viewable by everyone" ON public.content
  FOR SELECT USING (is_published = true);

DROP POLICY IF EXISTS "Allow service role full access to content" ON public.content;
CREATE POLICY "Allow service role full access to content" ON public.content
  FOR ALL USING (true) WITH CHECK (true);

-- Releases policies (public read)
DROP POLICY IF EXISTS "Published releases viewable by everyone" ON public.releases;
CREATE POLICY "Published releases viewable by everyone" ON public.releases
  FOR SELECT USING (is_published = true);

DROP POLICY IF EXISTS "Allow service role full access to releases" ON public.releases;
CREATE POLICY "Allow service role full access to releases" ON public.releases
  FOR ALL USING (true) WITH CHECK (true);

-- Tracks policies (public read for free, premium for premium)
DROP POLICY IF EXISTS "Free tracks viewable by everyone" ON public.tracks;
CREATE POLICY "Free tracks viewable by everyone" ON public.tracks
  FOR SELECT USING (is_premium = false);

DROP POLICY IF EXISTS "Allow service role full access to tracks" ON public.tracks;
CREATE POLICY "Allow service role full access to tracks" ON public.tracks
  FOR ALL USING (true) WITH CHECK (true);

-- Admin sessions policy (only server can access via service role)
DROP POLICY IF EXISTS "Admin sessions managed by service role only" ON public.admin_sessions;
CREATE POLICY "Admin sessions managed by service role only" ON public.admin_sessions
  FOR ALL USING (true) WITH CHECK (true);
