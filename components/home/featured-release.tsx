import Link from 'next/link'
import Image from 'next/image'
import { getFeaturedRelease, RELEASE_COVER_ART } from '@/lib/data'
import { formatReleaseDateLabel, formatRuntimeLabel } from '@/lib/content-metadata'
import { normalizeOhMyRelease } from '@/lib/oh-my'
import { Music, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PlatformLogo } from '@/components/ui/platform-logo'
import { SectionHeader } from '@/components/ui/section-header'

function safeUrl(url?: string) {
  if (!url) return null

  try {
    const parsed = new URL(url)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return url
    }
    return null
  } catch {
    return null
  }
}

export function FeaturedRelease() {
  const featuredRelease = getFeaturedRelease()
  const release = featuredRelease ? normalizeOhMyRelease(featuredRelease) : undefined

  if (!release) {
    return (
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="Latest Release"
            subtitle="On Deck"
          />
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/50 bg-secondary/20 py-20 text-center">
            <Music className="mb-4 h-12 w-12 text-muted-foreground/30" />
            <p className="text-muted-foreground">The next release appears here the moment it goes live.</p>
          </div>
        </div>
      </section>
    )
  }

  const streamingLinks = release.streamingLinks ?? {}

  const spotifyUrl = safeUrl(streamingLinks.spotify)
  const appleMusicUrl = safeUrl(streamingLinks.appleMusic)
  const totalDuration = release.tracks.reduce((sum, track) => sum + track.duration, 0)

  return (
    <section className="px-6 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title='Hear "Oh My"'
          subtitle="Latest single"
        />

        <div className="mt-10 overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/60 to-secondary/20 md:mt-14 shadow-xl-dark">
          <div className="featured-release-layout flex flex-col md:flex-row md:items-center">
            <div className="featured-release-art relative aspect-square w-full md:w-5/12 lg:w-2/5">
              {RELEASE_COVER_ART[release.id] ? (
                <Image
                  src={RELEASE_COVER_ART[release.id]}
                  alt={`${release.title} single cover by Trey Trizzy`}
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

              <Link
                href={`/listen/${release.id}`}
                className="group absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 hover:bg-black/50"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-foreground/0 shadow-lg-dark transition-all duration-300 group-hover:bg-foreground group-hover:shadow-lg">
                  <Play
                    className="h-8 w-8 translate-x-0.5 text-foreground opacity-0 transition-all duration-300 group-hover:text-background group-hover:opacity-100"
                    fill="currentColor"
                  />
                </div>
              </Link>
            </div>

            <div className="featured-release-copy flex flex-1 flex-col justify-center p-8 md:p-14 lg:p-16">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent/90 glow-text">
                {release.type}
              </span>

              <h3 className="mt-3 font-serif text-4xl font-bold italic leading-tight sm:text-5xl md:text-6xl text-balance">
                {release.title}
              </h3>

              <p className="mt-6 text-lg leading-relaxed text-muted-foreground/90">
                {release.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span>{formatReleaseDateLabel(release.releaseDate, 'long')}</span>
                {totalDuration > 0 && (
                  <>
                    <span className="h-1 w-1 self-center rounded-full bg-muted-foreground/40" />
                    <span>{formatRuntimeLabel(totalDuration)}</span>
                  </>
                )}
              </div>

              {release.mood && release.mood.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {release.mood.slice(0, 2).map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent/80"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  asChild
                  className="group rounded-full bg-foreground px-6 py-3 font-semibold text-background transition-all duration-300 hover:shadow-lg-dark hover:scale-105 active:scale-95"
                >
                  <Link href={`/listen/${release.id}`}>
                    <Play
                      className="mr-2 h-5 w-5 transition-transform group-hover:scale-110"
                      fill="currentColor"
                    />
                    Listen to {release.title}
                  </Link>
                </Button>

                {spotifyUrl && (
                  <Button
                    asChild
                    variant="outline"
                    className="group rounded-full border-accent/40 bg-accent/5 px-6 py-3 font-semibold text-foreground transition-all duration-300 hover:bg-accent/15 hover:shadow-md-dark hover:scale-105 active:scale-95"
                  >
                    <a href={spotifyUrl} target="_blank" rel="noopener noreferrer">
                      <PlatformLogo
                        platform="spotify"
                        brand
                        className="mr-2 h-5 w-5 transition-transform group-hover:scale-110"
                      />
                      Open on Spotify
                    </a>
                  </Button>
                )}

                {appleMusicUrl && (
                  <Button
                    asChild
                    variant="ghost"
                    className="rounded-full px-2 text-sm font-semibold text-foreground/75 hover:bg-transparent hover:text-foreground"
                  >
                    <a href={appleMusicUrl} target="_blank" rel="noopener noreferrer">
                      <PlatformLogo
                        platform="appleMusic"
                        brand
                        className="mr-2 h-4 w-4"
                      />
                      Apple Music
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
