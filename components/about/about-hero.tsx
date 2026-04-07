'use client'

import type { Artist } from '@/types'
import { User, MapPin } from 'lucide-react'

interface AboutHeroProps {
  artist: Artist
}

export function AboutHero({ artist }: AboutHeroProps) {
  return (
    <section className="relative min-h-[60vh] pt-16 md:pt-0">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary">
        <div className="absolute inset-0 flex items-center justify-center">
          <User className="h-48 w-48 text-muted-foreground/5" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative flex min-h-[60vh] items-end pb-12 md:pb-16">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="flex flex-col items-center text-center md:flex-row md:items-end md:text-left">
            {/* Profile Image */}
            <div className="relative mb-6 md:mb-0 md:mr-8">
              <div className="h-40 w-40 overflow-hidden rounded-full bg-secondary/80 shadow-2xl ring-4 ring-background md:h-48 md:w-48">
                <div className="flex h-full items-center justify-center">
                  <User className="h-20 w-20 text-muted-foreground/30" />
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="font-serif text-4xl font-bold italic sm:text-5xl md:text-6xl">
                {artist.stageName}
              </h1>
              
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-muted-foreground md:justify-start">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{artist.location}</span>
                </div>
                <span className="hidden h-1 w-1 rounded-full bg-muted-foreground/50 md:block" />
                <div className="flex flex-wrap items-center gap-2">
                  {artist.genres.map((genre, i) => (
                    <span key={genre}>
                      {genre}{i < artist.genres.length - 1 ? ' /' : ''}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground md:mx-0">
                {artist.shortBio}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
