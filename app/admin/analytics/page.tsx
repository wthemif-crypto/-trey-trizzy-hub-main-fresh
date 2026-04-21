import { redirect } from 'next/navigation'
import { ArrowUpRight, BarChart3, MailCheck, MousePointer2, TrendingUp, Users } from 'lucide-react'
import Link from 'next/link'
import { MetricCard } from '@/components/admin/metric-card'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { getAdminSession } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'

type SubscriberRecord = {
  status: string
  source: string
  created_at: string
}

type CampaignRecord = {
  status: string
  sent_count: number
}

type EngagementEventRecord = {
  section: 'home' | 'listen' | 'watch'
}

export default async function AnalyticsPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  const publicClient = await createClient()
  let privilegedClient: ReturnType<typeof createAdminClient> | null = null

  try {
    privilegedClient = createAdminClient()
  } catch {
    privilegedClient = null
  }

  const db = privilegedClient ?? publicClient

  const [subscribersResult, campaignsResult, engagementEventsResult] = await Promise.all([
    db.from('fan_subscribers').select('status, source, created_at').order('created_at', { ascending: false }).limit(500),
    db.from('email_campaigns').select('status, sent_count').order('updated_at', { ascending: false }).limit(50),
    db.from('release_engagement_events').select('section').order('occurred_at', { ascending: false }).limit(250),
  ])

  const subscribers = ((subscribersResult.data as SubscriberRecord[] | null) ?? []).filter(Boolean)
  const campaigns = ((campaignsResult.data as CampaignRecord[] | null) ?? []).filter(Boolean)
  const engagementEvents = ((engagementEventsResult.data as EngagementEventRecord[] | null) ?? []).filter(Boolean)

  const subscribedFans = subscribers.filter((subscriber) => subscriber.status === 'subscribed')
  const now = Date.now()
  const sevenDaysAgo = now - 1000 * 60 * 60 * 24 * 7

  const conversions = subscribedFans.filter((subscriber) => {
    const timestamp = new Date(subscriber.created_at).getTime()
    return Number.isFinite(timestamp) && timestamp >= sevenDaysAgo
  }).length

  const topPages = ['listen', 'watch', 'home']
    .map((section) => ({
      label: section === 'listen' ? '/listen' : section === 'watch' ? '/watch' : '/',
      clicks: engagementEvents.filter((event) => event.section === section).length,
    }))
    .sort((a, b) => b.clicks - a.clicks)

  const trafficSources = Object.entries(
    subscribedFans.reduce<Record<string, number>>((acc, subscriber) => {
      const key = subscriber.source?.trim() || 'website'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {}),
  ).sort((a, b) => b[1] - a[1])

  const deliveredEmails = campaigns.reduce((sum, campaign) => sum + (campaign.sent_count || 0), 0)

  return (
    <div className="space-y-8 pb-8">
      <div className="space-y-3">
        <StatusBadge label="Analytics" tone="sky" />
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Traffic, conversion, and campaign intelligence</h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
            A premium operator view for site activity, audience conversions, top content surfaces, and email performance. Where the repo already captures data, it is shown live. Where analytics read access is still missing, the UI makes that gap explicit without fabricating numbers.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Visitors Today"
          value="—"
          detail="Requires a readback layer for Vercel Analytics or another analytics source."
          icon={Users}
          tone="sky"
        />
        <MetricCard
          label="Unique Visitors"
          value="—"
          detail="Ready for a future analytics integration without changing the dashboard shell."
          icon={BarChart3}
          tone="sky"
        />
        <MetricCard
          label="Conversions"
          value={String(conversions)}
          detail="New subscribed fans captured during the last 7 days."
          icon={TrendingUp}
          tone="emerald"
        />
        <MetricCard
          label="Tracked Clicks"
          value={String(engagementEvents.length)}
          detail="Recent release engagement events captured from home, listen, and watch flows."
          icon={MousePointer2}
          tone="accent"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard
          eyebrow="Top Pages"
          title="Current high-interest surfaces"
          description="Until full page analytics read access is connected, this panel uses tracked release engagement surfaces."
          icon={BarChart3}
          tone="accent"
        >
          <div className="space-y-3">
            {topPages.map((page) => (
              <div key={page.label} className="flex items-center justify-between rounded-2xl border border-white/8 bg-background/55 px-4 py-3">
                <span className="text-sm font-medium text-foreground">{page.label}</span>
                <span className="text-sm text-muted-foreground">{page.clicks} tracked clicks</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Sources"
          title="Traffic source proxies"
          description="Current repo captures signup sources reliably. Expand this panel later with full referrer analytics."
          icon={TrendingUp}
          tone="amber"
        >
          <div className="space-y-3">
            {trafficSources.length > 0 ? (
              trafficSources.map(([source, count]) => (
                <div key={source} className="flex items-center justify-between rounded-2xl border border-white/8 bg-background/55 px-4 py-3">
                  <span className="text-sm font-medium text-foreground">{source}</span>
                  <span className="text-sm text-muted-foreground">{count} subscribers</span>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/10 bg-background/45 px-4 py-8 text-sm text-muted-foreground">
                No subscriber source mix has been recorded yet.
              </div>
            )}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr_1fr]">
        <SectionCard
          eyebrow="Campaign Analytics"
          title="Email performance"
          description="Keep the blast system tied directly to subscriber and delivery outcomes."
          icon={MailCheck}
          tone="emerald"
        >
          <div className="space-y-3 rounded-3xl border border-white/8 bg-background/55 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Delivered emails</p>
            <p className="text-3xl font-semibold tracking-[-0.04em] text-foreground">{deliveredEmails}</p>
            <p className="text-sm leading-6 text-muted-foreground">Derived from campaign send counts already stored in the admin system.</p>
          </div>
          <Link href="/admin/email-blasts" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80">
            Open Email Studio
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </SectionCard>

        <SectionCard
          eyebrow="Connection Status"
          title="Analytics readiness"
          description="The shell is ready for a richer analytics adapter as soon as you want live visitor dashboards inside admin."
          icon={TrendingUp}
          tone="rose"
        >
          <div className="flex flex-wrap gap-2">
            <StatusBadge label="Signup analytics live" tone="emerald" />
            <StatusBadge label="Release engagement live" tone="amber" />
            <StatusBadge label="Visitor readback pending" tone="rose" />
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Action"
          title="Next best upgrade"
          description="Add a dedicated analytics read layer for visitors, unique users, top pages, and conversion funnels."
          icon={BarChart3}
          tone="accent"
        >
          <div className="rounded-3xl border border-white/8 bg-background/55 p-5 text-sm leading-6 text-muted-foreground">
            The dashboard already supports layout, hierarchy, and visual reporting for those metrics. It just needs a read-capable analytics adapter.
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
