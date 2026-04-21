import { redirect } from 'next/navigation'
import { BellRing, FileCog, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionCard } from '@/components/admin/section-card'
import { SiteControlsConsole } from '@/components/admin/site-controls-console'
import { StatusBadge } from '@/components/admin/status-badge'
import { getAdminSession } from '@/lib/admin-auth'

export default async function SiteControlsPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <StatusBadge label="Site Controls" tone="rose" />
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Live, update, and maintenance control</h2>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
              Manage public-facing operational states, downtime messaging, temporary banners, signup behavior, and internal access rules without breaking the premium feel of the live artist site.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-full bg-accent px-5 text-accent-foreground">Save current state</Button>
          <Button variant="outline" className="rounded-full border-white/10 bg-white/5">Preview notice</Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <SectionCard
          eyebrow="Control Layer"
          title="Operational priorities"
          description="High-impact public controls should stay compact, obvious, and reversible."
          icon={FileCog}
          tone="rose"
        >
          <div className="space-y-3 text-sm leading-6 text-muted-foreground">
            <p>1. Live mode for normal fan traffic and campaign windows.</p>
            <p>2. Update mode for short-lived refreshes with branded notice messaging.</p>
            <p>3. Maintenance mode for deeper platform work, downtime banners, and admin-only access.</p>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Banner System"
          title="Temporary notice control"
          description="Run temporary top-of-site notices for launch alerts, downtime notices, or campaign callouts."
          icon={BellRing}
          tone="amber"
        >
          <div className="space-y-3 rounded-3xl border border-white/8 bg-background/55 p-5 text-sm leading-6 text-muted-foreground">
            <p>Supports release banners, maintenance messaging, fan notices, and short update windows.</p>
            <p>Designed to pair with homepage hero updates and campaign timing.</p>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Access"
          title="Admin protection"
          description="Keep the team inside even when the public site is temporarily unavailable."
          icon={ShieldCheck}
          tone="accent"
        >
          <div className="space-y-3 rounded-3xl border border-white/8 bg-background/55 p-5 text-sm leading-6 text-muted-foreground">
            <p>Admin whitelist access</p>
            <p>Signup visibility control during downtime</p>
            <p>Custom ETA and service message fields</p>
          </div>
        </SectionCard>
      </div>

      <SiteControlsConsole />
    </div>
  )
}
