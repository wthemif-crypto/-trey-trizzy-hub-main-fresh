<<<<<<< ours
<<<<<<< ours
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
  site_title?: string | null
  artist_name?: string | null
  featured_release_id?: string | null
  maintenance_mode?: boolean | null
  newsletter_enabled?: boolean | null
  hero_headline?: string | null
  hero_subheadline?: string | null
  footer_text?: string | null
  [key: string]: unknown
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
=======
=======
>>>>>>> theirs
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Disc3, Video, FileText, Music, TrendingUp, Users, Clock, Zap } from 'lucide-react'

import { FanMailPanel } from '@/components/admin/fan-mail-panel'
import { FanPostsManager } from '@/components/admin/fan-posts-manager'
import { MessagesPanel } from '@/components/admin/messages-panel'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getAdminSession } from '@/lib/admin-auth'
import { createClient } from '@/lib/supabase/server'

const quickActions = [
  { label: 'Add Release', href: '/admin/releases', icon: Disc3 },
  { label: 'Upload Video', href: '/admin/videos', icon: Video },
  { label: 'Write Post', href: '/admin/posts', icon: FileText },
  { label: 'Site Settings', href: '/admin/settings', icon: Zap },
]
>>>>>>> theirs

interface DashboardContent {
  id: string
  title: string
  type?: string
  thumbnail_url: string | null
  created_at: string
  metadata?: Record<string, unknown> | null
}


function getTrackCount(release: DashboardContent): number {
  const metadata = release.metadata ?? {}
  const tracks = metadata.tracks
  const trackCount = metadata.track_count

  if (Array.isArray(tracks)) return tracks.length
  if (typeof trackCount === 'number') return trackCount

  return 0
}

interface DashboardContent {
  id: string
  title: string
  type?: string
  thumbnail_url: string | null
  created_at: string
  metadata?: Record<string, unknown> | null
}


function getTrackCount(release: DashboardContent): number {
  const metadata = release.metadata ?? {}
  const tracks = metadata.tracks
  const trackCount = metadata.track_count

  if (Array.isArray(tracks)) return tracks.length
  if (typeof trackCount === 'number') return trackCount

  return 0
}

export default async function AdminDashboard() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

