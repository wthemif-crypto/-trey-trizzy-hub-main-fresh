import { redirect } from 'next/navigation'
import { CalendarClock, Megaphone } from 'lucide-react'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { getAdminSession } from '@/lib/admin-auth'
import { mockBannerStates } from '@/lib/admin-mock-data'

export default async function AdminBannersPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="space-y-3">
        <StatusBadge label="Popups & Banners" tone="rose" />
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Public messaging and temporary notice control</h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
            This premium shell organizes release banners, temporary notices, popup timing, and visibility rules without altering current live logic in Phase 1.
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <SectionCard eyebrow="Current states" title="Banner and popup inventory" description="Mock visibility states show how public messaging will be staged in the rebuilt admin." tone="rose" icon={Megaphone}>
          <div className="space-y-3">
            {mockBannerStates.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                      <Icon className="h-4 w-4 text-accent" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                  </div>
                  <StatusBadge label={item.status} tone={item.status === 'Active' ? 'emerald' : 'slate'} />
                </div>
              )
            })}
          </div>
        </SectionCard>

        <SectionCard eyebrow="Scheduling" title="Visibility windows" description="Start and end timing, CTA rules, and preview handling are staged here for a later backend pass." tone="amber" icon={CalendarClock}>
          <div className="grid gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-muted-foreground">Start date / time placeholder</div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-muted-foreground">End date / time placeholder</div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-muted-foreground">CTA editor placeholder</div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-muted-foreground">Preview pane placeholder</div>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
