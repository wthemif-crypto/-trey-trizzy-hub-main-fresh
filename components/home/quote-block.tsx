'use client'

import { artist } from '@/lib/data'
import { Quote } from 'lucide-react'

export function QuoteBlock() {
  const quote = artist.pressKit?.pressQuotes?.[0]

  if (!quote) {
    return (
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 ring-1 ring-accent/30">
              <Quote className="h-6 w-6 text-accent/80" />
            </div>
          </div>
          <blockquote className="font-serif text-3xl font-bold italic leading-relaxed text-balance sm:text-4xl md:text-5xl lg:text-6xl">
            &ldquo;<span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">Music is the language of the soul. Every beat, every word, every silence speaks.</span>&rdquo;
          </blockquote>
          <cite className="mt-8 block text-xs font-semibold uppercase tracking-widest text-muted-foreground/70 not-italic">
            — {artist.stageName}
          </cite>
        </div>
      </section>
    )
  }

  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 ring-1 ring-accent/30">
            <Quote className="h-6 w-6 text-accent/80" />
          </div>
        </div>
        <blockquote className="font-serif text-3xl font-bold italic leading-relaxed text-balance sm:text-4xl md:text-5xl lg:text-6xl">
          &ldquo;<span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">{quote.quote}</span>&rdquo;
        </blockquote>
        <cite className="mt-8 block text-xs font-semibold uppercase tracking-widest text-muted-foreground/70 not-italic">
          — {quote.source}
        </cite>
      </div>
    </section>
  )
}
