import { redirect } from 'next/navigation'
import { Film, PanelTopOpen } from 'lucide-react'
import { LivePreviewCard } from '@/components/admin/live-preview-card'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { getAdminSession } from '@/lib/admin-auth'
import { mockGoLiveTracks } from '@/lib/admin-mock-data'

export default async function AdminGoLivePage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="space-y-3">
        <StatusBadge label="Go Live" tone="amber" />
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Hidden tabs and rollout timing</h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
            Use this page to stage pages that are already deployed but still hidden from navigation. Nothing here changes live behavior in Phase 1. It is a premium rollout shell only.
          </p>
        </div>
      </div>

      <LivePreviewCard
        title="The Consultation"
        description="Website-exclusive rollout shell with hidden navigation status, promo slots, and track detail staging."
        status="Hidden"
      >
        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(20,20,30,0.98),rgba(10,10,16,0.98))] p-6">
            <div className="flex aspect-square items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.03]">
              <p className="text-center text-sm uppercase tracking-[0.22em] text-muted-foreground">Hero album image area</p>
            </div>
            <div className="mt-4 flex gap-2">
              <StatusBadge label="Desktop nav hidden" tone="slate" />
              <StatusBadge label="Mobile nav hidden" tone="slate" />
            </div>
          </div>

          <div className="space-y-4">
            <SectionCard eyebrow="Rollout notes" title="Staged and ready" description="This album page is deployed privately and can be surfaced when the rollout window opens." tone="amber" icon={PanelTopOpen}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-muted-foreground">Website-exclusive status: On</div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-muted-foreground">Scheduled go-live: Placeholder only</div>
              </div>
            </SectionCard>
            <SectionCard eyebrow="Promo visuals" title="Video slots" description="Dedicated promo video placement is staged here for launch-week sequencing." tone="sky" icon={Film}>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-dashed border-white/12 bg-white/[0.03] p-6 text-center text-sm text-muted-foreground">Trailer slot</div>
                <div className="rounded-2xl border border-dashed border-white/12 bg-white/[0.03] p-6 text-center text-sm text-muted-foreground">Performance clip</div>
                <div className="rounded-2xl border border-dashed border-white/12 bg-white/[0.03] p-6 text-center text-sm text-muted-foreground">Visual teaser</div>
              </div>
            </SectionCard>
          </div>
        </div>
      </LivePreviewCard>

      <SectionCard eyebrow="Track staging" title="12-track rollout board" description="Track detail cards are ready for wiring without changing release logic in this phase." tone="accent">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {mockGoLiveTracks.map((track) => (
            <div key={track.track} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-sm font-semibold text-foreground">{track.track}</p>
              <p className="mt-2 text-sm text-muted-foreground">Track detail slot, exclusive notes, and CTA surface go here.</p>
              <div className="mt-3">
                <StatusBadge label={track.status} tone={track.status === 'Ready' ? 'emerald' : 'slate'} />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}
