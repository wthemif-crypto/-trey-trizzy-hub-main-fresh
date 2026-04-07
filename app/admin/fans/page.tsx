import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, Crown, Star, Mail, ArrowRight } from 'lucide-react'
import Link from 'next/link'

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

export default function FansAdmin() {
  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Fans</h2>
          <p className="text-muted-foreground">Manage your fan community</p>
        </div>
        <Button className="gap-2">
          <Mail className="h-4 w-4" />
          Send Update
        </Button>
      </div>

      {/* Membership Tiers */}
      <div className="grid gap-4 sm:grid-cols-3">
        {membershipTiers.map((tier) => {
          const Icon = tier.icon
          return (
            <Card key={tier.name}>
              <CardHeader className="flex flex-row items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${tier.bgColor}`}>
                  <Icon className={`h-6 w-6 ${tier.color}`} />
                </div>
                <div>
                  <CardTitle className="text-lg">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{tier.count}</div>
                <p className="text-sm text-muted-foreground">members</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Setup Card */}
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
            <Users className="h-8 w-8 text-accent" />
          </div>
          <h3 className="mt-6 text-xl font-semibold">Fan Memberships Coming Soon</h3>
          <p className="mt-2 max-w-md text-muted-foreground">
            Set up membership tiers to give your fans exclusive access to content, early releases, and special perks.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="gap-2">
              Configure Tiers
            </Button>
            <Button asChild>
              <Link href="/fan-access" className="gap-2">
                Preview Fan Page
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Newsletter</CardTitle>
            <CardDescription>Send updates to your fans</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Exclusive Content</CardTitle>
            <CardDescription>Manage members-only releases</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Analytics</CardTitle>
            <CardDescription>Track fan engagement</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}
