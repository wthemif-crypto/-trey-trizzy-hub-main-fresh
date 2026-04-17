import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { ArrowRight, Clock, Lock, ShieldCheck, Sparkles } from 'lucide-react'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { LeaveMeBePlayer } from '@/components/fan-hub/leave-me-be-player'
import {
  leaveMeBeExclusiveCopy,
  leaveMeBeExclusiveRelease,
  leaveMeBeExclusiveTrack,
} from '@/lib/fan-exclusives'
import { formatDuration } from '@/lib/data'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Leave Me Be | Fan Hub Vault',
  description:
    'A private Fan Hub Vault listen for Leave Me Be, a track from the album sessions that did not make the final album.',
}

export default async function LeaveMeBeVaultPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const memberSince = user.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : null

  return (
    <>
      <section className="relative overflow-hidden px-6 pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/92 to-background" />
        <div className="absolute left-0 top-8 h-72 w-72 rounded-full bg-accent/10 blur-[150px]" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-secondary/45 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-background/65 shadow-2xl-dark">
              <div className="relative aspect-square">
                <Image
                  src={leaveMeBeExclusiveRelease.coverArtUrl ?? '/placeholder.jpg'}
                  alt="Leave Me Be cover art"
                  fill
                  priority
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent" />
              </div>
            </div>

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-accent/90">
                <Lock className="h-3.5 w-3.5" />
                {leaveMeBeExclusiveCopy.eyebrow}
              </span>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground/70">
                {leaveMeBeExclusiveCopy.kicker}
              </p>

              <h1 className="mt-5 font-serif text-4xl font-bold italic leading-[0.96] text-balance sm:text-5xl md:text-7xl xl:text-[5.3rem]">
                {leaveMeBeExclusiveRelease.title}
              </h1>

              <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-relaxed text-foreground/90 text-balance">
                {leaveMeBeExclusiveCopy.headline}
              </p>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground/82">
                {leaveMeBeExclusiveCopy.deck}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground/72">
                {leaveMeBeExclusiveCopy.note}
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
                <span className="rounded-full border border-white/10 bg-background/55 px-4 py-2">
                  {formatDuration(leaveMeBeExclusiveTrack.duration)}
                </span>
                <span className="rounded-full border border-white/10 bg-background/55 px-4 py-2">
                  Album sessions
                </span>
                <span className="rounded-full border border-white/10 bg-background/55 px-4 py-2">
                  Members only
                </span>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98]"
                >
                  <Link href="#vault-player">
                    Open the private listen
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-14 rounded-full border-accent/35 bg-accent/5 px-8 text-base font-semibold transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark"
                >
                  <Link href="/fan-hub/vault">Back to Fan Hub Vault</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-8 md:pb-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div id="vault-player">
              <LeaveMeBePlayer />
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-secondary/55 via-background/92 to-background p-8 shadow-xl-dark">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                Access / Status
              </p>
              <h2 className="mt-6 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl">
                This drop is staying close to the members first.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground/82">
                Leave Me Be lives here as a vault exclusive, which means the cover, the file, and the playback page
                are all kept behind Fan Hub access instead of getting folded into the public catalog.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-[1.5rem] border border-white/10 bg-background/60 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
                    Member identity
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground break-all">
                    {user.email}
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-background/60 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
                    <Clock className="h-4 w-4 text-accent" />
                    Member since
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground">
                    {memberSince ?? 'Recently unlocked'}
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-accent/20 bg-accent/10 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/45">
                    <ShieldCheck className="h-5 w-5 text-accent" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-foreground">
                    Vault-only access is active for this early record.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
              Why It Lives Here
            </p>
            <h2 className="mt-5 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
              Some records make more sense before the rollout finds them.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground/80">
              This page is built for the songs that still matter even when they miss the final sequence. Instead of
              disappearing, this one gets a quieter arrival in the vault.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {leaveMeBeExclusiveCopy.bullets.map((bullet) => (
              <div
                key={bullet}
                className="rounded-[1.75rem] border border-white/10 bg-background/70 p-6 shadow-lg-dark"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10">
                  <Sparkles className="h-5 w-5 text-accent" />
                </div>
                <p className="mt-5 text-lg font-semibold leading-relaxed text-foreground">
                  {bullet}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
