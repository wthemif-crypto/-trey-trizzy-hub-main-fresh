-- Create fan_posts table for admin posts to fans
create table if not exists public.fan_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  image_url text,
  is_published boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.fan_posts enable row level security;

-- Drop existing policies if they exist
drop policy if exists "fan_posts_select_published" on public.fan_posts;
drop policy if exists "fan_posts_select_all_admin" on public.fan_posts;
drop policy if exists "fan_posts_insert_admin" on public.fan_posts;
drop policy if exists "fan_posts_update_admin" on public.fan_posts;
drop policy if exists "fan_posts_delete_admin" on public.fan_posts;

-- Create policies for fan_posts table
-- Anyone can view published fan posts
create policy "fan_posts_select_published" 
  on public.fan_posts for select 
  using (is_published = true);

-- Admins can view all fan posts
create policy "fan_posts_select_all_admin" 
  on public.fan_posts for select 
  using (
    exists (
      select 1 from public.profiles 
      where profiles.id = auth.uid() 
      and profiles.is_admin = true
    )
  );

-- Admins can insert fan posts
create policy "fan_posts_insert_admin" 
  on public.fan_posts for insert 
  with check (
    exists (
      select 1 from public.profiles 
      where profiles.id = auth.uid() 
      and profiles.is_admin = true
    )
  );

-- Admins can update fan posts
create policy "fan_posts_update_admin" 
  on public.fan_posts for update 
  using (
    exists (
      select 1 from public.profiles 
      where profiles.id = auth.uid() 
      and profiles.is_admin = true
    )
  );

-- Admins can delete fan posts
create policy "fan_posts_delete_admin" 
  on public.fan_posts for delete 
  using (
    exists (
      select 1 from public.profiles 
      where profiles.id = auth.uid() 
      and profiles.is_admin = true
    )
  );

-- Create trigger to auto-update updated_at
drop trigger if exists update_fan_posts_updated_at on public.fan_posts;

create trigger update_fan_posts_updated_at
  before update on public.fan_posts
  for each row
  execute function public.update_updated_at_column();

-- Create index for faster queries
create index if not exists fan_posts_created_at_idx on public.fan_posts(created_at desc);
create index if not exists fan_posts_is_published_idx on public.fan_posts(is_published);
