-- Create content table for videos, photos, and music
create table if not exists public.content (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  type text not null check (type in ('video', 'photo', 'music')),
  url text,
  file_url text,
  thumbnail_url text,
  is_premium boolean default false,
  is_published boolean default true,
  metadata jsonb default '{}'::jsonb,
  media_source_type text default 'upload' check (media_source_type in ('upload', 'youtube', 'spotify', 'soundcloud', 'external')),
  media_url text,
  access_level text default 'public' check (access_level in ('public', 'members', 'premium')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.content enable row level security;

-- Drop existing policies if they exist
drop policy if exists "content_select_published" on public.content;
drop policy if exists "content_select_all_admin" on public.content;
drop policy if exists "content_insert_admin" on public.content;
drop policy if exists "content_update_admin" on public.content;
drop policy if exists "content_delete_admin" on public.content;

-- Create policies for content table
-- Anyone can view published content
create policy "content_select_published" 
  on public.content for select 
  using (is_published = true);

-- Admins can view all content (using service role or checking is_admin in profiles)
create policy "content_select_all_admin" 
  on public.content for select 
  using (
    exists (
      select 1 from public.profiles 
      where profiles.id = auth.uid() 
      and profiles.is_admin = true
    )
  );

-- Admins can insert content
create policy "content_insert_admin" 
  on public.content for insert 
  with check (
    exists (
      select 1 from public.profiles 
      where profiles.id = auth.uid() 
      and profiles.is_admin = true
    )
  );

-- Admins can update content
create policy "content_update_admin" 
  on public.content for update 
  using (
    exists (
      select 1 from public.profiles 
      where profiles.id = auth.uid() 
      and profiles.is_admin = true
    )
  );

-- Admins can delete content
create policy "content_delete_admin" 
  on public.content for delete 
  using (
    exists (
      select 1 from public.profiles 
      where profiles.id = auth.uid() 
      and profiles.is_admin = true
    )
  );

-- Create trigger to auto-update updated_at
drop trigger if exists update_content_updated_at on public.content;

create trigger update_content_updated_at
  before update on public.content
  for each row
  execute function public.update_updated_at_column();

-- Create index for faster queries
create index if not exists content_type_idx on public.content(type);
create index if not exists content_is_published_idx on public.content(is_published);
create index if not exists content_created_at_idx on public.content(created_at desc);
