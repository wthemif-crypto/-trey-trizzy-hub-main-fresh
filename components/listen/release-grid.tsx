'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Release } from '@/types'
import { Play, Music } from 'lucide-react'
import { RELEASE_COVER_ART } from '@/lib/data'
import {
  formatReleaseDateLabel,
  formatRuntimeLabel,
  formatTrackCount,
} from '@/lib/content-metadata'

interface ReleaseGridProps {
  releases: Release[]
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

function ReleaseCard({ release }: { release: Release }) {
  const tracks = Array.isArray(release.tracks) ? release.tracks : []
  const totalDuration = tracks.reduce((acc, t) => {
    const duration = Number(t?.duration)
    return acc + (Number.isFinite(duration) ? duration : 0)
  }, 0)

  const coverArt = release.coverArtUrl ?? RELEASE_COVER_ART[release.id]

  return (
    <Link href={`/listen/${release.id}`} className="group">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-secondary transition-all group-hover:ring-2 group-hover:ring-accent/50">
        {coverArt ? (
          <Image
            src={coverArt}
            alt={`${release.title} single cover by Trey Trizzy`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-secondary/80">
            <Music className="h-16 w-16 text-muted-foreground/15" />
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all group-hover:bg-black/40">
          <div className="flex h-14 w-14 scale-90 items-center justify-center rounded-full bg-foreground opacity-0 shadow-lg transition-all group-hover:scale-100 group-hover:opacity-100">
            <Play className="h-6 w-6 translate-x-0.5 text-background" fill="currentColor" />
          </div>
        </div>

        <div className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium capitalize text-white backdrop-blur-sm">
          {release.type}
        </div>

        {release.isFeatured && (
          <div className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
            Featured
          </div>
        )}
      </div>

      <div className="mt-4">
        <h3 className="line-clamp-1 font-semibold transition-colors group-hover:text-accent">
          {release.title}
        </h3>

        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>{formatReleaseDateLabel(release.releaseDate, 'short')}</span>

          {tracks.length > 0 && (
            <>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
              <span>{formatTrackCount(tracks.length)}</span>
            </>
          )}

          {totalDuration > 0 && (
            <>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
              <span>{formatRuntimeLabel(totalDuration)}</span>
            </>
          )}
        </div>
      </div>
    </Link>
  )
}
