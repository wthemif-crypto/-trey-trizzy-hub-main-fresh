import Link from 'next/link'
import { redirect } from 'next/navigation'
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  Disc3,
  FileCog,
  FileText,
  Gauge,
  Globe,
  ImageIcon,
  MailPlus,
  Megaphone,
  Music2,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Users,
  Video,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  AdminLinkList,
  AdminMetricCard,
  AdminModuleCard,
  AdminPageIntro,
  AdminStatusPill,
} from '@/components/admin/admin-primitives'
import { getAdminSession } from '@/lib/admin-auth'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { PROMO_CONFIG, PROMO_ENABLED } from '@/lib/promo-config'
import { releases as staticReleases, siteSettings as staticSiteSettings } from '@/lib/data'

type ReleaseRecord = {
  id: string
  title: string
  release_date: string
  updated_at: string
  is_featured: boolean | null
}

type PostRecord = {
  id: string
  title: string
  updated_at: string
  is_published: boolean | null
}

type VideoRecord = {
  id: string
  title: string
  updated_at: string
}

type MediaRecord = {
  id: string
}

type SubscriberRecord = {
  id: string
  created_at: string
  status: string
  source: string
}

type CampaignRecord = {
  id: string
  subject: string
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed'
  updated_at: string
  sent_count: number
}

type EngagementScoreRecord = {
  release_key: string
  engagement_score: number
  press_play_clicks: number
  choose_platform_clicks: number
  platform_pill_clicks: number
  last_refreshed_at: string
}

type EngagementEventRecord = {
  section: 'home' | 'listen' | 'watch'
  occurred_at: string
}

type SiteSettingRecord = {
  key: string
  value: Record<string, unknown>
}

function formatShortDate(value: string) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Recently'
  }

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  })
}

function formatRelativeBucket(dateString: string) {
  const date = new Date(dateString)
  const diffMs = Date.now() - date.getTime()
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffHours / 24)

  if (Number.isNaN(date.getTime())) return 'Updated recently'
  if (diffHours < 1) return 'Updated just now'
  if (diffHours < 24) return `Updated ${diffHours}h ago`
  if (diffDays < 7) return `Updated ${diffDays}d ago`
  return `Updated ${formatShortDate(dateString)}`
}

