import Link from 'next/link'

type MobileStickyCtaProps = {
  primaryHref: string
  secondaryHref: string
}

export function MobileStickyCta({
  primaryHref,
  secondaryHref,
}: MobileStickyCtaProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 z-40 px-4 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:hidden" style={{ bottom: 0 }}>
      <div className="pointer-events-auto mx-auto max-w-md rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(9,10,15,0.92),rgba(7,7,12,0.98))] px-3 py-3 shadow-[0_18px_48px_rgba(0,0,0,0.32)] backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Link
            href={primaryHref}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-all duration-300 active:scale-[0.98]"
          >
            Join Free
          </Link>
          <Link
            href={secondaryHref}
            className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/80 underline decoration-accent/35 underline-offset-4"
          >
            Stream “Oh My”
          </Link>
        </div>
      </div>
    </div>
  )
}
