'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Crown,
  Headphones,
  Lock,
  Music4,
  UserRound,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthStatus } from '@/hooks/use-auth-status'
import { CONSULTATION_RELEASE } from '@/lib/consultation-release'
import { THE_CONSULTATION } from '@/lib/official-links'

const TRACKLIST = [
  { number: '01', title: 'Cap A Taurus', style: 'Trap Rap' },
  { number: '02', title: 'Oh My', style: 'Trap R&B' },
  { number: '03', title: 'Neither Did I', style: 'R&B Pop Ballad' },
  { number: '04', title: 'Somebody', style: 'Modern Contemporary R&B Ballad' },
  { number: '05', title: 'Understand It', style: 'Hip Hop R&B' },
  { number: '06', title: 'Lemon', style: 'Trap R&B Bop' },
  { number: '07', title: 'Take Me', style: 'Trap Jazz Smooth' },
  { number: '08', title: 'After The Damage', style: 'Country Trap' },
  { number: '09', title: 'Take Me Back', style: 'Hardcore Gangsta Trap' },
  { number: '10', title: 'Ion Really Like', style: 'Smooth Sexy Trap Neo-Soul Jazz' },
  { number: '11', title: 'Oracle', style: 'Afropop' },
  { number: '12', title: 'No Symptoms', style: 'Nocturnal Hip-Hop / R&B' },
]

