-- Create likes table for user likes on content and tracks
create table if not exists public.likes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content_id uuid references public.content(id) on delete cascade,
  track_id text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  -- Ensure unique likes per user per content/track
  unique(user_id, content_id),
  unique(user_id, track_id)
);

-- Enable Row Level Security
alter table public.likes enable row level security;

-- Drop existing policies if they exist
drop policy if exists "likes_select_all" on public.likes;
drop policy if exists "likes_insert_own" on public.likes;
drop policy if exists "likes_delete_own" on public.likes;

-- Create policies for likes table
-- Anyone can view likes (for count purposes)
create policy "likes_select_all" 
  on public.likes for select 
  using (true);

-- Users can insert their own likes
create policy "likes_insert_own" 
  on public.likes for insert 
  with check (auth.uid() = user_id);

-- Users can delete their own likes
create policy "likes_delete_own" 
  on public.likes for delete 
  using (auth.uid() = user_id);

-- Create indexes for faster queries
create index if not exists likes_user_id_idx on public.likes(user_id);
create index if not exists likes_content_id_idx on public.likes(content_id);
create index if not exists likes_track_id_idx on public.likes(track_id);
