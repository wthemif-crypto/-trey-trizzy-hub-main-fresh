-- Create comments table for user comments on content and tracks
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content_id uuid references public.content(id) on delete cascade,
  track_id text,
  text text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.comments enable row level security;

-- Drop existing policies if they exist
drop policy if exists "comments_select_all" on public.comments;
drop policy if exists "comments_insert_own" on public.comments;
drop policy if exists "comments_update_own" on public.comments;
drop policy if exists "comments_delete_own" on public.comments;
drop policy if exists "comments_delete_admin" on public.comments;

-- Create policies for comments table
-- Anyone can view comments
create policy "comments_select_all" 
  on public.comments for select 
  using (true);

-- Authenticated users can insert comments
create policy "comments_insert_own" 
  on public.comments for insert 
  with check (auth.uid() = user_id);

-- Users can update their own comments
create policy "comments_update_own" 
  on public.comments for update 
  using (auth.uid() = user_id);

-- Users can delete their own comments
create policy "comments_delete_own" 
  on public.comments for delete 
  using (auth.uid() = user_id);

-- Admins can delete any comment
create policy "comments_delete_admin" 
  on public.comments for delete 
  using (
    exists (
      select 1 from public.profiles 
      where profiles.id = auth.uid() 
      and profiles.is_admin = true
    )
  );

-- Create trigger to auto-update updated_at
drop trigger if exists update_comments_updated_at on public.comments;

create trigger update_comments_updated_at
  before update on public.comments
  for each row
  execute function public.update_updated_at_column();

-- Create indexes for faster queries
create index if not exists comments_user_id_idx on public.comments(user_id);
create index if not exists comments_content_id_idx on public.comments(content_id);
create index if not exists comments_track_id_idx on public.comments(track_id);
create index if not exists comments_created_at_idx on public.comments(created_at desc);
