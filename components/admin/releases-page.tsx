import Link from 'next/link'
import Image from 'next/image'
import { redirect } from 'next/navigation'
import { Disc3, ExternalLink, Music, Pencil, Plus, Star } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DeleteReleaseButton } from '@/components/admin/delete-release-button'
import { MetricCard } from '@/components/admin/metric-card'
import { ReleaseCard } from '@/components/admin/release-card'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { getAdminSession } from '@/lib/admin-auth'
import { createClient } from '@/lib/supabase/server'

type TrackRecord = {
  id: string
}

type ReleaseRecord = {
  id: string
  title: string
  type: string
  description: string | null
  release_date: string
  cover_art_url: string | null
  is_public: boolean
  is_featured: boolean
  tracks?: TrackRecord[]
}

export async function ReleasesPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  const supabase = await createClient()

  const { data: releases } = await supabase
    .from('releases')
    .select('*, tracks(*)')
    .order('release_date', { ascending: false })

  const releaseList = (releases ?? []) as ReleaseRecord[]
  const publishedCount = releaseList.filter((release) => release.is_public).length
  const draftCount = releaseList.length - publishedCount
  const featuredRelease = releaseList.find((release) => release.is_featured) ?? releaseList[0]

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <StatusBadge label="Releases" tone="accent" />
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Release staging and management</h2>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
              Manage live releases, draft projects, cover art, streaming links, and featured rollout placement from one premium control layer. The current release create, edit, publish, and delete workflows remain unchanged underneath this rebuilt page.
            </p>
          </div>
        </div>
        <Link href="/admin/releases/new">
          <Button className="gap-2 rounded-full bg-accent px-5 text-accent-foreground">
            <Plus className="h-4 w-4" />
            Add Release
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total releases"
          value={String(releaseList.length)}
          detail="Every release currently available in the live release management workflow."
          icon={Disc3}
          tone="accent"
        />
        <MetricCard
          label="Published"
          value={String(publishedCount)}
          detail="Releases that are currently visible on the public site."
          icon={Music}
          tone="emerald"
        />
        <MetricCard
          label="Draft"
          value={String(draftCount)}
          detail="Releases still being staged before a public push."
          icon={Pencil}
          tone="amber"
        />
        <MetricCard
          label="Featured release"
          value={featuredRelease?.title ?? 'None'}
          detail="Current homepage-ready project surfaced from the live release list."
          icon={Star}
          tone="sky"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <SectionCard
          eyebrow="Workspace"
          title="Latest release focus"
          description="A premium summary card for the current featured or most recent release, while edit and publishing controls stay on the existing release routes."
          tone="accent"
        >
          {featuredRelease ? (
            <ReleaseCard
              title={featuredRelease.title}
              date={new Date(featuredRelease.release_date).toLocaleDateString()}
              status={featuredRelease.is_public ? 'Live' : 'Draft'}
              description={
                featuredRelease.description?.trim() ||
                `${featuredRelease.type} release with ${featuredRelease.tracks?.length || 0} track${featuredRelease.tracks?.length === 1 ? '' : 's'}.`
              }
            />
          ) : (
            <div className="rounded-3xl border border-dashed border-white/12 bg-white/[0.03] px-6 py-10 text-center text-sm text-muted-foreground">
              No releases yet. Add your first release to start building the rollout board.
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-muted-foreground">
              Create flow stays at `/admin/releases/new`
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-muted-foreground">
              Edit flow stays at `/admin/releases/[id]`
            </div>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Live workflow"
          title="Current release list preserved"
          description="This is the current working release management list wrapped inside the rebuilt Releases experience."
          tone="accent"
        >
          <Card className="border-white/10 bg-white/[0.03]">
            <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <CardTitle className="text-foreground">All Releases</CardTitle>
                <CardDescription>
                  {releaseList.length} release{releaseList.length !== 1 ? 's' : ''} total
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <StatusBadge label={`${publishedCount} Published`} tone="emerald" />
                <StatusBadge label={`${draftCount} Draft`} tone="amber" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-border">
                {releaseList.map((release) => (
                  <div key={release.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                    <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                      {release.cover_art_url ? (
                        <Image
                          src={release.cover_art_url}
                          alt={release.title}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Music className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate font-medium text-foreground">{release.title}</h3>
                        {release.is_featured ? <Star className="h-4 w-4 fill-accent text-accent" /> : null}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <span className="capitalize">{release.type}</span>
                        <span className="text-border">|</span>
                        <span>{release.tracks?.length || 0} track{release.tracks?.length === 1 ? '' : 's'}</span>
                        <span className="text-border">|</span>
                        <span>{new Date(release.release_date).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="hidden sm:block">
                      <StatusBadge label={release.is_public ? 'Published' : 'Draft'} tone={release.is_public ? 'emerald' : 'amber'} />
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Pencil className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/releases/${release.id}`}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/listen/${release.id}`} target="_blank">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View on Site
                          </Link>
                        </DropdownMenuItem>
                        <DeleteReleaseButton releaseId={release.id} releaseTitle={release.title} />
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}

                {releaseList.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Music className="mb-4 h-12 w-12 text-muted-foreground/30" />
                    <h3 className="font-medium text-foreground">No releases yet</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Add your first release to get started
                    </p>
                    <Link href="/admin/releases/new">
                      <Button className="mt-4 gap-2 rounded-full bg-accent text-accent-foreground">
                        <Plus className="h-4 w-4" />
                        Add Release
                      </Button>
                    </Link>
                  </div>
                ) : null}
              </div>
            </CardContent>
          </Card>
        </SectionCard>
      </div>
    </div>
  )
}
