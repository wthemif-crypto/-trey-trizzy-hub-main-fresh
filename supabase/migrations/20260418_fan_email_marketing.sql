create extension if not exists pgcrypto;

create table if not exists public.fan_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  name text,
  phone text,
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed', 'bounced', 'complained')),
  source text not null default 'website',
  marketing_consent boolean not null default false,
  consent_text text,
  consent_timestamp timestamptz,
  consent_ip inet,
  tags text[] not null default '{}'::text[],
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unsubscribed_at timestamptz,
  unsubscribe_token text not null default encode(gen_random_bytes(24), 'hex')
);

create unique index if not exists fan_subscribers_email_lower_idx
  on public.fan_subscribers (lower(email));

create unique index if not exists fan_subscribers_unsubscribe_token_idx
  on public.fan_subscribers (unsubscribe_token);

create index if not exists fan_subscribers_status_idx
  on public.fan_subscribers (status);

create index if not exists fan_subscribers_source_idx
  on public.fan_subscribers (source);

create index if not exists fan_subscribers_tags_gin_idx
  on public.fan_subscribers using gin (tags);

create table if not exists public.email_campaigns (
  id uuid primary key default gen_random_uuid(),
  subject text not null,
  preview_text text,
  body_html text not null default '',
  body_text text not null default '',
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'sending', 'sent', 'failed')),
  audience_filter jsonb not null default '{}'::jsonb,
  sent_count integer not null default 0,
  failed_count integer not null default 0,
  template_key text not null default 'exclusive_fan_update',
  cta_label text,
  cta_url text,
  content_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  sent_at timestamptz,
  created_by text
);

create index if not exists email_campaigns_status_idx
  on public.email_campaigns (status, created_at desc);

create table if not exists public.email_send_logs (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.email_campaigns(id) on delete cascade,
  subscriber_id uuid references public.fan_subscribers(id) on delete set null,
  email text not null,
  status text not null default 'queued' check (status in ('queued', 'sent', 'failed', 'bounced', 'unsubscribed')),
  provider_message_id text,
  error_message text,
  sent_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists email_send_logs_campaign_id_idx
  on public.email_send_logs (campaign_id, created_at desc);

create index if not exists email_send_logs_email_idx
  on public.email_send_logs (lower(email));

alter table public.fan_subscribers enable row level security;
alter table public.email_campaigns enable row level security;
alter table public.email_send_logs enable row level security;

drop policy if exists "Admins can manage fan_subscribers" on public.fan_subscribers;
create policy "Admins can manage fan_subscribers" on public.fan_subscribers
  for all using (public.is_admin());

drop policy if exists "Admins can manage email_campaigns" on public.email_campaigns;
create policy "Admins can manage email_campaigns" on public.email_campaigns
  for all using (public.is_admin());

drop policy if exists "Admins can manage email_send_logs" on public.email_send_logs;
create policy "Admins can manage email_send_logs" on public.email_send_logs
  for all using (public.is_admin());

drop trigger if exists fan_subscribers_updated_at on public.fan_subscribers;
create trigger fan_subscribers_updated_at
  before update on public.fan_subscribers
  for each row
  execute function public.update_updated_at_column();

drop trigger if exists email_campaigns_updated_at on public.email_campaigns;
create trigger email_campaigns_updated_at
  before update on public.email_campaigns
  for each row
  execute function public.update_updated_at_column();
