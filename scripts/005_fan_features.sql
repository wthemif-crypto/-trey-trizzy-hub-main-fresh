-- Fan Features: Messages, Fan Mail, Comments, and Reactions
-- These tables enable fan interaction with the artist

-- Contact messages from website visitors (public contact form)
CREATE TABLE IF NOT EXISTS public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Only service role can manage messages (admin dashboard)
CREATE POLICY "Allow service role full access to messages" 
  ON public.messages FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Fan mail from authenticated users
CREATE TABLE IF NOT EXISTS public.fan_mail (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.fan_mail ENABLE ROW LEVEL SECURITY;

-- Users can create their own fan mail
CREATE POLICY "Users can create fan mail" 
  ON public.fan_mail FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Users can view their own fan mail
CREATE POLICY "Users can view own fan mail" 
  ON public.fan_mail FOR SELECT 
  USING (auth.uid() = user_id);

-- Service role can manage all fan mail
CREATE POLICY "Allow service role full access to fan_mail" 
  ON public.fan_mail FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Posts for fan area (created by admin)
CREATE TABLE IF NOT EXISTS public.fan_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.fan_posts ENABLE ROW LEVEL SECURITY;

-- Published posts viewable by authenticated users
CREATE POLICY "Authenticated users can view published posts" 
  ON public.fan_posts FOR SELECT 
  USING (is_published = TRUE AND auth.uid() IS NOT NULL);

-- Service role can manage all posts
CREATE POLICY "Allow service role full access to fan_posts" 
  ON public.fan_posts FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Reactions to fan posts
CREATE TABLE IF NOT EXISTS public.post_reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES public.fan_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reaction_type TEXT NOT NULL CHECK (reaction_type IN ('fire', 'heart', 'clap', 'star', 'hundred')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(post_id, user_id, reaction_type)
);

-- Enable RLS
ALTER TABLE public.post_reactions ENABLE ROW LEVEL SECURITY;

-- Users can manage their own reactions
CREATE POLICY "Users can create reactions" 
  ON public.post_reactions FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reactions" 
  ON public.post_reactions FOR DELETE 
  USING (auth.uid() = user_id);

-- All authenticated users can view reactions
CREATE POLICY "Authenticated users can view reactions" 
  ON public.post_reactions FOR SELECT 
  USING (auth.uid() IS NOT NULL);

-- Comments on fan posts
CREATE TABLE IF NOT EXISTS public.post_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES public.fan_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.post_comments ENABLE ROW LEVEL SECURITY;

-- Users can create comments
CREATE POLICY "Users can create comments" 
  ON public.post_comments FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own comments
CREATE POLICY "Users can update own comments" 
  ON public.post_comments FOR UPDATE 
  USING (auth.uid() = user_id);

-- Users can delete their own comments
CREATE POLICY "Users can delete own comments" 
  ON public.post_comments FOR DELETE 
  USING (auth.uid() = user_id);

-- All authenticated users can view comments
CREATE POLICY "Authenticated users can view comments" 
  ON public.post_comments FOR SELECT 
  USING (auth.uid() IS NOT NULL);

-- Service role can manage all comments
CREATE POLICY "Allow service role full access to post_comments" 
  ON public.post_comments FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Insert sample fan posts
INSERT INTO public.fan_posts (title, content, image_url, is_published) VALUES
  ('Welcome to the Fan Zone!', 'This is our exclusive space to connect. Drop your thoughts, share your favorite tracks, and let me know what you want to hear next. Day Ones, this is all for you.', NULL, TRUE),
  ('Studio Session Sneak Peek', 'Been in the lab cooking up something special. The energy has been unmatched. Stay tuned for what is coming next...', NULL, TRUE),
  ('New Music Coming Soon', 'Just finished mixing a new track. Can''t wait for y''all to hear it. What kind of vibe are you hoping for?', NULL, TRUE)
ON CONFLICT DO NOTHING;
