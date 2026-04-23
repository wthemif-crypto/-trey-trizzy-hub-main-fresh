import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, Crown, Lock, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/layout/footer'
import { CONSULTATION_BOOK } from '@/lib/consultation-book'
import { CONSULTATION_RELEASE } from '@/lib/consultation-release'
import { THE_CONSULTATION } from '@/lib/official-links'
import { getAlbumBookGreeting } from '@/lib/get-consultation-greeting'
import type { UserProfile } from '@/lib/get-display-name'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'The Consultation Album Book | Trey Trizzy',
  description: `Experience the complete Consultation album book on TreyTrizzy.com. ${CONSULTATION_RELEASE.siteFirstMessage}`,
}

// Force the designated mapped image for each track box
const TRACK_IMAGES: Record<string, string> = {
  'cap-a-taurus': '/images/consultation/lookbook/01-cap-a-taurus.png',
  'oh-my': '/images/consultation/lookbook/02-oh-my.png',
  'neither-did-i': '/images/consultation/lookbook/03-neither-did-i.png',
  somebody: '/images/consultation/lookbook/04-somebody.png',
  'understand-it': '/images/consultation/lookbook/05-understand-it.png',
  lemon: '/images/consultation/lookbook/06-lemon.png',
  'take-me': '/images/consultation/lookbook/07-take-me.png',
  'after-the-damage': '/images/consultation/lookbook/08-after-the-damage.png',
  'take-me-back': '/images/consultation/lookbook/09-take-me-back.png',
  'ion-really-like': '/images/consultation/lookbook/10-ion-really-like.png',
  oracle: '/images/consultation/lookbook/11-oracle.png',
  'no-symptoms': '/images/consultation/lookbook/12-no-symptoms.png',
}

