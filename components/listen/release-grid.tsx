'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Release, Track } from '@/types'
import { Play } from 'lucide-react'
import { formatDuration } from '@/lib/data'

// Map release IDs to cover art images
const releaseCoverArt: Record<string, string> = {
  '1': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9193-b43V6f81tmjPLzZAxZQ9sTrZ6Ga8yu.jpeg', // Consultation cover
  '2': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_02-04-2026-10-47-19-2LVM57VIqnUKlJrzXt9okVc0cpbSTI.jpeg', // Need Somebody cover
  '3': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_22-03-2026-18-49-12-ZUovfvU28QQ9tXRckXbVfTLqw2Zt8G.jpeg', // Golden Hour - pyramid shot
  '4': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/XqoRwnuU-zidIyl7T4YBHshjCF7aZsiBZKo1Krk.jpeg', // Grandma's
}

interface ReleaseGridProps {
  releases: (Release & { tracks: Track[] })[]
}

export function ReleaseGrid({ releases }: ReleaseGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {releases.map((release) => (
        <ReleaseCard key={release.id} release={release} />
      ))}
    </div>
  )
}

function ReleaseCard({ release }: { release: Release & { tracks: Track[] } }) {
  const totalDuration = release.tracks.reduce((acc, t) => acc + t.duration, 0)
  const releaseYear = new Date(release.releaseDate).getFullYear()
  const coverArt = releaseCoverArt[release.id]

  return (
    <Link href={`/listen/${release.id}`} className="group">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-secondary transition-all group-hover:ring-2 group-hover:ring-accent/50">
        {/* Cover art */}
        {coverArt && (
          <Image
            src={coverArt}
            alt={`${release.title} cover art`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        )}
        
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all group-hover:bg-black/40">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-foreground opacity-0 shadow-lg transition-all group-hover:opacity-100 group-hover:scale-100 scale-90">
            <Play className="h-6 w-6 translate-x-0.5 text-background" fill="currentColor" />
          </div>
        </div>

        {/* Type badge */}
        <div className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium capitalize text-white backdrop-blur-sm">
          {release.type}
        </div>

        {/* Featured badge */}
        {release.isFeatured && (
          <div className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
            Featured
          </div>
        )}
      </div>
      
      <div className="mt-4">
        <h3 className="font-semibold transition-colors group-hover:text-accent line-clamp-1">
          {release.title}
        </h3>
        <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
          <span>{releaseYear}</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
          <span>{release.tracks.length} tracks</span>
          {totalDuration > 0 && (
            <>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
              <span>{formatDuration(totalDuration)}</span>
            </>
          )}
        </div>
      </div>
    </Link>
  )
}
