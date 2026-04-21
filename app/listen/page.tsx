import { Metadata } from 'next'
import { getReleases } from '@/lib/data-service'
import { ReleaseGrid } from '@/components/listen/release-grid'
import { ReleaseFilters } from '@/components/listen/release-filters'
import { Footer } from '@/components/layout/footer'
import { Headphones, Music, Radio } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { PromoCallout } from '@/components/promo/promo-callout'
import { BreadcrumbJsonLd } from '@/components/seo/breadcrumb-json-ld'
import { FeaturedReleaseSection } from '@/components/listen/featured-release-section'
import { InternalLinkCluster } from '@/components/site/internal-link-cluster'
import { SpotifyArtistEmbed } from '@/components/listen/spotify-artist-embed'
import { getListenCatalog } from '@/lib/listen-catalog'

export const metadata: Metadata = {
  title: 'Listen',
  description:
    'Stream Trey Trizzy, start with Oh My, and move through the full catalog tied to The Consultation era and beyond.',
}

export const dynamic = 'force-dynamic'

export default async function ListenPage() {
  const releases = await getReleases()
  const catalog = await getListenCatalog(releases)
  const hasReleases = catalog.length > 0
  const topCatalogRelease = catalog[0]
  const featuredRelease = topCatalogRelease?.localReleaseId
    ? releases.find((release) => release.id === topCatalogRelease.localReleaseId) ?? null
    : null

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Listen', path: '/listen' }]} />

      {/* Page Header */}
      <div className="pt-28 md:pt-36 pb-4">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/80">
              Music
            </p>
            <h1 className="font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              Listen
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground/80">
              The catalog, in full. Start with Oh My. Stay for what comes after.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/40 bg-secondary/35 px-4 py-2 text-sm text-foreground/90">
                <Headphones className="h-4 w-4 text-accent" />
                Play on TreyTrizzy.com
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border/40 bg-secondary/35 px-4 py-2 text-sm text-foreground/90">
                <Radio className="h-4 w-4 text-accent" />
                Stream on official platforms
              </div>
            </div>
          </div>
        </div>
      </div>

      <FeaturedReleaseSection
        featuredRelease={featuredRelease}
        topCatalogRelease={topCatalogRelease}
      />

      {/* Spotify Artist Profile Embed */}
      <div className="mt-10 md:mt-14">
        <div className="mx-auto max-w-7xl px-6">
          <SpotifyArtistEmbed />
        </div>
      </div>

      {/* Promo Callout - TEMPORARY */}
      <div className="mt-8 md:mt-12">
        <div className="mx-auto max-w-7xl px-6">
          <PromoCallout variant="compact" />
        </div>
      </div>

      {/* Filters */}
      <div className="mt-10 md:mt-14 pb-4">
        <div className="mx-auto max-w-7xl px-6">
          <ReleaseFilters />
        </div>
      </div>

      {/* Content */}
      <div className="mt-10 md:mt-14 py-12">
        <div className="mx-auto max-w-7xl px-6">
          {hasReleases && catalog[0] ? (
            <div className="mb-8 rounded-[1.75rem] border border-border/20 bg-secondary/[0.18] px-5 py-5 backdrop-blur-sm sm:px-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent/85">
                    {catalog[0].isFeatured
                      ? 'Current Focus'
                      : catalog[0].supportsLocalPlayback
                        ? 'Start Here'
                        : 'Featured Listening'}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground/80 sm:text-base">
                    Start with{' '}
                    <span className="font-semibold text-foreground">{catalog[0].title}</span>
                    {catalog[0].isFeatured
                      ? ', then move deeper into the Trey Trizzy catalog from the center of the moment.'
                      : catalog[0].supportsLocalPlayback
                        ? ', then let the rest of the records follow in sequence.'
                        : ', then move through the rest of the releases in order.'}
                  </p>
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground/65">
                  Records that move first
                </div>
              </div>
            </div>
          ) : null}

          {hasReleases ? (
            <ReleaseGrid releases={catalog} />
          ) : (
            <EmptyState
              icon={Music}
              title="Catalog Refresh In Progress"
              description="New music lands here as soon as it is ready for the public catalog."
            />
          )}
        </div>
      </div>

      <InternalLinkCluster
        eyebrow="Stay With It"
        title="Take the music somewhere deeper."
        description="The catalog is the center, but the full Trey Trizzy experience keeps moving through visuals, rollout stories, and Fan Access."
        items={[
          {
            eyebrow: 'Watch the visual',
            title: 'Move into official videos',
            description: 'See how the records unfold visually across the Trey Trizzy video world.',
            href: '/watch',
          },
          {
            eyebrow: 'Read the story',
            title: 'Explore the era in Read',
            description: 'Go beyond streaming into release stories, artist thoughts, and current rollout context.',
            href: '/read',
          },
          {
            eyebrow: 'Join Fan Access',
            title: 'Get early music first',
            description: 'Enter the direct line for exclusive tracks and updates before the public rollout catches up.',
            href: '/fan-access',
          },
        ]}
      />

      <Footer />
    </>
  )
}
