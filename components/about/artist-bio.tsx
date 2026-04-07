'use client'

import Image from 'next/image'
import type { Artist } from '@/types'
import { SectionHeader } from '@/components/ui/section-header'

interface ArtistBioProps {
  artist: Artist
}

const artistPhotos = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_22-03-2026-18-49-12-ZUovfvU28QQ9tXRckXbVfTLqw2Zt8G.jpeg',
    alt: 'Trey Trizzy on pyramid at sunset',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_22-03-2026-18-55-18-kRB8X8mCH33RKSHxUQN9rK8rbT9TJ6.jpeg',
    alt: 'Trey Trizzy cityscape portrait',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9244.png-exErsXyvGUMv9bn2JKPPTnDjAiZmfE.jpeg',
    alt: 'Trey Trizzy garden editorial',
  },
]

export function ArtistBio({ artist }: ArtistBioProps) {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="The Story"
          subtitle="About"
        />
        
        {/* Photo Gallery */}
        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3">
          {artistPhotos.map((photo, i) => (
            <div 
              key={i} 
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-secondary"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
            </div>
          ))}
        </div>
        
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-16">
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
