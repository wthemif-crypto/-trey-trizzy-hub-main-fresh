import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Flag, Shield, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProfileCard } from '@/components/admin/profile-card'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { getAdminSession } from '@/lib/admin-auth'
import { mockCommunityProfiles } from '@/lib/admin-mock-data'

export default async function AdminCommunityPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="space-y-3">
        <StatusBadge label="Community" tone="accent" />
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Community moderation and supporter presence</h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
            This section gives Trey a cleaner artist-facing view of community energy, moderation pressure, and featured members without exposing internal tooling publicly.
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard eyebrow="Featured members" title="Profiles worth spotlighting" description="Mock community cards are staged here for future backend wiring." tone="accent">
          <div className="grid gap-4 md:grid-cols-2">
            {mockCommunityProfiles.map((profile) => (
              <ProfileCard key={profile.handle} {...profile} />
            ))}
          </div>
        </SectionCard>

        <SectionCard eyebrow="Moderation" title="Control lane" description="Quick moderation actions and safety views will live here once connected." tone="rose" icon={Shield}>
          <div className="space-y-3">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm font-semibold text-foreground">Comment review queue</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Mock queue placeholder for flagged comments, hide controls, and approval actions.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm font-semibold text-foreground">Reaction monitoring</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Watch for surges around releases, visuals, and announcement posts.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" className="gap-2 rounded-full border-white/10 bg-white/5">
                <Flag className="h-4 w-4" />
                Review reports
              </Button>
              <Link href="/admin/audience">
                <Button className="gap-2 rounded-full bg-accent text-accent-foreground">
                  <Users className="h-4 w-4" />
                  Audience overlap
                </Button>
              </Link>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