export default async function AdminDashboard() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  const hasSupabaseEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  )

  const publicClient = hasSupabaseEnv ? await createClient() : null
  let privilegedClient: ReturnType<typeof createAdminClient> | null = null

  if (hasSupabaseEnv) {
    try {
      privilegedClient = createAdminClient()
    } catch {
      privilegedClient = null
    }
  }

  const db = privilegedClient ?? publicClient

  const [
    releasesResult,
    postsResult,
    videosResult,
    mediaResult,
    subscribersResult,
    campaignsResult,
    engagementScoresResult,
    engagementEventsResult,
    settingsResult,
  ] = db
    ? await Promise.all([
        db.from('releases').select('id, title, release_date, updated_at, is_featured').order('release_date', { ascending: false }).limit(6),
        db.from('posts').select('id, title, updated_at, is_published').order('updated_at', { ascending: false }).limit(6),
        db.from('videos').select('id, title, updated_at').order('updated_at', { ascending: false }).limit(6),
        db.from('media').select('id', { count: 'exact' }),
        db.from('fan_subscribers').select('id, created_at, status, source').order('created_at', { ascending: false }).limit(500),
        db.from('email_campaigns').select('id, subject, status, updated_at, sent_count').order('updated_at', { ascending: false }).limit(24),
        db
          .from('release_engagement_scores')
          .select('release_key, engagement_score, press_play_clicks, choose_platform_clicks, platform_pill_clicks, last_refreshed_at')
          .order('engagement_score', { ascending: false })
          .limit(5),
        db.from('release_engagement_events').select('section, occurred_at').order('occurred_at', { ascending: false }).limit(250),
        db.from('site_settings').select('key, value'),
      ])
    : [
        { data: null },
        { data: null },
        { data: null },
        { count: 0 },
        { data: null },
        { data: null },
        { data: null },
        { data: null },
        { data: null },
      ]

  const releases = ((releasesResult.data as ReleaseRecord[] | null) ?? []).filter(Boolean)
  const posts = ((postsResult.data as PostRecord[] | null) ?? []).filter(Boolean)
  const videos = ((videosResult.data as VideoRecord[] | null) ?? []).filter(Boolean)
  const mediaCount = mediaResult.count ?? 0
  const subscribers = ((subscribersResult.data as SubscriberRecord[] | null) ?? []).filter(Boolean)
  const campaigns = ((campaignsResult.data as CampaignRecord[] | null) ?? []).filter(Boolean)
  const engagementScores = ((engagementScoresResult.data as EngagementScoreRecord[] | null) ?? []).filter(Boolean)
  const engagementEvents = ((engagementEventsResult.data as EngagementEventRecord[] | null) ?? []).filter(Boolean)
  const settings = ((settingsResult.data as SiteSettingRecord[] | null) ?? []).filter(Boolean)

  const now = Date.now()
  const sevenDaysAgo = now - 1000 * 60 * 60 * 24 * 7

  const subscribedFans = subscribers.filter((subscriber) => subscriber.status === 'subscribed')
  const newSignups = subscribedFans.filter((subscriber) => {
    const timestamp = new Date(subscriber.created_at).getTime()
    return Number.isFinite(timestamp) && timestamp >= sevenDaysAgo
  }).length

  const scheduledCampaigns = campaigns.filter((campaign) => campaign.status === 'scheduled').length
  const sentCampaigns = campaigns.filter((campaign) => campaign.status === 'sent').length
  const totalDelivered = campaigns.reduce((sum, campaign) => sum + (campaign.sent_count || 0), 0)

  const latestRelease = releases[0]
    ? releases[0]
    : staticReleases[0]
      ? {
          id: staticReleases[0].id,
          title: staticReleases[0].title,
          release_date: staticReleases[0].releaseDate.toISOString(),
          updated_at: staticReleases[0].updatedAt.toISOString(),
          is_featured: staticReleases[0].isFeatured,
        }
      : null

  const latestReleaseScore = latestRelease
    ? engagementScores.find((record) => record.release_key === latestRelease.id)
    : undefined

  const topSections = ['listen', 'watch', 'home']
    .map((section) => ({
      label: section === 'listen' ? '/listen' : section === 'watch' ? '/watch' : '/',
      clicks: engagementEvents.filter((event) => event.section === section).length,
    }))
    .sort((a, b) => b.clicks - a.clicks)

  const signupSources = Object.entries(
    subscribedFans.reduce<Record<string, number>>((acc, subscriber) => {
      const key = subscriber.source?.trim() || 'website'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {}),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)

  const settingKeys = settings.map((entry) => entry.key)
  const statusMode = staticSiteSettings.maintenanceMode ? 'Maintenance' : 'Live'
  const promoState = PROMO_ENABLED && PROMO_CONFIG.showBanner ? 'Promo banner active' : 'No promo banner'

  const recentActivity = [
    ...campaigns.slice(0, 4).map((campaign) => ({
      title: campaign.subject,
      detail: `Campaign ${campaign.status}`,
      timestamp: campaign.updated_at,
      href: '/admin/email-blasts',
    })),
    ...posts.slice(0, 3).map((post) => ({
      title: post.title,
      detail: post.is_published ? 'Content published' : 'Draft updated',
      timestamp: post.updated_at,
      href: '/admin/posts',
    })),
    ...releases.slice(0, 3).map((release) => ({
      title: release.title,
      detail: release.is_featured ? 'Featured release' : 'Release updated',
      timestamp: release.updated_at,
      href: '/admin/releases',
    })),
  ]
    .sort((a, b) => +new Date(b.timestamp) - +new Date(a.timestamp))
    .slice(0, 6)

  const quickActions = [
    {
      label: 'Send blast',
      description: 'Open Email Studio and launch a campaign with AI help.',
      href: '/admin/email-blasts',
      icon: MailPlus,
      tone: 'accent' as const,
    },
    {
      label: 'Edit homepage',
      description: 'Update hero content, shelves, and featured release framing.',
      href: '/admin/settings',
      icon: Sparkles,
      tone: 'sky' as const,
    },
    {
      label: 'Upload media',
      description: 'Drop new covers, videos, logos, and promo assets into the library.',
      href: '/admin/media',
      icon: UploadCloud,
      tone: 'amber' as const,
    },
    {
      label: 'Toggle site mode',
      description: 'Manage maintenance, update windows, and public-facing notices.',
      href: '/admin/site-controls',
      icon: FileCog,
      tone: 'rose' as const,
    },
  ]

  return (
    <div className="space-y-8 pb-8">
      <AdminPageIntro
        eyebrow="Premium Admin Dashboard"
        title="Artist Command Dashboard"
        description="A single elegant operating layer for releases, audience growth, email campaigns, content publishing, site controls, analytics, and security. Built to keep the Trey Trizzy platform sharp, live, and ready for the next move."
        actions={
          <>
            <Link href="/admin/email-blasts">
              <Button className="rounded-full bg-accent px-5 text-accent-foreground shadow-[0_10px_28px_hsl(var(--accent)/0.22)]">
                Launch Email Studio
              </Button>
            </Link>
            <Link href="/admin/site-controls">
              <Button variant="outline" className="rounded-full border-white/10 bg-white/5">
                Site Controls
              </Button>
            </Link>
          </>
        }
      />

      <div className="[&>*]:min-w-0 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AdminMetricCard
          label="Visitors Today"
          value="—"
          detail="Visitor readbacks are not exposed in this repo yet. Connect Vercel Analytics read access to populate this card."
          icon={Globe}
          tone="sky"
        />
        <AdminMetricCard
          label="Unique Visitors"
          value="—"
          detail="Ready for a connected analytics feed. Current admin system already tracks fan signups and release engagement."
          icon={BarChart3}
          tone="sky"
        />
        <AdminMetricCard
          label="New Signups"
          value={String(newSignups)}
          detail="New subscribed fan emails captured in the last 7 days."
          icon={Users}
          tone="accent"
        />
        <AdminMetricCard
          label="Subscriber Total"
          value={String(subscribedFans.length)}
          detail="Active email audience available for updates, launches, and supporter messaging."
          icon={MailPlus}
          tone="emerald"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AdminModuleCard
          eyebrow="Overview"
          title="Site Status & Quick Control"
          description="Keep the public experience polished with immediate visibility into live state, campaign energy, homepage programming, and operational pressure points."
          icon={Gauge}
          tone="accent"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/8 bg-background/60 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-foreground">Current site mode</p>
                <AdminStatusPill label={statusMode} tone={statusMode === 'Live' ? 'emerald' : 'rose'} />
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {promoState}. Homepage hero and featured release can be adjusted from Settings and Site Controls.
              </p>
            </div>
            <div className="rounded-3xl border border-white/8 bg-background/60 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-foreground">Current release pulse</p>
                <AdminStatusPill label={latestReleaseScore ? `${latestReleaseScore.engagement_score} score` : 'Monitoring'} tone="amber" />
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {latestRelease
                  ? `${latestRelease.title} is the latest release in rotation.`
                  : 'No featured release has been surfaced in the dashboard yet.'}
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon

              return (
                <Link
                  key={action.label}
                  href={action.href}
                  className="group rounded-3xl border border-white/8 bg-background/55 p-5 transition-all hover:border-accent/20 hover:bg-background/70"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/8 bg-accent/10 text-accent">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-base font-semibold text-foreground">{action.label}</p>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{action.description}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 text-muted-foreground transition-colors group-hover:text-accent" />
                  </div>
                </Link>
              )
            })}
          </div>
        </AdminModuleCard>

        <AdminModuleCard
          eyebrow="Activity"
          title="Recent Admin Activity"
          description="Recent campaign edits, publishing changes, and release updates across the command stack."
          icon={Activity}
          tone="emerald"
        >
          <div className="space-y-3">
            {recentActivity.length > 0 ? (
              recentActivity.map((item) => (
                <Link
                  key={`${item.title}-${item.timestamp}`}
                  href={item.href}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-white/8 bg-background/55 px-4 py-3 transition-colors hover:border-accent/18 hover:bg-background/70"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{item.detail}</p>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatRelativeBucket(item.timestamp)}
                  </span>
                </Link>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/10 bg-background/45 px-4 py-8 text-sm text-muted-foreground">
                Admin activity will appear here as publishing and campaign actions accumulate.
              </div>
            )}
          </div>
        </AdminModuleCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <AdminModuleCard
          eyebrow="Growth"
          title="Audience & Email Studio"
          description="Track subscriber momentum, segment health, campaign readiness, and the AI-assisted email workflow."
          icon={MailPlus}
          tone="accent"
          href="/admin/email-blasts"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Scheduled blasts</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-foreground">{scheduledCampaigns}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Sent campaigns</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-foreground">{sentCampaigns}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Delivered emails</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-foreground">{totalDelivered}</p>
            </div>
          </div>

          <AdminLinkList
            items={[
              {
                label: 'AI drafting',
                value: 'Integrated into Email Studio with review-before-send behavior.',
                href: '/admin/email-blasts',
              },
              {
                label: 'Template system',
                value: 'Release, visual, supporter, reminder, and welcome-ready structures.',
                href: '/admin/email-blasts',
              },
              {
                label: 'Audience segments',
                value: signupSources.length > 0 ? signupSources.map(([source, count]) => `${source} (${count})`).join(', ') : 'No signup source data recorded yet.',
                href: '/admin/fans',
              },
            ]}
          />
        </AdminModuleCard>

        <AdminModuleCard
          eyebrow="Performance"
          title="Latest Release Performance"
          description="Use engagement activity to spot where the newest release is pulling attention and where to push next."
          icon={Disc3}
          tone="amber"
          href="/admin/releases"
        >
          <div className="rounded-3xl border border-white/8 bg-background/60 p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Latest release</p>
                <p className="text-2xl font-semibold tracking-[-0.04em] text-foreground">
                  {latestRelease?.title ?? 'No release loaded'}
                </p>
                <p className="text-sm text-muted-foreground">
                  Release date {latestRelease ? formatShortDate(latestRelease.release_date) : 'to be confirmed'}
                </p>
              </div>
              <AdminStatusPill
                label={latestReleaseScore ? `${latestReleaseScore.engagement_score} engagement` : 'No score yet'}
                tone="amber"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Press play clicks</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{latestReleaseScore?.press_play_clicks ?? 0}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Platform picks</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{latestReleaseScore?.choose_platform_clicks ?? 0}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Link taps</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{latestReleaseScore?.platform_pill_clicks ?? 0}</p>
            </div>
          </div>
        </AdminModuleCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <AdminModuleCard
          eyebrow="Analytics"
          title="Top Pages & Traffic Signals"
          description="Current repo telemetry captures page-level listening intent and signup source movement."
          icon={BarChart3}
          tone="sky"
          href="/admin/analytics"
        >
          <AdminLinkList
            items={topSections.map((section) => ({
              label: section.label,
              value: `${section.clicks} tracked click${section.clicks === 1 ? '' : 's'}`,
            }))}
          />
        </AdminModuleCard>

        <AdminModuleCard
          eyebrow="Programming"
          title="Homepage, Content & SEO"
          description="Control featured storytelling, release placement, social surfaces, metadata, and search posture."
          icon={SearchCheck}
          tone="accent"
        >
          <AdminLinkList
            items={[
              {
                label: 'Settings keys loaded',
                value: settingKeys.length > 0 ? settingKeys.join(', ') : 'Using default static site settings',
                href: '/admin/settings',
              },
              {
                label: 'Featured release',
                value: latestRelease?.title ?? staticSiteSettings.featuredReleaseId ?? 'Not configured',
                href: '/admin/releases',
              },
              {
                label: 'Search layer',
                value: 'Metadata, canonical structure, and content discoverability controls',
                href: '/admin/seo-search',
              },
            ]}
          />
        </AdminModuleCard>

        <AdminModuleCard
          eyebrow="Operations"
          title="Control Stack"
          description="The full admin system is organized around artist-world operations rather than generic software modules."
          icon={ShieldCheck}
          tone="rose"
        >
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {[
              { label: 'Audience', href: '/admin/fans', icon: Users },
              { label: 'Email Studio', href: '/admin/email-blasts', icon: MailPlus },
              { label: 'Site Content', href: '/admin/posts', icon: FileText },
              { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
              { label: 'Video & Visuals', href: '/admin/videos', icon: Video },
              { label: 'Announcements', href: '/admin/announcements', icon: Bell },
              { label: 'Site Controls', href: '/admin/site-controls', icon: FileCog },
              { label: 'Admin Users', href: '/admin/admin-users', icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-background/55 px-4 py-3 transition-colors hover:border-accent/18 hover:bg-background/70"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/8 bg-white/5 text-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    {item.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              )
            })}
          </div>
        </AdminModuleCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr_1fr]">
        <AdminModuleCard
          eyebrow="Library"
          title="Media & Release Inventory"
          description="A quick scan of the content inventory powering the artist site."
          icon={ImageIcon}
          tone="emerald"
        >
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2">
            <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Releases</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{releases.length || staticReleases.length}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Videos</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{videos.length}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Posts</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{posts.length}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Media assets</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{mediaCount}</p>
            </div>
          </div>
        </AdminModuleCard>

        <AdminModuleCard
          eyebrow="Announcements"
          title="Public Messaging Layer"
          description="Temporary site banners, downtime notices, feature callouts, and update-mode communication."
          icon={Megaphone}
          tone="rose"
          href="/admin/announcements"
        >
          <div className="rounded-3xl border border-white/8 bg-background/60 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Current promo banner</p>
            <p className="mt-2 text-lg font-semibold text-foreground">
              {PROMO_ENABLED && PROMO_CONFIG.showBanner ? PROMO_CONFIG.bannerText : 'No active site banner'}
            </p>
          </div>
        </AdminModuleCard>

        <AdminModuleCard
          eyebrow="Security"
          title="Admin Access & Change Tracking"
          description="Role-aware access, high-value controls, and revision-conscious publishing workflows."
          icon={ShieldCheck}
          tone="accent"
          href="/admin/admin-users"
        >
          <AdminLinkList
            items={[
              {
                label: 'Protected areas',
                value: 'Dashboard, Email Studio, Site Controls, Settings, Admin Users',
              },
              {
                label: 'Revision-sensitive zones',
                value: 'Homepage settings, announcements, release programming, email campaigns',
              },
              {
                label: 'Publishing model',
                value: 'Draft, live, and scheduled-ready patterns across key modules',
              },
            ]}
          />
        </AdminModuleCard>
      </div>
    </div>
  )
}