// Personal summaries for each track - artist-authored, emotionally honest, reflective
const trackSummaries: Record<string, { summary: string; lyricExcerpt: string }> = {
  'cap-a-taurus': {
    summary:
      "This is where it starts—me stepping into my power before the world told me I was ready. Cap A Taurus isn't about arrogance, it's about walking like you already own the room even when you're still building it. I wrote this in a space where I had to prove myself every day, and this track was my way of saying I don't need your permission to be great.",
    lyricExcerpt:
      'Cap in the cadence, cap in the chat\nCap in the laugh, in the draft, in the act\nCap get packed when the facts hit back',
  },
  'oh-my': {
    summary:
      "Oh My hits different when you've given everything to someone and they still found ways to disappoint you. This one came from a real place of exhaustion—watching someone you love become a stranger right in front of you. The 'oh my' is me finally waking up to what I was ignoring for way too long.",
    lyricExcerpt:
      "Ooh there goes my benefit of the doubt, oh my\nThere goes my patience thinning right out\nThere goes my time for giving you clout",
  },
  'neither-did-i': {
    summary:
      "Neither Did I is about the moment you realize you've been giving your best to someone who was never really in it. It's that painful clarity when you look back and see all the signs you chose not to read. I wrote this after watching a relationship die slowly while I kept pretending it was alive.",
    lyricExcerpt:
      "Neither did I expect it to end like this\nBut say goodbye, 'cause for me this is it\nSo say goodbye, I can't handle the risk",
  },
  somebody: {
    summary:
      "Somebody is the loneliest song I've ever written. It's about needing someone—anyone—to tell you that what you're doing matters when you're in the middle of chasing a dream that nobody else can see. Every artist knows this silence. This track is me admitting I can't do this alone.",
    lyricExcerpt:
      'I need somebody\nTell me keep goin when it gets this hard\nI need somebody\nHold me together when I fall apart',
  },
  'understand-it': {
    summary:
      "This track is me asking questions I know I'll never get answers to. Life doesn't make sense when you're living it right—only when you look back. I was going through it when I wrote this, and instead of pretending I had it figured out, I just leaned into the confusion.",
    lyricExcerpt:
      "I will never understand it\nI will never understand it\nI will never understand it",
  },
  lemon: {
    summary:
      "Lemon is about knowing someone's bad for you but still being drawn to them anyway. That sweet face, sour ways situation. I've been there more than I'd like to admit. This track is me warning myself as much as anyone else—don't get caught up in the aesthetic when the vibe is toxic.",
    lyricExcerpt:
      "You may be the apple of my eye, don't get too carried though\nMade me climb all the way to the top and put a cherry on\nStill won't ever make me go bananas, I ain't bearing those",
  },
  'take-me': {
    summary:
      "Take Me is my declaration that I've been through enough to earn my peace. They tried to break me, shake me, fake me out—but I'm still here. This track is about the confidence that comes after surviving things that should have destroyed you. I wrote this on a night when I was reflecting on how far I've come.",
    lyricExcerpt:
      "They can't take me\nCan't break pace, can't shake me\nTried hate, tried shade, still wavy\nStayed gangsta, suave, can't play me",
  },
  'after-the-damage': {
    summary:
      "After The Damage is about what happens when life keeps hitting you and you realize you're still standing. It's not about being tough—it's about being soft enough to admit you went through hell and came out the other side. This one is for everyone who's been knocked down more times than they can count.",
    lyricExcerpt:
      "After the damage, after the damage\nI'm still movin'\nAfter the damage\nStill fresh in my boots\nAfter the damage\nStill speakin' the truth",
  },
  'take-me-back': {
    summary:
      "Take Me Back is the most vulnerable track on this project. I'm asking to go back to who I was before the pain hardened me. Before I had to build walls around myself. It's me admitting that sometimes I miss the version of me that still believed everything would be okay.",
    lyricExcerpt:
      "Take me back, take me back\nFore the smoke, fore the dirt, fore the cracks\nTake me back, take me back\nFore the pride had my soul off track",
  },
  'ion-really-like': {
    summary:
      "Ion Really Like is about that detached, luxurious energy you adopt when you've been hurt enough to stop caring about the outcome. It's not about being cold—it's about protecting yourself by not letting anyone too close. This track captures that feeling of wanting something but not being willing to chase it.",
    lyricExcerpt:
      "Ion really like when it's over\nIon really like feeling like I'm rolling over\nIon really think it's gon' blow over\nUnless it's right there on yo face, I mean all over",
  },
  oracle: {
    summary:
      "Oracle is the heart of this project. After everything I've been through, I can see things clearly now—people's intentions, the patterns, the truth behind the masks. This track is about the clarity that comes after pain. I'm not trying to be mysterious, I'm just finally seeing what was always there.",
    lyricExcerpt:
      "Only if I knew then what I know now\nI no go let you drag me so low down\nYou were my Genesis, see how it goes now\nTurned to my Exodus, no road back home now",
  },
  'no-symptoms': {
    summary:
      "No Symptoms is the closing—me saying I'm healed. Not because the pain never happened, but because I've integrated it and come out stronger. This is the consultation ending: I've done the work, I've seen the truth, and now I'm moving forward without carrying the weight anymore.",
    lyricExcerpt:
      "I gotta focus on what's left\nI gotta focus on my health\nI gotta stop trying to help fake friends\nCause maybe I changed",
  },
}

function getTrackSummary(slug: string) {
  return (
    trackSummaries[slug] || {
      summary: 'A reflection on the journey through this track.',
      lyricExcerpt: 'The Consultation continues...',
    }
  )
}

