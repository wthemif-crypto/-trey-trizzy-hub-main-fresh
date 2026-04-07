'use client'

import Link from 'next/link'
import { getFeaturedRelease } from '@/lib/data'
import { Music, ExternalLink, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'

export function FeaturedRelease() {
  const release = getFeaturedRelease()

  if (!release) {
    return (
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="Latest Release"
            subtitle="Coming Soon"
          />
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/50 bg-secondary/20 py-20 text-center">
            <Music className="mb-4 h-12 w-12 text-muted-foreground/30" />
            <p className="text-muted-foreground">New music dropping soon</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Latest Release"
          subtitle="Out Now"
        />
        
        <div className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/50 to-secondary/20 md:mt-12">
          <div className="flex flex-col md:flex-row md:items-center">
            {/* Album Art */}
            <div className="relative aspect-square w-full md:w-1/2 lg:w-2/5">
              <div className="absolute inset-0 flex items-center justify-center bg-secondary">
                <Music className="h-24 w-24 text-muted-foreground/20" />
              </div>
              {/* Overlay play button on hover */}
              <Link
                href={`/listen/${release.id}`}
                className="group absolute inset-0 flex items-center justify-center bg-black/0 transition-all hover:bg-black/40"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-foreground/0 transition-all group-hover:bg-foreground">
                  <Play className="h-8 w-8 translate-x-0.5 text-foreground opacity-0 transition-all group-hover:text-background group-hover:opacity-100" fill="currentColor" />
                </div>
              </Link>
            </div>

            {/* Info */}
            <div className="flex flex-1 flex-col justify-center p-8 md:p-12">
              <span className="text-xs font-medium uppercase tracking-wider text-accent">
                {release.type}
              </span>
              <h3 className="mt-2 font-serif text-3xl font-bold italic sm:text-4xl md:text-5xl">
                {release.title}
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {release.description}
              </p>
              
              {release.mood && release.mood.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {release.mood.map((m) => (
                    <span
                      key={m}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Button 
                  asChild 
                  className="rounded-full bg-foreground px-6 text-background hover:bg-foreground/90"
                >
                  <Link href={`/listen/${release.id}`}>
                    <Play className="mr-2 h-4 w-4" fill="currentColor" />
                    Play
                  </Link>
                </Button>
                {release.streamingLinks.spotify && (
                  <Button 
                    asChild 
                    variant="outline"
                    className="rounded-full border-border/50"
                  >
                    <a 
                      href={release.streamingLinks.spotify} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Stream
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
