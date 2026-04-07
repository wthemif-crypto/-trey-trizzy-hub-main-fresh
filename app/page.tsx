import { HeroSection } from '@/components/home/hero-section'
import { FeaturedRelease } from '@/components/home/featured-release'
import { FeaturedVideo } from '@/components/home/featured-video'
import { ContentShelf } from '@/components/home/content-shelf'
import { NewsletterSection } from '@/components/home/newsletter-section'
import { MerchTeaser } from '@/components/home/merch-teaser'
import { QuoteBlock } from '@/components/home/quote-block'
import { Footer } from '@/components/layout/footer'
import { getReleases, getVideos } from '@/lib/data-service'

export default async function HomePage() {
  // Fetch data from database
  const [releases, videos] = await Promise.all([
    getReleases(),
    getVideos(),
  ])
  
  // Build shelves array with stable identities
  const shelves = [
    { 
      id: 'latest', 
      title: 'Latest Releases', 
      subtitle: 'Fresh from the studio', 
      items: releases.slice(0, 6), 
      type: 'releases' as const 
    },
    { 
      id: 'videos', 
      title: 'Visuals', 
      subtitle: 'Watch', 
      items: videos.slice(0, 6), 
      type: 'videos' as const 
    },
  ].filter(shelf => shelf.items.length > 0)
  
  return (
    <>
      {/* Hero */}
      <HeroSection />
      
      {/* Latest Release Spotlight */}
      <FeaturedRelease />
      
      {/* Featured Video */}
      <FeaturedVideo />
      
      {/* Content Shelves */}
      {shelves.map((shelf) => (
        <ContentShelf
          key={shelf.id}
          title={shelf.title}
          subtitle={shelf.subtitle}
          items={shelf.items}
          type={shelf.type}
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
