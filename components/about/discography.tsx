'use client'

import Link from 'next/link'
import type { Release } from '@/types'
import { Music } from 'lucide-react'
import { SectionHeader } from '@/components/ui/section-header'

interface DiscographyProps {
  releases: Release[]
}

export function Discography({ releases }: DiscographyProps) {
  const sortedReleases = [...releases].sort(
    (a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
  )

  return (
    <section className="px-6 py-16 md:py-24 bg-secondary/20">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Discography"
          subtitle="Releases"
          action={{ label: 'View All', href: '/listen' }}
        />
        
        <div className="mt-8 md:mt-12">
          {releases.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {sortedReleases.slice(0, 8).map((release) => (
                <Link
                  key={release.id}
                  href={`/listen/${release.id}`}
                  className="group flex items-center gap-4 rounded-xl bg-background/50 p-4 transition-all hover:bg-background"
                >
                  <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
                    <Music className="h-6 w-6 text-muted-foreground/30" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-medium transition-colors group-hover:text-accent">
                      {release.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {new Date(release.releaseDate).getFullYear()} | {release.type.toUpperCase()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/50 py-16 text-center">
              <Music className="mb-4 h-12 w-12 text-muted-foreground/30" />
              <p className="text-muted-foreground">Catalog updates land here as the discography grows.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

