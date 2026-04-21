create table if not exists public.release_engagement_events (
  id bigint generated always as identity primary key,
  release_key text not null,
  event_name text not null check (
    event_name in ('press_play_click', 'choose_platform_click', 'platform_pill_click')
  ),
  section text not null check (section in ('home', 'listen', 'watch')),
  platform text not null default '',
  occurred_at timestamptz not null default timezone('utc', now()),
  metadata jsonb not null default '{}'::jsonb
);

create index if not exists release_engagement_events_occurred_at_idx
  on public.release_engagement_events (occurred_at desc);

create index if not exists release_engagement_events_release_key_idx
  on public.release_engagement_events (release_key, occurred_at desc);

create table if not exists public.release_engagement_scores (
  release_key text primary key,
  press_play_clicks integer not null default 0 check (press_play_clicks >= 0),
  choose_platform_clicks integer not null default 0 check (choose_platform_clicks >= 0),
  platform_pill_clicks integer not null default 0 check (platform_pill_clicks >= 0),
  engagement_score integer not null default 0 check (engagement_score >= 0),
  last_refreshed_at timestamptz not null default timezone('utc', now()),
  window_started_at timestamptz not null,
  window_ended_at timestamptz not null,
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.release_engagement_refresh_runs (
  id bigint generated always as identity primary key,
  status text not null check (status in ('running', 'success', 'failed', 'skipped')),
  started_at timestamptz not null default timezone('utc', now()),
  finished_at timestamptz,
  lookback_days integer not null default 14 check (lookback_days > 0),
  force_run boolean not null default false,
  processed_events integer not null default 0 check (processed_events >= 0),
  releases_scored integer not null default 0 check (releases_scored >= 0),
  message text
);

create index if not exists release_engagement_refresh_runs_status_idx
  on public.release_engagement_refresh_runs (status, id desc);

alter table public.release_engagement_events enable row level security;
alter table public.release_engagement_scores enable row level security;
alter table public.release_engagement_refresh_runs enable row level security;
