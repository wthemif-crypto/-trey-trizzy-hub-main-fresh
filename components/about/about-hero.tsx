'use client'

import Image from 'next/image'
import type { Artist } from '@/types'
import { MapPin } from 'lucide-react'

interface AboutHeroProps {
  artist: Artist
}

export function AboutHero({ artist }: AboutHeroProps) {
  return (
    <section className="relative min-h-[60vh] pt-16 md:pt-0">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9316-yKeMOHzZYixYHOGEVuEWQRcwT2QkO1.jpeg"
          alt="Trey Trizzy - desert editorial portrait"
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
      </div>

      {/* Content */}
      <div className="relative flex min-h-[60vh] items-end pb-12 md:pb-16">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="flex flex-col items-center text-center md:flex-row md:items-end md:text-left">
            {/* Profile Image */}
            <div className="relative mb-6 md:mb-0 md:mr-8">
              <div className="h-40 w-40 overflow-hidden rounded-full bg-secondary/80 shadow-2xl ring-4 ring-background md:h-48 md:w-48">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_23-03-2026-18-31-14-BqJnorHShoN1ySQKNNBXhpLScXCAg7.jpeg"
                  alt="Trey Trizzy portrait"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 160px, 192px"
                />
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
