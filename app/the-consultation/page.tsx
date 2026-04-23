import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen, Lock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/layout/footer'
import { CONSULTATION_BOOK } from '@/lib/consultation-book'
import { CONSULTATION_RELEASE } from '@/lib/consultation-release'
import { getLyricBookGreeting } from '@/lib/get-consultation-greeting'
import type { UserProfile } from '@/lib/get-display-name'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'The Consultation Lyric Book | Trey Trizzy',
  description: `Read the official Consultation lyric book on TreyTrizzy.com. ${CONSULTATION_RELEASE.siteFirstMessage}`,
}

function getExcerpt(lyrics: string) {
  return lyrics.split('\n').slice(0, 18).join('\n')
}

export default async function TheConsultationLyricBookPage() {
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

  const lyricBookGreeting = getLyricBookGreeting(userProfile)
  const isUnlocked = Boolean(user)

  const primaryHeroCta = isUnlocked
    ? {
        href: '#lyric-book-grid',
        label: lyricBookGreeting.primaryCtaLabel,
      }
    : {
        href: '/auth/sign-up',
        label: lyricBookGreeting.primaryCtaLabel,
      }

  const secondaryHeroCta = isUnlocked
    ? {
        href: '/the-consultation/album-book',
        label: lyricBookGreeting.secondaryCtaLabel,
      }
    : {
        href: '/the-consultation',
        label: lyricBookGreeting.secondaryCtaLabel,
      }

  return (
    <>
      <div className="min-h-screen bg-background">
        <section className="relative overflow-hidden px-6 pb-14 pt-28 md:pb-18 md:pt-36">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(183,141,58,0.14),transparent_28%),linear-gradient(180deg,rgba(6,6,10,1),rgba(9,9,13,0.98)_48%,rgba(6,6,10,1))]" />
          <div className="mx-auto max-w-7xl">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                <BookOpen className="h-3.5 w-3.5" />
                {lyricBookGreeting.eyebrow}
              </div>
              <h1 className="mt-6 font-serif text-5xl font-bold italic leading-[0.92] text-balance sm:text-6xl md:text-7xl">
                {lyricBookGreeting.heading}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-foreground/82">
                {lyricBookGreeting.subtext}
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
                    Logged-out preview mode shows the shape of the book, but the full lyric text and alternate ending snippets stay gated until you create an account or log in.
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
          <div id="lyric-book-grid" className="mx-auto max-w-7xl space-y-8 scroll-mt-32">
            {CONSULTATION_BOOK.tracks.map((track, index) => {
              const isLockedTrack = !isUnlocked && index >= 2
              const displayedLyrics = isUnlocked
                ? track.lyrics
                : isLockedTrack
                  ? 'Preview locked for members during the exclusive site-first window.\n\nCreate an account or log in to read the full lyric entry, style pairing, and alternate ending snippet.'
                  : getExcerpt(track.lyrics)

              return (
                <article
                  key={track.slug}
                  className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,15,19,0.94),rgba(8,8,12,0.98))] shadow-xl-dark"
                >
                  <div className="grid gap-0 lg:grid-cols-[1fr_1fr]">
                    <div className="border-b border-gold/20 bg-zinc-950 lg:border-b-0 lg:border-r">
                      <div className="relative min-h-[18rem] border-b border-gold/20 bg-zinc-950">
                        <img
                          src={track.image}
                          alt={`${track.title} cover image`}
                          className="block h-full min-h-[18rem] w-full object-cover object-top"
                        />
                      </div>

                      <div className="space-y-3 px-5 py-5 md:px-6">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold/85">
                          {track.code} / Track {track.number}
                        </p>
                        <h2 className="font-serif text-3xl font-bold italic text-foreground">
                          {track.title}
                        </h2>
                        <p className="max-w-xl text-sm leading-6 text-foreground/74">
                          {track.philosophyLine}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 md:p-8">
                      <div className="flex flex-wrap gap-3">
                        <span className="rounded-full border border-gold/20 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold/90">
                          {track.style}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/72">
                          Ending: {track.endingStyle}
                        </span>
                      </div>

                      <div className="mt-6 rounded-[1.4rem] border border-white/10 bg-black/20 p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">Full lyrics</p>
                        <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-foreground/76">
                          {displayedLyrics}
                        </div>
                        {!isUnlocked ? (
                          <div className="mt-5 rounded-[1.2rem] border border-gold/20 bg-gold/10 px-4 py-4 text-sm leading-6 text-foreground/76">
                            Create an account or log in to read the full lyric entry and the alternate genre ending for this track.
                          </div>
                        ) : null}
                      </div>

                      {isUnlocked ? (
                        <div className="mt-6 rounded-[1.4rem] border border-gold/20 bg-[linear-gradient(180deg,rgba(31,24,10,0.66),rgba(14,12,8,0.88))] p-5">
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">
                            Alternate genre ending snippet
                          </p>
                          <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-foreground/78">
                            {track.altEndingSnippet}
                          </div>
                        </div>
                      ) : null}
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
