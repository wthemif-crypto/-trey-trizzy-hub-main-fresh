import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Crown, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/layout/footer'
import { CONSULTATION_BOOK } from '@/lib/consultation-book'
import { CONSULTATION_RELEASE } from '@/lib/consultation-release'
import { getLookbookGreeting } from '@/lib/get-consultation-greeting'
import type { UserProfile } from '@/lib/get-display-name'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'The Consultation Lookbook | Trey Trizzy',
  description: `Experience the mapped Consultation lookbook on TreyTrizzy.com. ${CONSULTATION_RELEASE.siteFirstMessage}`,
}

export default async function TheConsultationLookbookPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const profile = user
    ? (
        await supabase
          .from('profiles')
          .select('username, display_name, full_name')
          .eq('id', user.id)
          .maybeSingle()
      ).data
    : null

  const userProfile: UserProfile = {
    user,
    profile: profile
      ? {
          username: profile.username,
          display_name: profile.display_name,
          full_name: profile.full_name,
        }
      : null,
  }

  const lookbookGreeting = getLookbookGreeting(userProfile)
  const isUnlocked = Boolean(user)

  const primaryHeroCta = isUnlocked
    ? {
        href: '#lookbook-grid',
        label: lookbookGreeting.primaryCtaLabel,
      }
    : {
        href: '/auth/sign-up',
        label: lookbookGreeting.primaryCtaLabel,
      }

  const secondaryHeroCta = isUnlocked
    ? {
        href: '/the-consultation/lyric-book',
        label: lookbookGreeting.secondaryCtaLabel,
      }
    : {
        href: '/the-consultation',
        label: lookbookGreeting.secondaryCtaLabel,
      }

  return (
    <>
      <div className="min-h-screen bg-background">
        <section className="relative overflow-hidden px-6 pb-14 pt-28 md:pb-18 md:pt-36">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(183,141,58,0.14),transparent_26%),linear-gradient(180deg,rgba(6,6,10,1),rgba(9,9,13,0.98)_48%,rgba(6,6,10,1))]" />
          <div className="mx-auto max-w-7xl">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                <Crown className="h-3.5 w-3.5" />
                {lookbookGreeting.eyebrow}
              </div>

              <h1 className="mt-6 font-serif text-5xl font-bold italic leading-[0.92] text-balance sm:text-6xl md:text-7xl">
                {lookbookGreeting.heading}
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-foreground/82">
                {lookbookGreeting.subtext}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="h-12 w-full rounded-full bg-gradient-to-r from-gold via-amber to-gold px-6 text-background sm:w-auto">
                  <Link href={primaryHeroCta.href}>{primaryHeroCta.label}</Link>
                </Button>
                <Button asChild variant="outline" className="h-12 w-full rounded-full border-gold/30 bg-gold/10 px-6 hover:bg-gold/15 sm:w-auto">
                  <Link href={secondaryHeroCta.href}>
                    {secondaryHeroCta.label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {!isUnlocked ? (
          <section className="px-6 pb-2">
            <div className="mx-auto max-w-7xl rounded-[1.8rem] border border-gold/20 bg-[linear-gradient(135deg,rgba(26,20,9,0.92),rgba(10,10,14,0.98))] p-5 text-sm leading-7 text-foreground/78 shadow-xl-dark md:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-3">
                  <Lock className="mt-1 h-5 w-5 text-gold" />
                  <p>
                    Preview mode is open, but the full mapped lookbook is reserved for members during the exclusive window. Create an account or log in to unlock every Consultation page.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild className="h-11 rounded-full bg-foreground px-5 text-background hover:bg-foreground/95">
                    <Link href="/auth/sign-up">Create Account</Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11 rounded-full border-gold/30 bg-gold/10 px-5 hover:bg-gold/15">
                    <Link href="/auth/login">Log In</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="px-6 pb-16 pt-8 md:pb-20 md:pt-10">
          <div id="lookbook-grid" className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 xl:grid-cols-3 scroll-mt-32">
            {CONSULTATION_BOOK.tracks.map((track, index) => {
              const isLockedCard = !isUnlocked && index >= 4

              return (
                <article
                  key={track.slug}
                  className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,14,18,0.94),rgba(8,8,12,0.98))] shadow-xl-dark"
                >
                  <div className="relative aspect-[3/4] min-h-[24rem] overflow-hidden border border-gold/20 bg-zinc-950">
                    <img
                      src={track.image}
                      alt={`${track.title} lookbook visual`}
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    {isLockedCard ? (
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,10,0.24),rgba(6,6,10,0.82))]" />
                    ) : null}
                    <div className="absolute inset-x-5 bottom-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold/85">
                        {track.code} / Track {track.number}
                      </p>
                      <h2 className="mt-2 font-serif text-3xl font-bold italic text-foreground">
                        {track.title}
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-4 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">
                      Vibe
                    </p>
                    <div className="space-y-2">
                      {track.philosophyLines.map((line) => (
                        <p key={line} className="text-base leading-7 text-foreground/76">
                          {line}
                        </p>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-xs uppercase tracking-[0.2em] text-foreground/50">
                        {track.style}
                      </span>
                      <Link
                        href={isUnlocked ? '/the-consultation/lyric-book' : '/auth/sign-up'}
                        className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold/80"
                      >
                        {isUnlocked ? 'Read the lyrics' : 'Unlock full entry'}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </div>

      <Footer />
    </>
  )
}