export default async function TheConsultationAlbumBookPage() {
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

  const albumBookGreeting = getAlbumBookGreeting(userProfile)
  const isUnlocked = Boolean(user)

  const primaryHeroCta = isUnlocked
    ? {
        href: '#tracks',
        label: albumBookGreeting.primaryCtaLabel,
      }
    : {
        href: '/auth/sign-up',
        label: albumBookGreeting.primaryCtaLabel,
      }

  const secondaryHeroCta = isUnlocked
    ? {
        href: '/the-consultation',
        label: 'Return To The Hub',
      }
    : {
        href: '/the-consultation',
        label: albumBookGreeting.secondaryCtaLabel,
      }

  return (
    <>
      <div className="min-h-screen bg-background">
        <section className="relative overflow-hidden px-6 pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(183,141,58,0.16),transparent_28%),linear-gradient(180deg,rgba(6,6,10,1),rgba(10,10,14,0.98)_48%,rgba(6,6,10,1))]" />
          <div className="absolute left-1/2 top-0 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-gold/8 blur-[180px]" />

          <div className="mx-auto max-w-7xl">
            <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                  <Crown className="h-3.5 w-3.5" />
                  {albumBookGreeting.eyebrow}
                </div>

                <h1 className="mt-6 font-serif text-5xl font-bold italic leading-[0.92] text-balance sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                  {albumBookGreeting.heading}
                </h1>

                <p className="mt-6 max-w-3xl text-lg leading-8 text-foreground/82">
                  {albumBookGreeting.subtext}
                </p>

                <div className="mt-8 flex flex-wrap gap-3 text-sm text-foreground/70">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    <Sparkles className="h-4 w-4 text-gold" />
                    {CONSULTATION_RELEASE.birthdayLabel}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    <BookOpen className="h-4 w-4 text-gold" />
                    {CONSULTATION_BOOK.trackCount} tracks with meaning
                  </span>
                </div>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button
                    asChild
                    size="lg"
                    className="h-14 w-full rounded-full bg-gradient-to-r from-gold via-amber to-gold px-8 text-sm font-semibold text-background sm:w-auto sm:text-base"
                  >
                    <Link href={primaryHeroCta.href}>{primaryHeroCta.label}</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-14 w-full rounded-full border-gold/30 bg-gold/10 px-8 text-sm sm:w-auto sm:text-base"
                  >
                    <Link href={secondaryHeroCta.href}>{secondaryHeroCta.label}</Link>
                  </Button>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[28rem]">
                <div className="absolute inset-0 rounded-[2.5rem] bg-gold/10 blur-3xl" />
                <div className="relative overflow-hidden rounded-[2.2rem] border border-gold/20 bg-[linear-gradient(180deg,rgba(18,15,10,0.88),rgba(10,10,14,0.98))] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.42)]">
                  <div className="relative aspect-[3/4] min-h-[28rem] overflow-hidden rounded-[1.8rem] border border-gold/20 bg-zinc-950">
                    <img
                      src={THE_CONSULTATION.coverImage}
                      alt="The Consultation cover art"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute inset-x-5 bottom-5 rounded-[1.3rem] border border-white/10 bg-black/45 p-4 backdrop-blur-md">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold/85">
                        Complete album book experience
                      </p>
                      <p className="mt-2 font-serif text-2xl font-bold italic text-foreground">
                        Music + Meaning
                      </p>
                      <p className="mt-2 text-sm leading-6 text-foreground/72">
                        {isUnlocked
                          ? 'Your access is unlocked. Experience every track with its visual, vibe, and personal context.'
                          : 'Create an account or log in to unlock the full album book with personal reflections and lyric excerpts.'}
                      </p>
                    </div>
                  </div>
                </div>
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
                    The full album book with personal summaries and lyric excerpts is reserved for members during the exclusive window. Create an account or log in to unlock the complete experience.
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

        <section id="tracks" className="px-6 pb-16 pt-8 md:pb-24 md:pt-12">
          <div className="mx-auto max-w-5xl space-y-24">
            {CONSULTATION_BOOK.tracks.map((track, index) => {
              const { summary, lyricExcerpt } = getTrackSummary(track.slug)
              const trackImage = TRACK_IMAGES[track.slug] ?? track.image

              return (
                <article
                  key={track.slug}
                  id={`track-${track.slug}`}
                  className="group overflow-hidden rounded-[2.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,14,18,0.94),rgba(8,8,12,0.98))] shadow-xl-dark"
                >
                  <div className="grid gap-0 lg:grid-cols-[1fr_1.2fr]">
                    <div className="relative min-h-[28rem] overflow-hidden border border-gold/20 bg-zinc-950 lg:min-h-[32rem]">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(183,141,58,0.15),transparent_30%),linear-gradient(180deg,rgba(12,12,16,0.92),rgba(7,7,10,0.98))]" />
                      <img
                        src={trackImage}
                        alt={`${track.title} designated visual`}
                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,12,0.95)] via-transparent to-transparent" />

                      <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold/85">
                          {track.code} / Track {track.number}
                        </p>
                        <h2 className="mt-2 font-serif text-[2.2rem] font-bold italic text-foreground md:text-4xl">
                          {track.title}
                        </h2>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                      <div className="space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold/85">
                          {track.code} / Track {track.number}
                        </p>
                        <h2 className="font-serif text-[2.2rem] font-bold italic text-foreground md:text-4xl">
                          {track.title}
                        </h2>
                      </div>

                      <div className="mt-6 space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">
                          Vibe
                        </p>
                        <div className="space-y-1">
                          {track.philosophyLines.map((line) => (
                            <p
                              key={line}
                              className="text-lg font-medium leading-7 text-foreground/82"
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center gap-3">
                        <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-foreground/60">
                          {track.style}
                        </span>
                        <span className="text-xs text-foreground/40">→</span>
                        <span className="rounded-full border border-gold/20 bg-gold/5 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-gold/70">
                          {track.endingStyle}
                        </span>
                      </div>

                      {isUnlocked ? (
                        <div className="mt-8 space-y-3">
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground/50">
                            Artist reflection
                          </p>
                          <p className="text-base leading-8 text-foreground/76">
                            {summary}
                          </p>
                        </div>
                      ) : (
                        <div className="mt-8 rounded-[1.2rem] border border-white/10 bg-white/5 p-5">
                          <p className="text-sm leading-6 text-foreground/60">
                            Personal artist reflections and deeper meaning are reserved for members. Create an account or log in to unlock.
                          </p>
                        </div>
                      )}

                      {isUnlocked ? (
                        <div className="mt-8 space-y-3">
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground/50">
                            Lyric excerpt
                          </p>
                          <blockquote className="relative rounded-[1.2rem] border border-gold/15 bg-[linear-gradient(135deg,rgba(26,20,9,0.4),rgba(10,10,14,0.6))] p-5">
                            <p className="font-serif text-base italic leading-7 text-foreground/82">
                              "{lyricExcerpt}"
                            </p>
                          </blockquote>
                        </div>
                      ) : null}

                      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                        {index > 0 ? (
                          <Link
                            href={`#track-${CONSULTATION_BOOK.tracks[index - 1].slug}`}
                            className="inline-flex items-center gap-2 text-sm font-medium text-foreground/60 transition-colors hover:text-gold"
                          >
                            <ArrowRight className="h-4 w-4 rotate-180" />
                            Previous
                          </Link>
                        ) : (
                          <div />
                        )}
                        {index < CONSULTATION_BOOK.tracks.length - 1 ? (
                          <Link
                            href={`#track-${CONSULTATION_BOOK.tracks[index + 1].slug}`}
                            className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold/80"
                          >
                            Next
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        ) : (
                          <Link
                            href="#closing"
                            className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold/80"
                          >
                            Ending
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="closing" className="px-6 pb-20 pt-8 md:pb-28 md:pt-12">
          <div className="mx-auto max-w-4xl">
            <div className="rounded-[2.5rem] border border-gold/20 bg-[linear-gradient(135deg,rgba(26,20,9,0.92),rgba(10,10,14,0.98))] p-8 text-center shadow-xl-dark md:p-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                <Sparkles className="h-3.5 w-3.5" />
                End of the Consultation
              </div>

              <h2 className="mt-8 font-serif text-4xl font-bold italic leading-tight text-balance md:text-5xl">
                The Consultation is complete.
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-foreground/78">
                You've now experienced the full project—music, visuals, meaning, and reflection. This is The Consultation as one continuous world. Thank you for listening.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button
                  asChild
                  size="lg"
                  className="h-12 w-full rounded-full bg-gradient-to-r from-gold via-amber to-gold px-6 text-background sm:w-auto"
                >
                  <Link href="/the-consultation">Return To The Hub</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 w-full rounded-full border-gold/30 bg-gold/10 px-6 sm:w-auto">
                  <Link href="/the-consultation/lookbook">View Lookbook</Link>
                </Button>
                <Button asChild size="lg" variant="ghost" className="h-12 w-full rounded-full border border-white/10 bg-white/5 px-6 sm:w-auto">
                  <Link href="/the-consultation/lyric-book">Read Lyrics</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  )
}
