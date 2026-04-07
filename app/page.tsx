import { HeroSection } from '@/components/home/hero-section'
import { FeaturedRelease } from '@/components/home/featured-release'
import { FeaturedVideo } from '@/components/home/featured-video'
import { ContentShelf } from '@/components/home/content-shelf'
import { NewsletterSection } from '@/components/home/newsletter-section'
import { MerchTeaser } from '@/components/home/merch-teaser'
import { QuoteBlock } from '@/components/home/quote-block'
import { Footer } from '@/components/layout/footer'
import { releases, videos, getReleasesByMood } from '@/lib/data'

export default function HomePage() {
  // Get releases by mood for content shelves
  const lateNightReleases = getReleasesByMood('Late Night')
  const memphisReleases = getReleasesByMood('Memphis Energy')
  const smoothReleases = getReleasesByMood('Smooth Vibes')
  
  return (
    <>
      {/* Hero */}
      <HeroSection />
      
      {/* Latest Release Spotlight */}
      <FeaturedRelease />
      
      {/* Featured Video */}
      <FeaturedVideo />
      
      {/* Music Shelves */}
      {lateNightReleases.length > 0 && (
        <ContentShelf
          title="Late Night"
          subtitle="For the midnight hours"
          items={lateNightReleases}
          type="releases"
          mood="Late Night"
        />
      )}
      
      {memphisReleases.length > 0 && (
        <ContentShelf
          title="Memphis Energy"
          subtitle="Raw and unfiltered"
          items={memphisReleases}
          type="releases"
          mood="Memphis Energy"
        />
      )}
      
      {/* Video Shelf */}
      {videos.length > 0 && (
        <ContentShelf
          title="Visuals"
          subtitle="Watch"
          items={videos}
          type="videos"
        />
      )}
      
      {smoothReleases.length > 0 && (
        <ContentShelf
          title="Smooth Vibes"
          subtitle="Easy listening"
          items={smoothReleases}
          type="releases"
          mood="Smooth Vibes"
        />
      )}
      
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