export function ConsultationHomeTakeover() {
  const { authReady, isAuthenticated } = useAuthStatus()

  const enterHref = authReady && isAuthenticated ? '/the-consultation' : '/fan-access?premiere=true'
  const accountHref = authReady && isAuthenticated ? '/the-consultation' : '/auth/sign-up'
  const loginHref = authReady && isAuthenticated ? '/the-consultation' : '/auth/login'
  const lookbookHref = '/the-consultation/lookbook'
  const lyricBookHref = '/the-consultation/lyric-book'

  const unlockTitle = authReady && isAuthenticated
    ? 'Your account is already cleared for entry.'
    : 'Create an account to unlock streaming first.'
  const unlockCopy = authReady && isAuthenticated
    ? 'You are already inside the release funnel. Enter The Consultation now to stream the EP, move through the premiere assets, and stay inside the birthday-release window.'
    : `The Consultation is live now as a site-first premiere. ${CONSULTATION_RELEASE.unlockMessage} Then move through the lookbook, lyric book, and full release world before wider platform rollout.`

  return (
    <div className="relative overflow-hidden bg-background pb-16 md:pb-24">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(179,137,58,0.18),transparent_32%),linear-gradient(180deg,rgba(6,6,10,1),rgba(7,8,14,0.98)_32%,rgba(6,6,10,1))]" />
      <div className="absolute left-1/2 top-0 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-gold/12 blur-[150px]" />
      <div className="absolute right-0 top-[20rem] -z-10 h-[24rem] w-[24rem] rounded-full bg-gold/8 blur-[120px]" />

      <section className="border-b border-gold/15 bg-[linear-gradient(90deg,rgba(35,25,9,0.96),rgba(12,11,15,0.98),rgba(35,25,9,0.96))]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:px-6 md:text-xs">
          <span>{CONSULTATION_RELEASE.liveBannerMessage}</span>
          <span className="hidden h-1 w-1 rounded-full bg-gold/70 sm:block" />
          <span>{CONSULTATION_RELEASE.liveSubMessage}</span>
          <span className="hidden h-1 w-1 rounded-full bg-gold/70 lg:block" />
          <span>Create an account to unlock the EP</span>
          <span className="hidden h-1 w-1 rounded-full bg-gold/70 xl:block" />
          <span>Birthday release event</span>
        </div>
      </section>

      <section className="relative overflow-hidden px-6 pb-14 pt-10 md:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-16">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-gold glow-text">
              <Crown className="h-3.5 w-3.5" />
              World Premiere
            </div>

            <h1 className="mt-6 max-w-5xl font-serif text-5xl font-bold italic leading-[0.92] text-balance sm:text-6xl md:text-7xl lg:text-[5.8rem]">
              THE CONSULTATION
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-foreground/86 md:text-[1.24rem]">
              The official Trey Trizzy birthday release is live now on TreyTrizzy.com. This is the exclusive first-access destination for the EP. {CONSULTATION_RELEASE.unlockMessage}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <Calendar className="h-4 w-4 text-gold" />
                {CONSULTATION_RELEASE.birthdayLabel}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <Lock className="h-4 w-4 text-gold" />
                Account required to unlock streaming
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <CheckCircle2 className="h-4 w-4 text-gold" />
                {CONSULTATION_RELEASE.liveSubMessage}
              </span>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                size="lg"
                className="h-14 w-full justify-center rounded-full bg-gradient-to-r from-gold via-amber to-gold px-8 text-sm font-semibold text-background shadow-lg transition-all duration-300 hover:scale-[1.01] hover:shadow-xl-dark active:scale-[0.98] sm:w-auto sm:text-base"
              >
                <Link href={accountHref}>
                  <Headphones className="h-5 w-5" />
                  Unlock The Consultation
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 w-full justify-center rounded-full border-gold/35 bg-gold/8 px-8 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-gold/14 hover:shadow-lg-dark sm:w-auto sm:text-base"
              >
                <Link href="#unlock-streaming">
                  <ArrowRight className="h-5 w-5" />
                  Explore the Premiere
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="h-14 w-full justify-center rounded-full border border-white/10 bg-white/5 px-8 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-white/10 sm:w-auto sm:text-base"
              >
                <Link href="#lookbook-lyric-book">
                  <BookOpen className="h-5 w-5" />
                  View Lookbook
                </Link>
              </Button>
            </div>

            <div className="mt-8 grid gap-3 md:max-w-3xl md:grid-cols-3">
              <div className="rounded-[1.6rem] border border-gold/15 bg-[linear-gradient(180deg,rgba(20,18,10,0.74),rgba(12,10,6,0.92))] p-5 shadow-lg-dark backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">Official Premiere</p>
                <p className="mt-3 text-sm leading-6 text-foreground/78">
                  The homepage now leads with the release itself instead of general site messaging.
                </p>
              </div>
              <div className="rounded-[1.6rem] border border-gold/15 bg-[linear-gradient(180deg,rgba(20,18,10,0.74),rgba(12,10,6,0.92))] p-5 shadow-lg-dark backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">Website-First Access</p>
                <p className="mt-3 text-sm leading-6 text-foreground/78">
                  {CONSULTATION_RELEASE.siteFirstMessage}
                </p>
              </div>
              <div className="rounded-[1.6rem] border border-gold/15 bg-[linear-gradient(180deg,rgba(20,18,10,0.74),rgba(12,10,6,0.92))] p-5 shadow-lg-dark backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">Birthday Release</p>
                <p className="mt-3 text-sm leading-6 text-foreground/78">
                  This launch is framed as a major release event tied directly to Trey Trizzy&apos;s birthday.
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[35rem]">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gold/12 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-[linear-gradient(180deg,rgba(16,15,22,0.84),rgba(9,9,13,0.98))] p-4 shadow-[0_28px_80px_rgba(0,0,0,0.4)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold/20">
                <Image
                  src={THE_CONSULTATION.coverImage}
                  alt="The Consultation cover art"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 36rem"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,8,0.04),rgba(5,5,8,0.2),rgba(5,5,8,0.68))]" />
                <div className="absolute inset-x-5 bottom-5 rounded-[1.5rem] border border-white/10 bg-black/50 p-4 backdrop-blur-md">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold/85">Birthday Release Premiere</p>
                  <p className="mt-2 font-serif text-2xl font-bold italic text-foreground">Available here first.</p>
                  <p className="mt-2 text-sm leading-6 text-foreground/72">
                    Official Trey Trizzy premiere destination. Account unlock required to stream the EP.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">Premiere State</p>
                  <p className="mt-2 text-sm text-foreground/80">
                    Now live as the active sitewide release takeover.
                  </p>
                </div>
                <div className="rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">Unlock Rule</p>
                  <p className="mt-2 text-sm text-foreground/80">
                    Create an account or log in to hear the full project inside the premiere funnel.
                  </p>
                </div>
                <div className="rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">Platform Timing</p>
                  <p className="mt-2 text-sm text-foreground/80">
                    Wider streaming opens on {CONSULTATION_RELEASE.streamingPlatformsDate}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="unlock-streaming" className="px-6 py-8 md:px-8 md:py-12">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-gold/20 bg-[linear-gradient(135deg,rgba(28,20,8,0.94),rgba(12,12,16,0.98))] p-6 shadow-xl-dark md:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold/80">Unlock streaming</p>
              <h2 className="mt-3 font-serif text-3xl font-bold italic text-balance md:text-4xl">
                {unlockTitle}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-foreground/78">
                {unlockCopy}
              </p>
              <div className="mt-6 space-y-3 text-sm leading-6 text-foreground/76">
                <p>{CONSULTATION_RELEASE.siteFirstMessage}</p>
                <p>Users must create an account or log in to stream the EP.</p>
                <p>{CONSULTATION_RELEASE.streamingLaterMessage}</p>
              </div>
            </div>

            <div className="rounded-[1.7rem] border border-white/10 bg-black/25 p-5">
              <div className="grid gap-3">
                <Button asChild className="h-12 rounded-full bg-foreground text-background hover:bg-foreground/95">
                  <Link href={accountHref}>
                    <UserRound className="h-4 w-4" />
                    {authReady && isAuthenticated ? 'Premiere Unlocked' : 'Create Account'}
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-12 rounded-full border-gold/30 bg-gold/10 hover:bg-gold/15">
                  <Link href={loginHref}>
                    <Lock className="h-4 w-4" />
                    Log In
                  </Link>
                </Button>
                <Button asChild variant="ghost" className="h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white/10">
                  <Link href={enterHref}>
                    <Headphones className="h-4 w-4" />
                    Enter The Consultation
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="lookbook-lyric-book" className="px-6 py-8 md:px-8 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold/80">Release assets</p>
            <h2 className="mt-3 font-serif text-3xl font-bold italic text-balance md:text-4xl">
              The lookbook and lyric book sit at the center of the premiere.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,15,21,0.92),rgba(9,9,12,0.98))] p-6 shadow-xl-dark md:p-7">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-gold/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold/80">Lookbook</p>
              <h3 className="mt-4 font-serif text-3xl font-bold italic text-balance">
                Premiere visuals built like a luxury release world.
              </h3>
              <p className="mt-4 text-sm leading-7 text-foreground/74">
                Campaign imagery, atmosphere, and art direction stay connected to The Consultation instead of living as scattered promo fragments. These assets open as part of the premiere experience, not as a separate promo detour.
              </p>
              <Button asChild variant="ghost" className="mt-8 h-11 rounded-full border border-white/10 bg-white/5 px-5 hover:bg-white/10">
                <Link href={lookbookHref}>
                  View Lookbook
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="group relative overflow-hidden rounded-[2rem] border border-gold/15 bg-[linear-gradient(180deg,rgba(22,18,9,0.88),rgba(10,9,6,0.98))] p-6 shadow-xl-dark md:p-7">
              <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-gold/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold/80">Lyric Book</p>
              <h3 className="mt-4 font-serif text-3xl font-bold italic text-balance">
                Read the project closer while the premiere is still site-first.
              </h3>
              <p className="mt-4 text-sm leading-7 text-foreground/74">
                The lyric-book side gives the release more intimacy: writing, framing, and context for listeners who want more than a quick play-through while the site-first window is active.
              </p>
              <Button asChild variant="ghost" className="mt-8 h-11 rounded-full border border-gold/20 bg-gold/10 px-5 hover:bg-gold/15">
                <Link href={lyricBookHref}>
                  Read Lyric Book
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-8 md:px-8 md:py-12">
        <div className="mx-auto max-w-7xl rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(11,12,16,0.94),rgba(8,8,12,0.98))] p-6 shadow-xl-dark md:p-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold/80">Project preview</p>
              <h2 className="mt-4 font-serif text-3xl font-bold italic text-balance md:text-4xl">
                Twelve records. One release world. First access starts here.
              </h2>
              <p className="mt-4 text-base leading-7 text-foreground/76">
                The Consultation dominates the homepage above the fold and through the first major sections, so visitors understand they are stepping into a coordinated launch event instead of a standard promo refresh.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-[1.4rem] border border-gold/15 bg-gold/8 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">Format</p>
                  <p className="mt-2 text-sm text-foreground/80">EP premiere</p>
                </div>
                <div className="rounded-[1.4rem] border border-gold/15 bg-gold/8 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">Access</p>
                  <p className="mt-2 text-sm text-foreground/80">Account unlock required</p>
                </div>
                <div className="rounded-[1.4rem] border border-gold/15 bg-gold/8 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">Release day</p>
                  <p className="mt-2 text-sm text-foreground/80">{CONSULTATION_RELEASE.birthdayReleaseDate}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[1.8rem] border border-gold/15 bg-[linear-gradient(180deg,rgba(20,18,10,0.45),rgba(12,10,6,0.62))] p-4 md:p-5">
              {TRACKLIST.map((track, index) => (
                <div
                  key={track.number}
                  className={`flex items-center justify-between gap-4 rounded-[1.25rem] px-4 py-4 transition-colors duration-300 hover:bg-white/5 ${
                    index !== TRACKLIST.length - 1 ? 'border-b border-white/6' : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-sm font-semibold text-gold">
                      {track.number}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{track.title}</p>
                      <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-foreground/45">{track.style}</p>
                    </div>
                  </div>
                  <Music4 className="h-4 w-4 text-gold/60" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-8 md:px-8 md:py-12">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-gold/20 bg-[linear-gradient(180deg,rgba(24,18,8,0.88),rgba(11,10,8,0.98))] p-6 shadow-xl-dark md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold/80">Birthday release note</p>
          <h2 className="mt-4 font-serif text-3xl font-bold italic text-balance md:text-4xl">
            A birthday release built like an event, not a routine upload.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-foreground/76">
            The Consultation arrived on Trey Trizzy&apos;s birthday, and the site now reflects that scale. The tone, order, and launch messaging all push visitors into one clear story: this is a major release moment, it lives here first, and access runs through the official site.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-bold text-gold">04.23</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-foreground/60">Birthday release date</p>
            </div>
            <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-bold text-gold">Here First</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-foreground/60">Exclusive site-first access</p>
            </div>
            <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-bold text-gold">Members In</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-foreground/60">Account unlock before stream</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pt-8 md:px-8 md:pt-12">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(11,12,16,0.9),rgba(8,8,12,0.98))] p-6 shadow-xl-dark md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold/80">Streaming platforms coming soon</p>
          <h2 className="mt-4 font-serif text-3xl font-bold italic text-balance md:text-4xl">
            Spotify and the rest follow after the site-first premiere.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-foreground/76">
            TreyTrizzy.com is the exclusive first-access destination right now. Wider streaming on Spotify, Apple Music, YouTube Music, TIDAL, and Amazon Music follows on {CONSULTATION_RELEASE.streamingPlatformsDate}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {['Spotify', 'Apple Music', 'YouTube Music', 'TIDAL', 'Amazon Music'].map((platform) => (
              <span
                key={platform}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-foreground/78"
              >
                {platform}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-12 rounded-full bg-gradient-to-r from-gold via-amber to-gold px-6 text-background">
              <Link href={accountHref}>Unlock The Consultation</Link>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-full border-gold/30 bg-gold/10 px-6 hover:bg-gold/15">
              <Link href={enterHref}>Enter The Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
