import { HeroSection } from '@/components/home/hero-section'
import { FeaturedRelease } from '@/components/home/featured-release'
import { FeaturedVideo } from '@/components/home/featured-video'
import { StartHereSection } from '@/components/home/first-visit-qa-section'
import { ContentShelf } from '@/components/home/content-shelf'
import { QuoteBlock } from '@/components/home/quote-block'
import { Footer } from '@/components/layout/footer'
import { SurpriseDropAd } from '@/components/ui/surprise-drop-ad'
import { getReleases } from '@/lib/data-service'
import { getOfficialTreyTrizzyChannelVideos } from '@/lib/official-youtube-channel'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [releases, videos] = await Promise.all([
    getReleases(),
    getOfficialTreyTrizzyChannelVideos(),
  ])
  const featuredReleaseTitle = releases.find((release) => release.isFeatured)?.title ?? releases[0]?.title

  const shelves = [
    {
      id: 'latest',
      title: 'Latest Releases',
      subtitle: 'New music',
      items: releases.slice(0, 6),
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
      <HeroSection />

      <FeaturedRelease />

      <StartHereSection featuredReleaseTitle={featuredReleaseTitle} />

      <FeaturedVideo />

      <section className="px-6 py-8 md:py-12">
        <div className="mx-auto max-w-7xl">
          <SurpriseDropAd tone="supporting" />
        </div>
      </section>

      {shelves.map((shelf) => (
        <ContentShelf
          key={shelf.id}
          title={shelf.title}
          subtitle={shelf.subtitle}
          items={shelf.items}
          type={shelf.type}
        />
      ))}

      <QuoteBlock />

      <Footer />
    </>
  )
}
