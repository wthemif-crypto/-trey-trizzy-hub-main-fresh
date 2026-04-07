'use client'

import { artist } from '@/lib/data'
import { Quote } from 'lucide-react'

export function QuoteBlock() {
  const quote = artist.pressKit?.pressQuotes?.[0]

  if (!quote) {
    return (
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <Quote className="mx-auto mb-6 h-10 w-10 text-accent/40" />
          <blockquote className="font-serif text-2xl font-medium italic leading-relaxed text-foreground/80 sm:text-3xl md:text-4xl text-balance">
            &ldquo;Music is the language of the soul. Every beat, every word, every silence speaks.&rdquo;
          </blockquote>
          <cite className="mt-6 block text-sm font-medium uppercase tracking-wider text-muted-foreground not-italic">
            — {artist.stageName}
          </cite>
        </div>
      </section>
    )
  }

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <Quote className="mx-auto mb-6 h-10 w-10 text-accent/40" />
        <blockquote className="font-serif text-2xl font-medium italic leading-relaxed text-foreground/80 sm:text-3xl md:text-4xl text-balance">
          &ldquo;{quote.quote}&rdquo;
        </blockquote>
        <cite className="mt-6 block text-sm font-medium uppercase tracking-wider text-muted-foreground not-italic">
          — {quote.source}
        </cite>
      </div>
    </section>
  )
}
