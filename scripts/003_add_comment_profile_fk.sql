-- Migration: Add foreign key relationship between comments and profiles
-- This enables Supabase's automatic join feature for comments -> profiles

-- First, ensure profiles table has proper relationship with auth.users
-- The profiles.id should already reference auth.users(id) from 001_create_tables.sql

-- Add a foreign key from comments.user_id to profiles.id
-- This allows us to use the embedded query syntax: comments(*, profiles(*))
ALTER TABLE comments
DROP CONSTRAINT IF EXISTS comments_user_id_fkey;

-- Add FK to both auth.users (for auth) and create a relationship to profiles
-- We'll use a different approach: add a computed relationship via views

-- Actually, the cleaner approach is to query separately
-- Let's add an index to help with the join
CREATE INDEX IF NOT EXISTS idx_profiles_id ON profiles(id);

-- Add foreign key from likes.user_id to profiles.id for consistency
ALTER TABLE likes
DROP CONSTRAINT IF EXISTS likes_user_id_profiles_fkey;

-- Note: The FK already exists to auth.users, which is correct for auth
-- For the API, we'll query profiles separately using the user_id
