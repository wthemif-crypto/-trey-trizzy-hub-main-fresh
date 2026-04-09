-- Migration: Add social features (likes, comments) and media source fields
-- Run this after 001_create_tables.sql

-- Add media source fields to content table
ALTER TABLE content
ADD COLUMN IF NOT EXISTS media_source_type TEXT CHECK (media_source_type IN ('youtube', 'google_drive', 'vercel_blob', 'external')),
ADD COLUMN IF NOT EXISTS media_url TEXT,
ADD COLUMN IF NOT EXISTS access_level TEXT DEFAULT 'public' CHECK (access_level IN ('public', 'members_only'));

-- Add media source fields to tracks table
ALTER TABLE tracks
ADD COLUMN IF NOT EXISTS audio_source_type TEXT CHECK (audio_source_type IN ('google_drive', 'vercel_blob', 'external')),
ADD COLUMN IF NOT EXISTS audio_url TEXT,
ADD COLUMN IF NOT EXISTS access_level TEXT DEFAULT 'members_only' CHECK (access_level IN ('public', 'members_only'));

-- Create likes table
CREATE TABLE IF NOT EXISTS likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content_id UUID REFERENCES content(id) ON DELETE CASCADE,
  track_id UUID REFERENCES tracks(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  -- Ensure a user can only like each item once
  UNIQUE(user_id, content_id),
  UNIQUE(user_id, track_id),
  -- Ensure at least one target is specified
  CHECK (content_id IS NOT NULL OR track_id IS NOT NULL)
);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content_id UUID REFERENCES content(id) ON DELETE CASCADE,
  track_id UUID REFERENCES tracks(id) ON DELETE CASCADE,
  text TEXT NOT NULL CHECK (char_length(text) > 0 AND char_length(text) <= 1000),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  -- Ensure at least one target is specified
  CHECK (content_id IS NOT NULL OR track_id IS NOT NULL)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_likes_content_id ON likes(content_id);
CREATE INDEX IF NOT EXISTS idx_likes_track_id ON likes(track_id);
CREATE INDEX IF NOT EXISTS idx_likes_user_id ON likes(user_id);
CREATE INDEX IF NOT EXISTS idx_comments_content_id ON comments(content_id);
CREATE INDEX IF NOT EXISTS idx_comments_track_id ON comments(track_id);
CREATE INDEX IF NOT EXISTS idx_comments_user_id ON comments(user_id);
CREATE INDEX IF NOT EXISTS idx_comments_created_at ON comments(created_at DESC);

-- Enable RLS on new tables
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Likes policies
CREATE POLICY "Users can view all likes" ON likes
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create likes" ON likes
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own likes" ON likes
  FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- Comments policies
CREATE POLICY "Anyone can view comments" ON comments
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create comments" ON comments
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own comments" ON comments
  FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments" ON comments
  FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- Admin can manage all comments
CREATE POLICY "Admin can manage all comments" ON comments
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_comments_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for comments updated_at
DROP TRIGGER IF EXISTS comments_updated_at ON comments;
CREATE TRIGGER comments_updated_at
  BEFORE UPDATE ON comments
  FOR EACH ROW
  EXECUTE FUNCTION update_comments_updated_at();

-- Create view for content with like/comment counts
CREATE OR REPLACE VIEW content_with_counts AS
SELECT 
  c.*,
  COALESCE(l.like_count, 0) AS like_count,
  COALESCE(cm.comment_count, 0) AS comment_count
FROM content c
LEFT JOIN (
  SELECT content_id, COUNT(*) AS like_count
  FROM likes
  WHERE content_id IS NOT NULL
  GROUP BY content_id
) l ON c.id = l.content_id
LEFT JOIN (
  SELECT content_id, COUNT(*) AS comment_count
  FROM comments
  WHERE content_id IS NOT NULL
  GROUP BY content_id
) cm ON c.id = cm.content_id;

-- Create view for tracks with like/comment counts
CREATE OR REPLACE VIEW tracks_with_counts AS
SELECT 
  t.*,
  COALESCE(l.like_count, 0) AS like_count,
  COALESCE(cm.comment_count, 0) AS comment_count
FROM tracks t
LEFT JOIN (
  SELECT track_id, COUNT(*) AS like_count
  FROM likes
  WHERE track_id IS NOT NULL
  GROUP BY track_id
) l ON t.id = l.track_id
LEFT JOIN (
  SELECT track_id, COUNT(*) AS comment_count
  FROM comments
  WHERE track_id IS NOT NULL
  GROUP BY track_id
) cm ON t.id = cm.track_id;
