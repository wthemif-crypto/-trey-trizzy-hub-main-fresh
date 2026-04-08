import Link from 'next/link'
import Image from 'next/image'
import { getFeaturedRelease } from '@/lib/data'
import { Music, ExternalLink, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'

// Map release IDs to cover art images
const releaseCoverArt: Record<string, string> = {
  '1': '/images/oh-my-cover.jpeg',
  '2': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_02-04-2026-10-47-19-2LVM57VIqnUKlJrzXt9okVc0cpbSTI.jpeg',
  '3': 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_22-03-2026-18-49-12-ZUovfvU28QQ9tXRckXbVfTLqw2Zt8G.jpeg',
}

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
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Latest Release"
          subtitle="Out Now"
        />
        
        <div className="mt-10 overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/60 to-secondary/20 md:mt-14 shadow-xl-dark">
          <div className="flex flex-col md:flex-row md:items-center">
            {/* Album Art */}
            <div className="relative aspect-square w-full md:w-5/12 lg:w-2/5">
              {releaseCoverArt[release.id] ? (
                <Image
                  src={releaseCoverArt[release.id]}
                  alt={release.id === '1' ? 'Oh My single cover by Trey Trizzy' : `${release.title} cover art`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-secondary">
                  <Music className="h-24 w-24 text-muted-foreground/10" />
                </div>
              )}
              {/* Overlay play button on hover */}
              <Link
                href={`/listen/${release.id}`}
                className="group absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 hover:bg-black/50"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-foreground/0 shadow-lg-dark transition-all duration-300 group-hover:bg-foreground group-hover:shadow-lg">
                  <Play className="h-8 w-8 translate-x-0.5 text-foreground opacity-0 transition-all duration-300 group-hover:text-background group-hover:opacity-100" fill="currentColor" />
                </div>
              </Link>
            </div>

            {/* Info */}
            <div className="flex flex-1 flex-col justify-center p-8 md:p-14 lg:p-16">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent/90 glow-text">
                {release.type}
              </span>
              <h3 className="mt-3 font-serif text-4xl font-bold italic leading-tight sm:text-5xl md:text-6xl text-balance">
                {release.title}
              </h3>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground/90">
                {release.description}
              </p>
              
              {release.mood && release.mood.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {release.mood.map((m) => (
                    <span
                      key={m}
                      className="rounded-full bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent/80 border border-accent/20"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                {release.streamingLinks.spotify && (
                  <Button 
                    asChild 
                    className="group rounded-full bg-[#1DB954] px-6 py-3 text-white font-semibold transition-all duration-300 hover:bg-[#1ed760] hover:shadow-lg-dark hover:scale-105 active:scale-95"
                  >
                    <a 
                      href={release.streamingLinks.spotify} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <Play className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" fill="currentColor" />
                      Listen on Spotify
                    </a>
                  </Button>
                )}
                {release.streamingLinks.amazonMusic && (
                  <Button 
                    asChild 
                    variant="outline"
                    className="group rounded-full border-accent/40 bg-accent/5 px-6 py-3 font-semibold text-foreground transition-all duration-300 hover:bg-accent/15 hover:shadow-md-dark hover:scale-105 active:scale-95"
                  >
                    <a 
                      href={release.streamingLinks.amazonMusic} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                      Amazon Music
                    </a>
                  </Button>
                )}
                {release.streamingLinks.youtube && (
                  <Button 
                    asChild 
                    variant="outline"
                    className="group rounded-full border-accent/40 bg-accent/5 px-6 py-3 font-semibold text-foreground transition-all duration-300 hover:bg-accent/15 hover:shadow-md-dark hover:scale-105 active:scale-95"
                  >
                    <a 
                      href={release.streamingLinks.youtube} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                      YouTube
                    </a>
                  </Button>
                )}
                {release.streamingLinks.bandlab && (
                  <Button 
                    asChild 
                    variant="outline"
                    className="group rounded-full border-accent/40 bg-accent/5 px-6 py-3 font-semibold text-foreground transition-all duration-300 hover:bg-accent/15 hover:shadow-md-dark hover:scale-105 active:scale-95"
                  >
                    <a 
                      href={release.streamingLinks.bandlab} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                      BandLab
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
