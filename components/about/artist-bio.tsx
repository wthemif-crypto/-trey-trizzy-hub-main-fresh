'use client'

import type { Artist } from '@/types'
import { SectionHeader } from '@/components/ui/section-header'

interface ArtistBioProps {
  artist: Artist
}

export function ArtistBio({ artist }: ArtistBioProps) {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="The Story"
          subtitle="About"
        />
        
        <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-2 lg:gap-16">
          <div className="prose prose-invert max-w-none">
            {artist.bio.split('\n\n').map((paragraph, i) => (
              <p key={i} className="text-lg text-foreground/80 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          
          <div className="space-y-8">
            {/* Quick facts or timeline could go here */}
            <div className="rounded-2xl bg-secondary/30 p-6">
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                For the Day Ones
              </h3>
              <p className="mt-4 font-serif text-xl font-bold italic">
                &ldquo;Every fan who&apos;s been here from the start holds a special place. This journey wouldn&apos;t be possible without you.&rdquo;
              </p>
            </div>
            
            <div className="rounded-2xl bg-secondary/30 p-6">
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                The Mission
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Creating music that speaks to the soul. No filters, no pretense—just authentic expression through sound.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
