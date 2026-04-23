import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Mail, Play, Sparkles } from 'lucide-react'
import { Footer } from '@/components/layout/footer'
import { InternalLinkCluster } from '@/components/site/internal-link-cluster'
import { LatestHeroVideo } from '@/components/latest/latest-hero-video'
import { BreadcrumbJsonLd } from '@/components/seo/breadcrumb-json-ld'
import { Button } from '@/components/ui/button'
import { PlatformLogo } from '@/components/ui/platform-logo'
import { SurpriseDropAd } from '@/components/ui/surprise-drop-ad'
import { latestCampaign } from '@/lib/latest-campaign'
import { absoluteUrl } from '@/lib/site-config'
import { getLatestIntroContext } from '@/lib/campaign-timing'

export const metadata: Metadata = {
  title: `"${latestCampaign.title}" | Latest`,
  description:
    'The current Trey Trizzy campaign page for "Oh My," featuring the latest single, visuals, official links, press-ready notes, and next-release details.',
  alternates: {
    canonical: '/latest',
  },
  openGraph: {
    title: `"${latestCampaign.title}" | Latest`,
    description:
      'The current Trey Trizzy campaign page for "Oh My," featuring the latest single, visuals, official links, press-ready notes, and next-release details.',
    url: absoluteUrl('/latest'),
    images: [
      {
        url: absoluteUrl(latestCampaign.heroArt),
        alt: `${latestCampaign.title} cover art`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `"${latestCampaign.title}" | Latest`,
    description:
      'The current Trey Trizzy campaign page for "Oh My," featuring the latest single, visuals, official links, press-ready notes, and next-release details.',
    images: [absoluteUrl(latestCampaign.heroArt)],
  },
}

export default function LatestPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Latest', path: '/latest' }]} />

      <LatestHeroVideo />

      <div className="relative overflow-hidden pb-16 md:pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.08),_transparent_35%),radial-gradient(circle_at_80%_20%,_rgba(255,0,51,0.14),_transparent_30%),linear-gradient(180deg,_rgba(255,255,255,0.02),_transparent)]" />
        <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-accent/10 to-transparent" />

        <section className="relative mx-auto max-w-7xl px-6 pb-16 md:pb-20">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-accent/90">
                {latestCampaign.eyebrow}
              </p>
              <h1 className="mt-5 font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
                {latestCampaign.pageTitle}
              </h1>
              <p className="mt-4 text-2xl font-semibold text-foreground/90 md:text-3xl">
                {latestCampaign.title}
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground/85 md:text-xl">
                {latestCampaign.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {latestCampaign.heroHighlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-foreground/80"
                  >
                    {highlight}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-foreground px-7 text-background transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
                >
                  <Link href={latestCampaign.featuredVideo.href}>
                    <Play className="mr-2 h-5 w-5" fill="currentColor" />
                    Watch the video
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/15 bg-white/5 px-7 transition-all duration-300 hover:bg-white/10"
                >
                  <a
                    href={latestCampaign.officialLinks[1].href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <PlatformLogo platform="spotify" brand className="mr-2 h-5 w-5" />
                    Stream "Oh My"
                  </a>
                </Button>
              </div>

              <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                <Mail className="h-4 w-4 text-accent/70" />
                <span className="text-sm text-muted-foreground">Press/Contact:</span>
                <a
                  href={`mailto:${latestCampaign.contact.email}`}
                  className="text-sm font-medium text-foreground/80 hover:text-accent transition-colors"
                >
                  {latestCampaign.contact.email}
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/20">
                <div className="grid gap-0 md:grid-cols-[0.92fr_1.08fr]">
                  <div className="relative aspect-square">
                    <Image
                      src={latestCampaign.heroArt}
                      alt={`${latestCampaign.title} cover art`}
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 md:p-7">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent/80">
                        Lead Single
                      </p>
                      <h2 className="mt-3 font-serif text-3xl font-bold italic text-balance">
                        {latestCampaign.title}
                      </h2>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground/85">
                        The latest single. Stream it now on all platforms.
                      </p>
                    </div>

                    <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                          Genre
                        </p>
                        <p className="mt-2 font-semibold text-foreground/90">Trap R&B</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                          Base
                        </p>
                        <p className="mt-2 font-semibold text-foreground/90">Memphis, TN</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/10 md:grid-cols-[88px_1fr] md:p-6">
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src={latestCampaign.nextRelease.image}
                    alt={`${latestCampaign.nextRelease.title} cover art`}
                    fill
                    className="object-cover"
                    sizes="88px"
                  />
                </div>
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
                    <Sparkles className="h-3.5 w-3.5" />
                    Next Release
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">{latestCampaign.nextRelease.title}</h3>
                  <p className="mt-1 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                    {latestCampaign.nextRelease.type} | {latestCampaign.nextRelease.releaseDate}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground/85">
                    {latestCampaign.nextRelease.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="px-6 pb-10 md:pb-14">
        <div className="mx-auto max-w-7xl">
          <SurpriseDropAd />
        </div>
      </section>

      <section className="py-14 md:py-18">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-white/10 bg-secondary/40 p-8 shadow-xl shadow-black/10 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
              About the Artist
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold italic text-balance md:text-5xl">
              The story behind the music.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/90">
              {latestCampaign.overview.lead}
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground/85">
              {latestCampaign.overview.body}
            </p>
            <blockquote className="mt-8 rounded-[1.5rem] border border-accent/20 bg-accent/10 p-6 font-serif text-2xl italic leading-relaxed text-accent/90">
              "{latestCampaign.overview.quote}"
            </blockquote>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/10 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
              Release Snapshot
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {latestCampaign.snapshot.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-3 text-lg font-semibold leading-snug text-foreground/90">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/10 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
              About This Release
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold italic text-balance md:text-5xl">
              What makes it different.
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {latestCampaign.pressAngles.map((angle) => (
                <div
                  key={angle.title}
                  className="rounded-[1.5rem] border border-white/10 bg-secondary/40 p-5"
                >
                  <h3 className="text-lg font-semibold text-foreground/90">{angle.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground/85">
                    {angle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-secondary/40 p-8 shadow-xl shadow-black/10 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
              Stream It
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold italic text-balance md:text-5xl">
              Listen on your platform.
            </h2>
            <div className="mt-8 space-y-3">
              {latestCampaign.officialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-[1.5rem] border border-white/10 bg-black/20 p-4 transition-all duration-300 hover:border-accent/40 hover:bg-accent/10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5">
                    <PlatformLogo platform={link.platform} brand className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-foreground/90">{link.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground/80">{link.description}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="press-images" className="py-14 md:py-18">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
              Photos
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold italic text-balance md:text-5xl">
              The visuals.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground/85">
              Recent photos from studio sessions, shoots, and around Memphis.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {latestCampaign.selectedImages.map((image) => (
              <article
                key={image.src}
                className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-xl shadow-black/10"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/90">
                    {image.label}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground/85">
                    {image.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-secondary/40 shadow-2xl shadow-black/15">
            <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative aspect-video lg:aspect-auto lg:min-h-[420px]">
                <Image
                  src={latestCampaign.featuredVideo.thumbnail}
                  alt={`${latestCampaign.title} official music video thumbnail`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-background/90" />
              </div>

              <div className="flex flex-col justify-center p-8 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
                  {latestCampaign.featuredVideo.heading}
                </p>
                <h2 className="mt-4 font-serif text-4xl font-bold italic text-balance md:text-5xl">
                  Watch the video.
                </h2>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground/85">
                  {latestCampaign.featuredVideo.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full bg-foreground px-7 text-background transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
                  >
                    <Link href={latestCampaign.featuredVideo.href}>
                      <Play className="mr-2 h-5 w-5" fill="currentColor" />
                      Watch inside the site
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-full border-white/15 bg-white/5 px-7 transition-all duration-300 hover:bg-white/10"
                  >
                    <a
                      href={latestCampaign.featuredVideo.externalHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <PlatformLogo platform="youtube" brand className="mr-2 h-5 w-5" />
                      Open on YouTube
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 pb-20 md:py-18 md:pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/10 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
              Contact
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold italic text-balance md:text-5xl">
              Get in touch.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground/85">
              For press, booking, or any other inquiries.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${latestCampaign.contact.email}`}
                className="flex items-center gap-4 rounded-[1.5rem] border border-white/10 bg-secondary/40 p-4 transition-all duration-300 hover:border-accent/40 hover:bg-accent/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground/90">Email the team</p>
                  <p className="mt-1 text-sm text-muted-foreground/80">
                    {latestCampaign.contact.email}
                  </p>
                </div>
              </a>

              <a
                href={latestCampaign.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-[1.5rem] border border-white/10 bg-secondary/40 p-4 transition-all duration-300 hover:border-accent/40 hover:bg-accent/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5">
                  <PlatformLogo platform="website" className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground/90">Visit the official site</p>
                  <p className="mt-1 text-sm text-muted-foreground/80">
                    www.treytrizzy.com for releases, visuals, and updates.
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-secondary/40 shadow-xl shadow-black/10">
            <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
              <div className="relative aspect-square">
                <Image
                  src={latestCampaign.nextRelease.image}
                  alt={`${latestCampaign.nextRelease.title} cover art`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent/90">
                  Next Up
                </p>
                <h2 className="mt-4 font-serif text-4xl font-bold italic text-balance md:text-5xl">
                  {latestCampaign.nextRelease.title}
                </h2>
                <p className="mt-2 text-sm uppercase tracking-[0.24em] text-muted-foreground">
                  {latestCampaign.nextRelease.type} | {latestCampaign.nextRelease.releaseDate}
                </p>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground/85">
                  {latestCampaign.nextRelease.description}
                </p>
                <div className="mt-8 rounded-[1.5rem] border border-gold/20 bg-gold/10 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                    Rollout note
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                    "Oh My" functions as the opening move, while {latestCampaign.nextRelease.title}{' '}
                    gives the broader campaign room to expand on April 23, 2026.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InternalLinkCluster
        eyebrow="Where Next"
        title="Follow the latest moment into the full Trey Trizzy world."
        description={getLatestIntroContext()}
        items={[
          {
            eyebrow: 'Listen now',
            title: 'Stream "Oh My"',
            description: 'Move from the campaign page into the official music and keep the current release in rotation.',
            href: '/listen',
          },
          {
            eyebrow: 'Watch the visual',
            title: 'See the official video',
            description: 'Watch the visual that carries this release deeper into the current rollout.',
            href: latestCampaign.featuredVideo.href,
          },
          {
            eyebrow: 'Join Fan Access',
            title: 'Get the next release first',
            description: 'Enter the direct line for early music, exclusive drops, and future rollout access.',
            href: '/fan-access',
          },
        ]}
      />

      <Footer />
    </>
  )
}
