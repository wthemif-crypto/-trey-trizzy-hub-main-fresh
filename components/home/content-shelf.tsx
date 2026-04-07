import Link from 'next/link'
import Image from 'next/image'
import { Release, Video } from '@/types'
import { Music, Play, Video as VideoIcon } from 'lucide-react'
import { formatDuration } from '@/lib/data'
import { SectionHeader } from '@/components/ui/section-header'

// Map release IDs to cover art images
const releaseCoverArt: Record<string, string> = {
  '1': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9193-b43V6f81tmjPLzZAxZQ9sTrZ6Ga8yu.jpeg',
  '2': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_02-04-2026-10-47-19-2LVM57VIqnUKlJrzXt9okVc0cpbSTI.jpeg',
  '3': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_22-03-2026-18-49-12-ZUovfvU28QQ9tXRckXbVfTLqw2Zt8G.jpeg',
  '4': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/XqoRwnuU-zidIyl7T4YBHshjCF7aZsiBZKo1Krk.jpeg', // Grandma's
}

// Map video IDs to thumbnail images
const videoThumbnails: Record<string, string> = {
  '1': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-38-34-uMslUibsgbVR8BbwBOgA4Hfr7kYGJm.jpeg',
  '2': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-44-16-DsDLqDT7oC9UfFm4pwTmyvdvo2Z1cB.jpeg',
  '3': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-40-26-2uWMji0wfPFaZIYSMkPhts8Q1ov6Wa.jpeg',
}

interface ContentShelfProps {
  title: string
  subtitle?: string
  items: (Release | Video)[]
  type: 'releases' | 'videos'
  mood?: string
}

export function ContentShelf({ title, subtitle, items, type }: ContentShelfProps) {
  if (items.length === 0) return null

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          title={title}
          subtitle={subtitle}
          action={{ 
            label: 'See All', 
            href: type === 'releases' ? '/listen' : '/watch' 
          }}
        />
        
        <div className="mt-10 md:mt-14">
          {/* Horizontal scroll container */}
          <div className="scrollbar-hide -mx-6 flex gap-4 overflow-x-auto px-6 pb-4">
            {items.map((item) => (
              <Link
                key={item.id}
                href={type === 'releases' ? `/listen/${item.id}` : `/watch/${item.id}`}
                className="group flex-shrink-0"
              >
                {'type' in item && item.type !== 'single' && item.type !== 'ep' && item.type !== 'album' && item.type !== 'mixtape' ? (
                  // Video card
                  <VideoCard video={item as Video} />
                ) : (
                  // Release card
                  <ReleaseCard release={item as Release} />
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ReleaseCard({ release }: { release: Release }) {
  const coverArt = releaseCoverArt[release.id]
  
  return (
    <div className="w-40 sm:w-48 group cursor-pointer">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary transition-all duration-300 group-hover:ring-2 group-hover:ring-accent/50 group-hover:shadow-lg-dark">
        {/* Cover art */}
        {coverArt ? (
          <Image
            src={coverArt}
            alt={`${release.title} cover art`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="192px"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-secondary/80">
            <Music className="h-12 w-12 text-muted-foreground/15" />
          </div>
        )}
        
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/40">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground/0 shadow-md-dark transition-all duration-300 group-hover:bg-foreground group-hover:shadow-lg">
            <Play className="h-5 w-5 translate-x-0.5 text-foreground opacity-0 transition-all duration-300 group-hover:text-background group-hover:opacity-100" fill="currentColor" />
          </div>
        </div>
      </div>
      
      <div className="mt-4">
        <h4 className="truncate font-semibold text-sm text-foreground transition-colors duration-200 group-hover:text-accent">
          {release.title}
        </h4>
        <p className="mt-1.5 truncate text-xs capitalize text-muted-foreground/70">
          {release.type}
        </p>
      </div>
    </div>
  )
}

function VideoCard({ video }: { video: Video }) {
  const thumbnail = videoThumbnails[video.id]
  
  return (
    <div className="w-64 sm:w-72 group cursor-pointer">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-secondary transition-all duration-300 group-hover:ring-2 group-hover:ring-accent/50 group-hover:shadow-lg-dark">
        {/* Video thumbnail */}
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="288px"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-secondary/80">
            <VideoIcon className="h-10 w-10 text-muted-foreground/15" />
          </div>
        )}
        
        {/* Duration */}
        <div className="absolute right-3 bottom-3 rounded-lg bg-black/80 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-white">
          {formatDuration(video.duration)}
        </div>
        
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/40">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:bg-white/20">
            <Play className="h-5 w-5 translate-x-0.5 text-white transition-all" fill="currentColor" />
          </div>
        </div>
      </div>
      
      <div className="mt-4">
        <h4 className="truncate font-semibold text-sm text-foreground transition-colors duration-200 group-hover:text-accent">
          {video.title}
        </h4>
        <p className="mt-1.5 truncate text-xs capitalize text-muted-foreground/70">
          {video.type.replace('_', ' ')}
        </p>
      </div>
    </div>
  )
}
