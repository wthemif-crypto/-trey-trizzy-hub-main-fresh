import Link from 'next/link'
import { ArrowRight, Headphones, Newspaper, Video } from 'lucide-react'
import { latestCampaign } from '@/lib/latest-campaign'
import { getFeaturedRelease } from '@/lib/data'

interface StartHereSectionProps {
  featuredReleaseTitle?: string
}

export function StartHereSection({
  featuredReleaseTitle = 'the latest release',
}: StartHereSectionProps) {
  const featuredRelease = getFeaturedRelease()
  const releaseLabel = featuredRelease?.title ?? featuredReleaseTitle
  const musicHref = featuredRelease ? `/listen/${featuredRelease.id}` : '/listen'
  const videoHref = latestCampaign.featuredVideo.href ?? '/watch'
  const storyHref = '/latest'

  const cards = [
    {
      title: `Hear ${releaseLabel}`,
      description: 'Start with the latest track.',
      href: musicHref,
      icon: Headphones,
    },
    {
      title: 'Watch the video',
      description: 'See the official visual.',
      href: videoHref,
      icon: Video,
    },
    {
      title: 'Get the story',
      description: 'Learn what this release is about.',
      href: storyHref,
      icon: Newspaper,
    },
  ]

  return (
    <section className="px-6 py-14 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-secondary/60 via-background to-background p-8 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent/90">
                New here?
              </span>

              <h2 className="font-serif text-4xl font-bold italic leading-tight text-balance sm:text-5xl">
                Start here.
              </h2>

              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground/80 md:text-lg">
                Three ways to get into the music. Listen first, watch the video, then read the 
                full story.
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                {cards.map((item, index) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group rounded-[1.5rem] border border-white/10 bg-background/60 p-5 transition duration-300 hover:border-accent/40 hover:bg-accent/5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent/90">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground/80">
                          Step {index + 1}
                        </p>
                        <h3 className="mt-3 text-lg font-semibold text-foreground">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground/75">
                      {item.description}
                    </p>
                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-accent transition-all duration-300 group-hover:translate-x-1">
                      <span>Go there</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/latest"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-all duration-300 hover:translate-x-1"
                >
                  See the full story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-background/70 p-8 shadow-lg shadow-black/10">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/90">
                Want more?
              </p>
              <h3 className="mt-4 text-3xl font-semibold text-foreground">
                Join Fan Access for free.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground/80">
                Get exclusive tracks, early releases, and updates before anyone else. Free to 
                join, no strings attached.
              </p>

              <div className="mt-6 space-y-3 text-sm text-muted-foreground/80">
                <div className="rounded-3xl border border-white/10 bg-secondary/10 px-4 py-3">
                  <span className="font-semibold text-foreground">Hear new music first</span>
                </div>
                <div className="rounded-3xl border border-white/10 bg-secondary/10 px-4 py-3">
                  <span className="font-semibold text-foreground">Exclusive downloads</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
