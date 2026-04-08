-- Create admin_users table for admin authentication
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Admin users can only be accessed via service role (no public access)
CREATE POLICY "Admin users managed by service role only" ON public.admin_users
  FOR ALL USING (false);

-- Insert default admin user
-- Password: August12th! (bcrypt hash generated with cost 10)
-- This hash is for 'August12th!' - generated using bcrypt
INSERT INTO public.admin_users (username, password_hash)
VALUES (
  'californiatrey',
  '$2b$10$K8YB8HnDVxXvKgZxPvQkXeqk9YQ8ZjJx5vHfXkGvNzJpQ3mYwLRxy'
)
ON CONFLICT (username) DO UPDATE SET
  password_hash = EXCLUDED.password_hash,
  updated_at = now();
