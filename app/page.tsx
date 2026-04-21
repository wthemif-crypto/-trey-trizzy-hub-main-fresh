import type { Metadata } from 'next'
import { HeroSection } from '@/components/home/hero-section'
import { FeaturedRelease } from '@/components/home/featured-release'
import { FeaturedVideo } from '@/components/home/featured-video'
import { HomeProofStrip } from '@/components/home/home-proof-strip'
import { MobileStickyCta } from '@/components/home/mobile-sticky-cta'
import { StartHereSection } from '@/components/home/first-visit-qa-section'
import { ContentShelf } from '@/components/home/content-shelf'
import { QuoteBlock } from '@/components/home/quote-block'
import { SocialConnectSection } from '@/components/home/social-connect-section'
import { PartnershipTeaser } from '@/components/partnerships/partnerships-teaser'
import { FeaturedPartnership } from '@/components/partnerships/featured-partnership'
import { Footer } from '@/components/layout/footer'
import { InternalLinkCluster } from '@/components/site/internal-link-cluster'
import { SurpriseDropAd } from '@/components/ui/surprise-drop-ad'
import { BreadcrumbJsonLd } from '@/components/seo/breadcrumb-json-ld'
import { getReleases } from '@/lib/data-service'
import { getListenCatalog, type ListenCatalogEntry } from '@/lib/listen-catalog'
import { PROMO_CONFIG } from '@/lib/promo-config'
import { absoluteUrl } from '@/lib/site-config'
import { getOfficialTreyTrizzyChannelVideos } from '@/lib/official-youtube-channel'

export const dynamic = 'force-dynamic'

const currentReleaseLabel = PROMO_CONFIG.title || 'the current release'
const homepageTitle =
  'Trey Trizzy | Official Website | Memphis Independent Trap R&B Artist'
const homepageDescription =
  `Official website of Trey Trizzy, a Memphis independent artist shaping Trap R&B. Stream ${currentReleaseLabel}, watch official videos, and enter Fan Access for new music first.`
const homepageSocialTitle =
  `Trey Trizzy Official Website | Memphis Trap R&B, ${currentReleaseLabel} & Fan Access`
const homepageSocialDescription =
  `Step into Trey Trizzy's official world: current music, official videos, and Fan Access from a Memphis independent artist moving with purpose.`

export const metadata: Metadata = {
  title: homepageTitle,
  description: homepageDescription,
  alternates: {
    canonical: 'https://www.treytrizzy.com/',
  },
  openGraph: {
    title: homepageSocialTitle,
    description: homepageSocialDescription,
    url: 'https://www.treytrizzy.com/',
    images: [
      {
        url: absoluteUrl('/brand/trey-trizzy-logo-source.png'),
        alt: 'Trey Trizzy official logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: homepageSocialTitle,
    description: homepageSocialDescription,
    images: [absoluteUrl('/brand/trey-trizzy-logo-source.png')],
  },
}

const artistStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  '@id': 'https://www.treytrizzy.com/#artist',
  name: 'Trey Trizzy',
  description:
    `Trey Trizzy is a Memphis independent artist creating Trap R&B, with ${currentReleaseLabel}, official videos, and Fan Access at the center of the current era.`,
  url: 'https://www.treytrizzy.com/',
  image: absoluteUrl('/brand/trey-trizzy-logo-source.png'),
  genre: ['Trap R&B', 'Utility Music™', 'The Human Standard™'],
  sameAs: [
    'https://www.instagram.com/officialtreytrizzy/',
    'https://www.tiktok.com/@officialtreytrizzy',
    'https://www.youtube.com/@OfficialTreyTrizzy',
    'https://music.youtube.com/channel/UCKa-HHB4bRe-_7m4OoVqwVA',
    'https://open.spotify.com/artist/4tb0LivtE8bhyWV0eBkaiq',
    'https://music.apple.com/us/artist/trey-trizzy/1791117518',
    'https://music.amazon.com/artists/B00NJMUWI6/trey-trizzy',
    'https://tidal.com/artist/6007693',
    'https://www.bandlab.com/treytrizzy',
    'https://www.treytrizzy.com/',
  ],
} as const

const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.treytrizzy.com/#website',
  name: 'Trey Trizzy',
  url: 'https://www.treytrizzy.com/',
  description: homepageDescription,
  publisher: {
    '@type': 'MusicGroup',
    '@id': 'https://www.treytrizzy.com/#artist',
  },
} as const

const profilePageStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: 'https://www.treytrizzy.com/',
  description: homepageDescription,
  mainEntity: {
    '@type': 'MusicGroup',
    '@id': 'https://www.treytrizzy.com/#artist',
    name: 'Trey Trizzy',
    url: 'https://www.treytrizzy.com/',
  },
} as const

function getPrimaryStreamingLink(release?: ListenCatalogEntry) {
  if (!release) return null

  return (
    release.streamingLinks.appleMusic
    ?? release.streamingLinks.spotify
    ?? release.streamingLinks.youtubeMusic
    ?? release.streamingLinks.youtube
    ?? release.streamingLinks.amazonMusic
    ?? release.streamingLinks.tidal
    ?? release.streamingLinks.bandlab
    ?? release.streamingLinks.website
    ?? null
  )
}

export default async function HomePage() {
  const [releases, videos] = await Promise.all([
    getReleases(),
    getOfficialTreyTrizzyChannelVideos(),
  ])
  const catalog = await getListenCatalog(releases)
  const topCatalogRelease = catalog[0]
  const featuredReleaseTitle = topCatalogRelease?.title ?? releases[0]?.title
  const featuredReleaseHref = topCatalogRelease?.routeHref ?? getPrimaryStreamingLink(topCatalogRelease) ?? '/listen'
  const featuredReleaseCtaLabel = topCatalogRelease?.supportsLocalPlayback
    ? 'Press Play'
    : 'Choose a Platform'
  const releaseLookup = new Map(releases.map((release) => [release.id, release]))
  const seenReleaseIds = new Set<string>()
  const prioritizedReleases = catalog
    .map((entry) => entry.localReleaseId)
    .filter((releaseId): releaseId is string => Boolean(releaseId))
    .map((releaseId) => releaseLookup.get(releaseId))
    .filter((release): release is NonNullable<typeof release> => {
      if (!release || seenReleaseIds.has(release.id)) {
        return false
      }

      seenReleaseIds.add(release.id)
      return true
    })
    .slice(0, 6)

  const shelves = [
    {
      id: 'latest',
      title: 'Latest Releases',
      subtitle: 'Priority picks first',
      items: prioritizedReleases,
      type: 'releases' as const,
    },
    {
      id: 'videos',
      title: 'Videos',
      subtitle: 'Official visuals',
      items: videos.slice(0, 6),
      type: 'videos' as const,
    },
  ].filter((shelf) => shelf.items.length > 0)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(artistStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageStructuredData) }}
      />
      <BreadcrumbJsonLd />

      <HeroSection />
      <HomeProofStrip
        featuredReleaseTitle={featuredReleaseTitle}
        releaseHref={featuredReleaseHref}
        releaseCount={releases.length}
        videoCount={videos.length}
        featuredCampaignTitle={PROMO_CONFIG.title}
      />

      <FeaturedRelease release={topCatalogRelease} />

      <StartHereSection
        featuredReleaseTitle={featuredReleaseTitle}
        musicHref={featuredReleaseHref}
        musicCtaLabel={featuredReleaseCtaLabel}
        musicExternal={!topCatalogRelease?.routeHref && Boolean(getPrimaryStreamingLink(topCatalogRelease))}
      />

      <FeaturedVideo />

      <section className="px-6 py-8 md:py-12">
        <div className="mx-auto max-w-7xl">
          <SurpriseDropAd tone="supporting" />
        </div>
      </section>

      <PartnershipTeaser />

      <FeaturedPartnership />

      {shelves.map((shelf) => (
        <ContentShelf
          key={shelf.id}
          title={shelf.title}
          subtitle={shelf.subtitle}
          items={shelf.items}
          type={shelf.type}
        />
      ))}

      <InternalLinkCluster
        eyebrow="Start Next"
        title="Move through the world behind the music."
        description="Press play, watch the visual, or step into Fan Access for the private side of the current Trey Trizzy era."
        items={[
          {
            eyebrow: 'Listen now',
            title: featuredReleaseTitle ?? 'Start with the music',
            description: 'Go straight to the current record and keep moving through the official catalog.',
            href: '/listen',
          },
          {
            eyebrow: 'Watch the visual',
            title: 'Official videos',
            description: 'See the visual side of the rollout and the records shaping the current moment.',
            href: '/watch',
          },
          {
            eyebrow: 'Join Fan Access',
            title: 'Get closer to the next drop',
            description: 'Enter for early music, exclusive tracks, and direct updates before the public rollout catches up.',
            href: '/fan-access',
          },
        ]}
      />

      <QuoteBlock />
      <SocialConnectSection />
      <MobileStickyCta
        primaryHref="/fan-access"
        secondaryHref={featuredReleaseHref}
      />

      <Footer />
    </>
  )
}
