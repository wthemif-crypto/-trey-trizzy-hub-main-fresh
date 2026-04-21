import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, Crown, Mail, Search, Star, Users } from 'lucide-react'
import { FanMailPanel } from '@/components/admin/fan-mail-panel'
import { MetricCard } from '@/components/admin/metric-card'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getAdminSession } from '@/lib/admin-auth'

const membershipTiers = [
  {
    name: 'Free',
    description: 'Basic access to public content',
    icon: Users,
    color: 'text-muted-foreground',
    bgColor: 'bg-secondary',
    count: 0,
  },
  {
    name: 'Supporter',
    description: 'Early access and exclusive content',
    icon: Star,
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    count: 0,
  },
  {
    name: 'Day One',
    description: 'Full access to everything',
    icon: Crown,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    count: 0,
  },
]

export async function AudiencePage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <StatusBadge label="Audience" tone="accent" />
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Audience control room</h2>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
              Manage fan growth, community tiers, direct-to-supporter communication, and incoming fan signals from one premium view. The existing fan workflows remain intact underneath this rebuilt presentation layer.
            </p>
          </div>
        </div>
        <Link href="/admin/email-blasts">
          <Button className="gap-2 rounded-full bg-accent px-5 text-accent-foreground">
            <Mail className="h-4 w-4" />
            Send Update
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Membership tiers"
          value="3"
          detail="Free, Supporter, and Day One membership states are staged here for audience management."
          icon={Users}
          tone="accent"
        />
        <MetricCard
          label="Direct outreach"
          value="Email Studio"
          detail="Keep fan communication flowing through the current working blast system."
          icon={Mail}
          tone="sky"
        />
        <MetricCard
          label="Fan access"
          value="Preview ready"
          detail="The existing fan access surface remains available for public-side preview."
          icon={Search}
          tone="emerald"
        />
      </div>

      <SectionCard
        eyebrow="Membership"
        title="Current fan tier controls"
        description="This shared Audience module preserves the current fan admin body and presents it inside the rebuilt premium shell."
        tone="accent"
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {membershipTiers.map((tier) => {
            const Icon = tier.icon
            return (
              <Card key={tier.name} className="border-white/10 bg-white/[0.03]">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${tier.bgColor}`}>
                    <Icon className={`h-6 w-6 ${tier.color}`} />
                  </div>
                  <div>
                    <CardTitle className="text-lg text-foreground">{tier.name}</CardTitle>
                    <CardDescription>{tier.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">{tier.count}</div>
                  <p className="text-sm text-muted-foreground">members</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard
          eyebrow="Setup"
          title="Fan memberships and exclusive access"
          description="Current setup messaging and fan-access preview stay in place while the Audience section grows into the rebuilt admin."
          tone="sky"
        >
          <Card className="border-dashed border-white/15 bg-white/[0.03]">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-foreground">Fan Memberships Coming Soon</h3>
              <p className="mt-2 max-w-md text-muted-foreground">
                Set up membership tiers to give your fans exclusive access to content, early releases, and special perks.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button variant="outline" className="gap-2 rounded-full border-white/10 bg-white/5">
                  Configure Tiers
                </Button>
                <Button asChild className="rounded-full">
                  <Link href="/fan-access" className="gap-2">
                    Preview Fan Page
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="border-white/10 bg-white/[0.03]">
              <CardHeader>
                <CardTitle className="text-base text-foreground">Newsletter</CardTitle>
                <CardDescription>Send updates to your fans</CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-white/10 bg-white/[0.03]">
              <CardHeader>
                <CardTitle className="text-base text-foreground">Exclusive Content</CardTitle>
                <CardDescription>Manage members-only releases</CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-white/10 bg-white/[0.03]">
              <CardHeader>
                <CardTitle className="text-base text-foreground">Analytics</CardTitle>
                <CardDescription>Track fan engagement</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Live fan signals"
          title="Fan Mail"
          description="This keeps the existing fan-mail admin experience inside the rebuilt Audience section without changing its client-side behavior."
          tone="rose"
        >
          <FanMailPanel />
        </SectionCard>
      </div>
    </div>
  )
}
