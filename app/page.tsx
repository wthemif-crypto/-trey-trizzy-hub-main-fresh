import { HeroSection } from '@/components/home/hero-section'
import { FeaturedRelease } from '@/components/home/featured-release'
import { FeaturedVideo } from '@/components/home/featured-video'
import { ContentShelf } from '@/components/home/content-shelf'
import { NewsletterSection } from '@/components/home/newsletter-section'
import { MerchTeaser } from '@/components/home/merch-teaser'
import { QuoteBlock } from '@/components/home/quote-block'
import { Footer } from '@/components/layout/footer'
import { PromoCallout } from '@/components/promo/promo-callout'
import { releases, videos, getReleasesByMood } from '@/lib/data'

export default function HomePage() {
  // Get releases by mood for content shelves
  const lateNightReleases = getReleasesByMood('Late Night')
  const memphisReleases = getReleasesByMood('Memphis Energy')
  const smoothReleases = getReleasesByMood('Smooth Vibes')
  
  // Build shelves array with stable identities to avoid hydration mismatches
  const shelves = [
    { id: 'late-night', title: 'Late Night', subtitle: 'For the midnight hours', items: lateNightReleases, type: 'releases' as const, mood: 'Late Night' },
    { id: 'memphis', title: 'Memphis Energy', subtitle: 'Raw and unfiltered', items: memphisReleases, type: 'releases' as const, mood: 'Memphis Energy' },
    { id: 'videos', title: 'Visuals', subtitle: 'Watch', items: videos, type: 'videos' as const, mood: undefined },
    { id: 'smooth', title: 'Smooth Vibes', subtitle: 'Easy listening', items: smoothReleases, type: 'releases' as const, mood: 'Smooth Vibes' },
  ].filter(shelf => shelf.items.length > 0)
  
  return (
    <>
      {/* Hero */}
      <HeroSection />
      
      {/* Latest Release Spotlight */}
      <FeaturedRelease />
      
      {/* Featured Video */}
      <FeaturedVideo />
      
      {/* Promotional Callout - TEMPORARY */}
      <section className="py-8 md:py-12 px-4 md:px-8">
        <div className="container mx-auto max-w-4xl">
          <PromoCallout variant="full" />
        </div>
      </section>
      
      {/* Content Shelves - rendered from stable array */}
      {shelves.map((shelf) => (
        <ContentShelf
          key={shelf.id}
          title={shelf.title}
          subtitle={shelf.subtitle}
          items={shelf.items}
          type={shelf.type}
          mood={shelf.mood}
        />
      ))}
      
      {/* Newsletter */}
      <NewsletterSection />
      
      {/* Merch Teaser */}
      <MerchTeaser />
      
      {/* Quote Block */}
      <QuoteBlock />
      
      {/* Footer */}
      <Footer />
    </>
  )
}
