'use client'

import type { Artist } from '@/types'
import { Download, FileText, Image, Quote } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'

interface PressKitProps {
  artist: Artist
}

export function PressKit({ artist }: PressKitProps) {
  const hasQuotes = artist.pressKit?.pressQuotes && artist.pressKit.pressQuotes.length > 0

  return (
    <section id="press" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Press Kit"
          subtitle="For Media"
        />
        
        <div className="mt-8 md:mt-12">
          {/* Download cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center justify-between rounded-xl bg-secondary/30 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium">Artist Bio</h3>
                  <p className="text-sm text-muted-foreground">PDF document</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-full">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-secondary/30 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                  <Image className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium">Press Photos</h3>
                  <p className="text-sm text-muted-foreground">High-res images</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-full">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-secondary/30 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium">Tech Rider</h3>
                  <p className="text-sm text-muted-foreground">Performance specs</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-full">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
          </div>

          {/* Press quotes */}
          {hasQuotes && (
            <div className="mt-12">
              <h3 className="mb-6 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                Press Quotes
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {artist.pressKit?.pressQuotes.map((quote, i) => (
                  <div key={i} className="rounded-xl bg-secondary/30 p-6">
                    <Quote className="mb-4 h-6 w-6 text-accent/40" />
                    <blockquote className="font-serif text-lg italic">
                      &ldquo;{quote.quote}&rdquo;
                    </blockquote>
                    <cite className="mt-4 block text-sm text-muted-foreground not-italic">
                      — {quote.source}
                    </cite>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
