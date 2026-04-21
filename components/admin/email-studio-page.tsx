import { redirect } from 'next/navigation'
import { MailPlus, Send, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { EmailBlastsManager } from '@/components/admin/email-blasts-manager'
import { MetricCard } from '@/components/admin/metric-card'
import { QuickActions } from '@/components/admin/quick-actions'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { getAdminSession } from '@/lib/admin-auth'
import { getMarketingIdentity, getMarketingProviderIssues } from '@/lib/email-provider'
import { isMarketingSchemaMissingError } from '@/lib/fan-mailing'
import { createAdminClient } from '@/lib/supabase/admin'

type CampaignRecord = {
  id: string
  subject: string
  preview_text: string | null
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed'
  audience_filter: {
    kind: 'all' | 'tag' | 'source' | 'test'
    value?: string
  } | null
  sent_count: number
  failed_count: number
  template_key: string
  cta_label: string | null
  cta_url: string | null
  content_json: {
    heading?: string
    body?: string
    ctaLabel?: string
    ctaUrl?: string
    physicalAddress?: string
  } | null
  created_at: string
  updated_at: string
  sent_at: string | null
}

type SubscriberRecord = {
  status: string
  source: string
  tags: string[] | null
}

export async function EmailStudioPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  const { physicalAddress } = getMarketingIdentity()
  const hasAdminSupabaseEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.SUPABASE_SERVICE_ROLE_KEY,
  )

  const admin = hasAdminSupabaseEnv ? createAdminClient() : null

  const [campaignsResult, subscribersResult] = admin
    ? await Promise.all([
        admin
          .from('email_campaigns')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(24),
        admin
          .from('fan_subscribers')
          .select('status, source, tags')
          .order('created_at', { ascending: false }),
      ])
    : [
        { data: [], error: null },
        { data: [], error: null },
      ]

  const campaigns = (campaignsResult.data ?? []) as CampaignRecord[]
  const subscribers = (subscribersResult.data ?? []) as SubscriberRecord[]
  const setupIssues = [...getMarketingProviderIssues()]

  if (!hasAdminSupabaseEnv) {
    setupIssues.push('Supabase admin environment variables are missing in local development, so campaign and subscriber records are using empty fallback state.')
  }

  if (isMarketingSchemaMissingError(campaignsResult.error)) {
    setupIssues.push('Supabase email campaign tables are not applied in production yet.')
  }

  if (isMarketingSchemaMissingError(subscribersResult.error)) {
    setupIssues.push('Supabase fan subscriber tables are not applied in production yet.')
  }

  const subscribedFans = subscribers.filter((subscriber) => subscriber.status === 'subscribed')
  const availableSources = Array.from(
    new Set(subscribedFans.map((subscriber) => subscriber.source).filter(Boolean)),
  ).sort()
  const availableTags = Array.from(
    new Set(subscribedFans.flatMap((subscriber) => subscriber.tags ?? [])),
  ).sort()

  const deliveredCount = campaigns.reduce((sum, campaign) => sum + (campaign.sent_count || 0), 0)
  const scheduledCount = campaigns.filter((campaign) => campaign.status === 'scheduled').length
  const sentCount = campaigns.filter((campaign) => campaign.status === 'sent').length

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <StatusBadge label="Email Studio" tone="accent" />
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Premium campaign command layer</h2>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
              Build consent-based fan campaigns, draft with AI, review the preview carefully, send a test, and only then confirm a live blast. The existing email blast and AI assistant behavior remain intact underneath this rebuilt shell.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Subscribed fans"
          value={String(subscribedFans.length)}
          detail="Current sendable audience, excluding unsubscribed, bounced, and complaint contacts."
          icon={Users}
          tone="emerald"
        />
        <MetricCard
          label="Scheduled blasts"
          value={String(scheduledCount)}
          detail="Saved campaigns already staged for a future send window."
          icon={Send}
          tone="amber"
        />
        <MetricCard
          label="Sent campaigns"
          value={String(sentCount)}
          detail="Completed blasts currently recorded in the existing campaign history."
          icon={MailPlus}
          tone="accent"
        />
        <MetricCard
          label="Delivered emails"
          value={String(deliveredCount)}
          detail="Total sent counts pulled from the current email campaign records."
          icon={ShieldCheck}
          tone="sky"
        />
      </div>

      <SectionCard
        eyebrow="Workflow"
        title="Live Email Studio retained inside the rebuild"
        description="The live compose, save, test, send, preview, and AI-assisted apply flow is preserved. This outer layer only upgrades hierarchy and presentation."
        tone="accent"
      >
        <QuickActions
          actions={[
            {
              label: 'Compose blast',
              description: 'Start a new campaign draft inside the current live blast tool.',
              href: '/admin/email-blasts',
              icon: MailPlus,
            },
            {
              label: 'Use AI drafting',
              description: 'Generate subject lines, previews, and body copy, then apply into the working composer.',
              href: '/admin/email',
              icon: Sparkles,
            },
            {
              label: 'Send test',
              description: 'Preview the campaign and send a test before any live blast goes out.',
              href: '/admin/email',
              icon: Send,
            },
            {
              label: 'Review audience',
              description: 'Check the current subscriber pool and segmentation readiness for the next send.',
              href: '/admin/fans',
              icon: Users,
            },
          ]}
        />
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(17,18,28,0.98),rgba(9,10,16,0.98))] p-1 shadow-[0_22px_60px_rgba(0,0,0,0.22)]">
          <div className="rounded-[1.7rem] border border-white/8 bg-[linear-gradient(180deg,rgba(11,12,18,0.98),rgba(13,14,22,0.98))] p-4 sm:p-5">
            <EmailBlastsManager
              initialCampaigns={campaigns}
              subscribedCount={subscribedFans.length}
              availableSources={availableSources}
              availableTags={availableTags}
              defaultPhysicalAddress={physicalAddress}
              setupIssues={Array.from(new Set(setupIssues))}
            />
          </div>
        </div>

        <div className="space-y-6">
          <SectionCard
            eyebrow="AI retained"
            title="Current AI assistant remains central"
            description="The integrated draft assistant still lives inside the working composer so Trey can generate, review, and apply without leaving the Email Studio."
            tone="sky"
            icon={Sparkles}
          >
            <div className="space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-muted-foreground">
                Write a release announcement
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-muted-foreground">
                Rewrite this to feel more personal
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-muted-foreground">
                Improve the CTA and tighten the preview line
              </div>
            </div>
          </SectionCard>

          <SectionCard
            eyebrow="Manual review"
            title="Send guardrails stay unchanged"
            description="The current working flow still requires save, preview, test, and explicit send confirmation."
            tone="rose"
            icon={ShieldCheck}
          >
            <div className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>1. Generate or write the draft inside the live composer.</p>
              <p>2. Apply AI output into the existing blast form without changing the current mapping.</p>
              <p>3. Send a test and inspect the rendered email before confirming the blast.</p>
              <p>4. Keep unsubscribe treatment and marketing footer in place on every send.</p>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}
