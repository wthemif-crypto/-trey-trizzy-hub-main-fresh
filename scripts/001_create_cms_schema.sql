-- Trey Trizzy CMS Database Schema
-- This creates all tables for the admin CMS

-- ============================================
-- ADMIN USERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('super_admin', 'admin', 'editor')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- RELEASES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.releases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('album', 'ep', 'single', 'mixtape')),
  release_date DATE NOT NULL,
  description TEXT,
  cover_art_url TEXT,
  spotify_url TEXT,
  apple_music_url TEXT,
  amazon_music_url TEXT,
  youtube_url TEXT,
  soundcloud_url TEXT,
  tidal_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  mood TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- TRACKS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  release_id UUID REFERENCES public.releases(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  track_number INTEGER NOT NULL,
  duration INTEGER NOT NULL DEFAULT 0,
  is_explicit BOOLEAN NOT NULL DEFAULT FALSE,
  preview_url TEXT,
  lyrics TEXT,
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  is_members_only BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- VIDEOS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL CHECK (type IN ('music_video', 'behind_the_scenes', 'live_performance', 'visualizer', 'interview', 'documentary')),
  duration INTEGER NOT NULL DEFAULT 0,
  release_date DATE NOT NULL,
  thumbnail_url TEXT,
  video_url TEXT,
  youtube_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  is_members_only BOOLEAN NOT NULL DEFAULT FALSE,
  related_release_id UUID REFERENCES public.releases(id) ON DELETE SET NULL,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- POSTS TABLE (Blog/News)
-- ============================================
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT NOT NULL,
  featured_image_url TEXT,
  category TEXT NOT NULL CHECK (category IN ('news', 'behind_the_music', 'updates', 'personal', 'fan_spotlight')),
  tags TEXT[] DEFAULT '{}',
  published_at TIMESTAMPTZ,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  author TEXT NOT NULL DEFAULT 'Trey Trizzy',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- MEDIA LIBRARY TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  filename TEXT NOT NULL,
  url TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size INTEGER NOT NULL DEFAULT 0,
  width INTEGER,
  height INTEGER,
  alt_text TEXT,
  folder TEXT DEFAULT 'general',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- SITE SETTINGS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  value JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- FEATURED SHELVES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.featured_shelves (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT,
  type TEXT NOT NULL CHECK (type IN ('releases', 'videos', 'posts')),
  mood TEXT,
  item_ids UUID[] DEFAULT '{}',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- SHOWS/EVENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.shows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  venue TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT,
  country TEXT NOT NULL DEFAULT 'USA',
  event_date TIMESTAMPTZ NOT NULL,
  doors_time TIMESTAMPTZ,
  ticket_url TEXT,
  is_sold_out BOOLEAN NOT NULL DEFAULT FALSE,
  is_cancelled BOOLEAN NOT NULL DEFAULT FALSE,
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Enable RLS on all tables
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.releases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.featured_shelves ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shows ENABLE ROW LEVEL SECURITY;

-- Public read access for public content
CREATE POLICY "Public can view public releases" ON public.releases
  FOR SELECT USING (is_public = TRUE);

CREATE POLICY "Public can view public tracks" ON public.tracks
  FOR SELECT USING (is_public = TRUE);

CREATE POLICY "Public can view public videos" ON public.videos
  FOR SELECT USING (is_public = TRUE);

CREATE POLICY "Public can view published posts" ON public.posts
  FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Public can view media" ON public.media
  FOR SELECT USING (TRUE);

CREATE POLICY "Public can view active shelves" ON public.featured_shelves
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public can view public shows" ON public.shows
  FOR SELECT USING (is_public = TRUE);

-- Admin full access (using service role or checking admin_users table)
-- These policies allow authenticated users who are in admin_users table

CREATE POLICY "Admins can do everything with releases" ON public.releases
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.admin_users 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can do everything with tracks" ON public.tracks
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.admin_users 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can do everything with videos" ON public.videos
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.admin_users 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can do everything with posts" ON public.posts
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.admin_users 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can do everything with media" ON public.media
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.admin_users 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can do everything with site_settings" ON public.site_settings
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.admin_users 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can do everything with featured_shelves" ON public.featured_shelves
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.admin_users 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can do everything with shows" ON public.shows
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.admin_users 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view admin_users" ON public.admin_users
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.admin_users 
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Super admins can manage admin_users" ON public.admin_users
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.admin_users 
      WHERE user_id = auth.uid() AND role = 'super_admin'
    )
  );

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX IF NOT EXISTS idx_releases_release_date ON public.releases(release_date DESC);
CREATE INDEX IF NOT EXISTS idx_releases_is_featured ON public.releases(is_featured) WHERE is_featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_tracks_release_id ON public.tracks(release_id);
CREATE INDEX IF NOT EXISTS idx_videos_release_date ON public.videos(release_date DESC);
CREATE INDEX IF NOT EXISTS idx_posts_slug ON public.posts(slug);
CREATE INDEX IF NOT EXISTS idx_posts_published_at ON public.posts(published_at DESC) WHERE is_published = TRUE;
CREATE INDEX IF NOT EXISTS idx_shows_event_date ON public.shows(event_date);
CREATE INDEX IF NOT EXISTS idx_featured_shelves_order ON public.featured_shelves(display_order);

-- ============================================
-- INSERT DEFAULT SITE SETTINGS
-- ============================================
INSERT INTO public.site_settings (key, value) VALUES
  ('artist_info', '{"name": "Trey Trizzy", "tagline": "Memphis Artist", "bio": "Born and raised in Memphis, Trey Trizzy brings raw emotion and authentic storytelling to every track.", "location": "Memphis, TN"}'),
  ('social_links', '{"spotify": "", "appleMusic": "", "instagram": "", "twitter": "", "tiktok": "", "youtube": ""}'),
  ('hero_settings', '{"headline": "TREY TRIZZY", "subheadline": "Experience the sound", "cta_text": "Listen Now", "cta_link": "/listen"}'),
  ('theme_settings', '{"primary_color": "#C9A227", "accent_color": "#D4AF37"}')
ON CONFLICT (key) DO NOTHING;
