import Link from 'next/link'
import { ArrowRight, Disc3, Gift, PlayCircle, Video } from 'lucide-react'

type HomeProofStripProps = {
  featuredReleaseTitle: string
  releaseHref: string
  releaseCount: number
  videoCount: number
  featuredCampaignTitle: string
}

export function HomeProofStrip({
  featuredReleaseTitle,
  releaseHref,
  releaseCount,
  videoCount,
  featuredCampaignTitle,
}: HomeProofStripProps) {
  const items = [
    {
      label: 'Current focus',
      value: featuredReleaseTitle,
      detail: 'The record leading the moment right now.',
      icon: PlayCircle,
      href: releaseHref,
      cta: 'Stream now',
    },
    {
      label: 'Official music',
      value: `${releaseCount} releases`,
      detail: 'A crawlable catalog built around official Trey Trizzy music.',
      icon: Disc3,
      href: '/listen',
      cta: 'Open catalog',
    },
    {
      label: 'Official videos',
      value: `${videoCount} visuals`,
      detail: 'Watch the current era unfold across official Trey Trizzy videos.',
      icon: Video,
      href: '/watch',
      cta: 'Watch now',
    },
    {
      label: 'Featured campaign',
      value: featuredCampaignTitle,
      detail: 'The active campaign visitors should move through first.',
      icon: Gift,
      href: '/latest',
      cta: 'See campaign',
    },
  ]

  return (
    <section className="px-6 py-8 md:py-10">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,16,22,0.96),rgba(10,10,15,0.98))] p-4 shadow-[0_18px_48px_rgba(0,0,0,0.22)] md:p-5">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group rounded-[1.5rem] border border-white/8 bg-white/[0.03] px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:bg-accent/8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-accent">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {item.label}
                  </span>
                </div>

                <p className="mt-4 text-xl font-semibold tracking-[-0.03em] text-foreground">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground/80">
                  {item.detail}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent transition-all duration-300 group-hover:translate-x-1">
                  {item.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
