import Link from 'next/link'
import { Video } from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'

// Featured YouTube video configuration
const FEATURED_VIDEO = {
  youtubeId: '73jYZV-8t4c',
  title: 'Genre Roulette: Parts 1 & 2 (Achy Breaky Heart + Somebody That I Used to Know)',
}

export function FeaturedVideo() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Featured Video"
          subtitle="Watch"
          action={{ label: 'View All', href: '/watch' }}
        />
        
        <div className="mt-10 md:mt-14">
          {/* Embedded YouTube Player */}
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-secondary shadow-xl-dark ring-1 ring-border/20">
            <iframe
              src={`https://www.youtube.com/embed/${FEATURED_VIDEO.youtubeId}?rel=0`}
              title={FEATURED_VIDEO.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
          
          {/* Video Title */}
          <div className="mt-6">
            <span className="inline-block rounded-full bg-accent/20 border border-accent/30 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent/90">
              Featured Video
            </span>
            <h3 className="mt-3 font-serif text-2xl font-bold italic leading-tight sm:text-3xl md:text-4xl text-balance">
              {FEATURED_VIDEO.title}
            </h3>
          </div>
        </div>
      </div>
    </section>
  )
}