<<<<<<< ours
<<<<<<< ours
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
        db.from('site_settings').select('*').single(),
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
  const settings = (settingsResult.data as SiteSettingRecord | null) ?? null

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

  const settingKeys = settings ? Object.keys(settings).filter((key) => settings[key] !== null && settings[key] !== undefined) : []
  const maintenanceEnabled = settings?.maintenance_mode ?? staticSiteSettings.maintenanceMode
  const statusMode = maintenanceEnabled ? 'Maintenance' : 'Live'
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
    <div className="space-y-6 pb-4 px-4 md:space-y-8 md:pb-8 md:px-0">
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
=======
=======
>>>>>>> theirs
  const supabase = await createClient()

  const [releasesResult, postsResult, videosResult] = await Promise.all([
    supabase
      .from('content')
      .select('id, title, type, thumbnail_url, created_at, metadata')
      .eq('type', 'music')
      .order('created_at', { ascending: false }),
    supabase
      .from('content')
      .select('id, title, type, thumbnail_url, created_at, metadata')
      .eq('type', 'article')
      .order('created_at', { ascending: false }),
    supabase
      .from('content')
      .select('id, title, type, thumbnail_url, created_at')
      .eq('type', 'video')
      .order('created_at', { ascending: false }),
  ])

  const releases: DashboardContent[] = releasesResult.error ? [] : (releasesResult.data ?? [])
  const posts: DashboardContent[] = postsResult.error ? [] : (postsResult.data ?? [])
  const videos: DashboardContent[] = videosResult.error ? [] : (videosResult.data ?? [])

  const tracks = releases.reduce((total, release) => total + getTrackCount(release), 0)
  const recentReleases = releases.slice(0, 3)
  const recentPosts = posts.slice(0, 3)

  const stats = [
    {
      title: 'Releases',
      value: releases.length.toString(),
      description: 'Total releases',
      icon: Disc3,
      href: '/admin/releases',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Tracks',
      value: tracks.toString(),
      description: 'Total tracks',
      icon: Music,
      href: '/admin/releases',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Videos',
      value: videos.length.toString(),
      description: 'Total videos',
      icon: Video,
      href: '/admin/videos',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Posts',
      value: posts.length.toString(),
      description: 'Blog posts',
      icon: FileText,
      href: '/admin/posts',
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
    },
  ]

  return (
    <div className="space-y-8 pb-20 md:pb-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Welcome back, {session.username}</h2>
        <p className="text-muted-foreground">Here is an overview of your artist hub.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link key={stat.title} href={stat.href}>
              <Card className="transition-all hover:border-border hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
>>>>>>> theirs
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

<<<<<<< ours
      <div className="grid gap-4 md:gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AdminModuleCard
          eyebrow="Overview"
          title="Site Status & Quick Control"
          description="Keep the public experience polished with immediate visibility into live state, campaign energy, homepage programming, and operational pressure points."
          icon={Gauge}
          tone="accent"
        >
          <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
            <div className="rounded-3xl border border-white/8 bg-background/60 p-4 md:p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-foreground">Current site mode</p>
                <AdminStatusPill label={statusMode} tone={statusMode === 'Live' ? 'emerald' : 'rose'} />
              </div>
              <p className="mt-2 text-sm leading-5 text-muted-foreground md:mt-3 md:leading-6">
                {promoState}. Homepage hero and featured release can be adjusted from Settings and Site Controls.
              </p>
            </div>
            <div className="rounded-3xl border border-white/8 bg-background/60 p-4 md:p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-foreground">Current release pulse</p>
                <AdminStatusPill label={latestReleaseScore ? `${latestReleaseScore.engagement_score} score` : 'Monitoring'} tone="amber" />
              </div>
              <p className="mt-2 text-sm leading-5 text-muted-foreground md:mt-3 md:leading-6">
                {latestRelease
                  ? `${latestRelease.title} is the latest release in rotation.`
                  : 'No featured release has been surfaced in the dashboard yet.'}
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon

              return (
                <Link
                  key={action.label}
                  href={action.href}
                  className="group rounded-3xl border border-white/8 bg-background/55 p-4 transition-all hover:border-accent/20 hover:bg-background/70 md:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/8 bg-accent/10 text-accent md:h-11 md:w-11">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground md:text-base">{action.label}</p>
                        <p className="mt-1.5 text-sm leading-5 text-muted-foreground md:mt-2 md:leading-6">{action.description}</p>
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

      <div className="grid gap-4 md:gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <AdminModuleCard
          eyebrow="Growth"
          title="Audience & Email Studio"
          description="Track subscriber momentum, segment health, campaign readiness, and the AI-assisted email workflow."
          icon={MailPlus}
          tone="accent"
          href="/admin/email-blasts"
        >
          <div className="grid gap-3 sm:grid-cols-3 md:gap-4">
            <div className="min-w-0 rounded-2xl border border-white/8 bg-background/55 p-3.5 md:p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Scheduled blasts</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-foreground">{scheduledCampaigns}</p>
            </div>
            <div className="min-w-0 rounded-2xl border border-white/8 bg-background/55 p-3.5 md:p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Sent campaigns</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-foreground">{sentCampaigns}</p>
            </div>
            <div className="min-w-0 rounded-2xl border border-white/8 bg-background/55 p-3.5 md:p-4">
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
          <div className="rounded-3xl border border-white/8 bg-background/60 p-4 md:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0 space-y-2">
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
=======
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Disc3 className="h-5 w-5" />
              Recent Releases
            </CardTitle>
            <CardDescription>Your latest music releases</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReleases.map((release) => (
                <div key={release.id} className="flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-secondary">
                    {release.thumbnail_url ? (
                      <Image
                        src={release.thumbnail_url}
                        alt={release.title}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Music className="h-5 w-5 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{release.title}</p>
                    <p className="text-sm text-muted-foreground capitalize">{release.type ?? 'music'}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {new Date(release.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
              {recentReleases.length === 0 && (
                <p className="py-4 text-center text-sm text-muted-foreground">No releases yet</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Recent Posts
            </CardTitle>
            <CardDescription>Your latest blog posts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPosts.map((post) => (
                <div key={post.id} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{post.title}</p>
                    <p className="text-sm capitalize text-muted-foreground">
                      {typeof post.metadata?.category === 'string' ? post.metadata.category : 'uncategorized'}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {new Date(post.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
              {recentPosts.length === 0 && (
                <p className="py-4 text-center text-sm text-muted-foreground">No posts yet</p>
              )}
>>>>>>> theirs
            </div>
          </div>

<<<<<<< ours
          <div className="grid gap-3 sm:grid-cols-3 md:gap-4">
            <div className="rounded-2xl border border-white/8 bg-background/55 p-3.5 md:p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Press play clicks</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{latestReleaseScore?.press_play_clicks ?? 0}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-3.5 md:p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Platform picks</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{latestReleaseScore?.choose_platform_clicks ?? 0}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-3.5 md:p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Link taps</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{latestReleaseScore?.platform_pill_clicks ?? 0}</p>
            </div>
          </div>
        </AdminModuleCard>
      </div>

<<<<<<< ours
      <div className="grid gap-4 md:gap-6 xl:grid-cols-3">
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
                value: latestRelease?.title ?? settings?.featured_release_id ?? staticSiteSettings.featuredReleaseId ?? 'Not configured',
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
                  className="flex items-start justify-between gap-3 rounded-2xl border border-white/8 bg-background/55 px-4 py-3 transition-colors hover:border-accent/18 hover:bg-background/70"
                >
                  <span className="flex min-w-0 items-center gap-3 text-sm font-medium text-foreground">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/5 text-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 leading-5">{item.label}</span>
                  </span>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              )
            })}
          </div>
        </AdminModuleCard>
      </div>

      <div className="grid gap-4 md:gap-6 xl:grid-cols-[1fr_1fr_1fr]">
        <AdminModuleCard
          eyebrow="Library"
          title="Media & Release Inventory"
          description="A quick scan of the content inventory powering the artist site."
          icon={ImageIcon}
          tone="emerald"
        >
          <div className="grid gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-2">
            <div className="rounded-2xl border border-white/8 bg-background/55 p-3.5 md:p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Releases</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{releases.length || staticReleases.length}</p>
=======
=======
>>>>>>> theirs
      <div>
        <h3 className="mb-4 text-lg font-semibold">Inbox</h3>
        <div className="grid gap-6 lg:grid-cols-2">
          <MessagesPanel />
          <FanMailPanel />
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-lg font-semibold">Fan Engagement</h3>
        <FanPostsManager />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-dashed">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
            <div>
              <CardTitle className="text-base">Connect Analytics</CardTitle>
              <CardDescription>Track your performance</CardDescription>
            </div>
          </CardHeader>
        </Card>

        <Card className="border-dashed">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <Users className="h-6 w-6 text-accent" />
>>>>>>> theirs
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-3.5 md:p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Videos</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{videos.length}</p>
            </div>
<<<<<<< ours
            <div className="rounded-2xl border border-white/8 bg-background/55 p-3.5 md:p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Posts</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{posts.length}</p>
=======
          </CardHeader>
        </Card>

        <Card className="border-dashed">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <Clock className="h-6 w-6 text-accent" />
>>>>>>> theirs
            </div>
            <div className="rounded-2xl border border-white/8 bg-background/55 p-3.5 md:p-4">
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
          <div className="rounded-3xl border border-white/8 bg-background/60 p-4 md:p-5">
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
