import { redirect } from 'next/navigation'
import { BellRing, CalendarClock, FileText, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { AdminModuleCard, AdminPageIntro, AdminStatusPill } from '@/components/admin/admin-primitives'
import { getAdminSession } from '@/lib/admin-auth'

export default async function AnnouncementsPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="space-y-8">
      <AdminPageIntro
        eyebrow="Announcements"
        title="Public Notice & Banner Studio"
        description="Control homepage notices, release banners, temporary alerts, and update-state messaging with draft/live/scheduled presentation rules."
        actions={
          <>
            <Button className="rounded-full bg-accent px-5 text-accent-foreground">Save draft</Button>
            <Button variant="outline" className="rounded-full border-white/10 bg-white/5">Schedule</Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <AdminModuleCard
          eyebrow="Composer"
          title="Announcement composer"
          description="Shape polished, fan-facing notices for launches, downtime windows, and major site updates."
          icon={BellRing}
          tone="rose"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="announcement-title">Announcement title</Label>
              <Input id="announcement-title" defaultValue="The Consultation rollout enters update mode tonight" className="border-white/10 bg-background/60" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="announcement-body">Message</Label>
              <Textarea
                id="announcement-body"
                rows={6}
                defaultValue="We’re updating the experience around the new campaign tonight. The public site may briefly shift into update mode while launch assets are refreshed."
                className="border-white/10 bg-background/60"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="announcement-surface">Surface</Label>
                <Input id="announcement-surface" defaultValue="Homepage banner + site status notice" className="border-white/10 bg-background/60" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="announcement-schedule">Schedule</Label>
                <Input id="announcement-schedule" defaultValue="Today, 9:00 PM CT" className="border-white/10 bg-background/60" />
              </div>
            </div>
          </div>
        </AdminModuleCard>

        <div className="space-y-6">
          <AdminModuleCard
            eyebrow="State"
            title="Publishing states"
            description="Key notices should always support draft, live, and scheduled control."
            icon={CalendarClock}
            tone="amber"
          >
            <div className="flex flex-wrap gap-2">
              <AdminStatusPill label="Draft" tone="amber" />
              <AdminStatusPill label="Live-ready" tone="emerald" />
              <AdminStatusPill label="Scheduled" tone="accent" />
            </div>
          </AdminModuleCard>

          <AdminModuleCard
            eyebrow="AI Assist"
            title="Writing support"
            description="Use the same premium voice system to revise headlines, tighten notice copy, and maintain tone during urgent updates."
            icon={Sparkles}
            tone="accent"
            href="/admin/email-blasts"
          >
            <div className="rounded-3xl border border-white/8 bg-background/55 p-5 text-sm leading-6 text-muted-foreground">
              Announcement writing can stay aligned with Email Studio voice, release timing, and fan messaging.
            </div>
          </AdminModuleCard>

          <AdminModuleCard
            eyebrow="Change Tracking"
            title="Revision log"
            description="Notices that alter public site state should remain easy to audit."
            icon={FileText}
            tone="emerald"
          >
            <div className="space-y-3">
              {[
                'Homepage launch banner revised for tonight’s campaign shift',
                'Update notice scheduled for release asset refresh window',
                'Promo copy aligned with active release messaging',
              ].map((entry) => (
                <div key={entry} className="rounded-2xl border border-white/8 bg-background/55 px-4 py-3 text-sm text-muted-foreground">
                  {entry}
                </div>
              ))}
            </div>
          </AdminModuleCard>
        </div>
      </div>
    </div>
  )
}
