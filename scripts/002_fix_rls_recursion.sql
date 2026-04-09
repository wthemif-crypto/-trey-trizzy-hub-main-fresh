-- Fix infinite recursion in RLS policies
-- The issue: admin_users policies reference admin_users table, causing infinite recursion

-- Drop the problematic policies on admin_users
DROP POLICY IF EXISTS "Admins can view admin_users" ON public.admin_users;
DROP POLICY IF EXISTS "Super admins can manage admin_users" ON public.admin_users;

-- Create a SECURITY DEFINER function to check admin status
-- This bypasses RLS when checking admin_users table
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_users 
    WHERE user_id = auth.uid()
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_users 
    WHERE user_id = auth.uid() AND role = 'super_admin'
  );
END;
$$;

-- Fix admin_users table policies - use auth.uid() directly without subquery
CREATE POLICY "Users can view their own admin record" ON public.admin_users
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Super admins can manage admin_users" ON public.admin_users
  FOR ALL USING (public.is_super_admin());

-- Drop and recreate policies on other tables to use the new functions
DROP POLICY IF EXISTS "Admins can do everything with releases" ON public.releases;
DROP POLICY IF EXISTS "Admins can do everything with tracks" ON public.tracks;
DROP POLICY IF EXISTS "Admins can do everything with videos" ON public.videos;
DROP POLICY IF EXISTS "Admins can do everything with posts" ON public.posts;
DROP POLICY IF EXISTS "Admins can do everything with media" ON public.media;
DROP POLICY IF EXISTS "Admins can do everything with site_settings" ON public.site_settings;
DROP POLICY IF EXISTS "Admins can do everything with featured_shelves" ON public.featured_shelves;
DROP POLICY IF EXISTS "Admins can do everything with shows" ON public.shows;

-- Recreate with SECURITY DEFINER function
CREATE POLICY "Admins can do everything with releases" ON public.releases
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins can do everything with tracks" ON public.tracks
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins can do everything with videos" ON public.videos
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins can do everything with posts" ON public.posts
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins can do everything with media" ON public.media
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins can do everything with site_settings" ON public.site_settings
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins can do everything with featured_shelves" ON public.featured_shelves
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins can do everything with shows" ON public.shows
  FOR ALL USING (public.is_admin());
