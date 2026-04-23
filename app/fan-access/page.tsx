import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BellRing,
  Crown,
  Disc3,
  Download,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/layout/footer'
import { CONSULTATION_RELEASE } from '@/lib/consultation-release'
import { createClient } from '@/lib/supabase/server'
import { FAN_ACCESS_COPY } from '@/lib/fan-access'

const {
  pageMeta,
  hero,
  featuredBenefit,
  benefits,
  lanes,
  steps,
  why,
  signup,
  faq,
} = FAN_ACCESS_COPY

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description,
}

export default async function FanAccessPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isAuthenticated = !!user
  const proofItems = [
    {
      label: 'Current premiere',
      value: 'The Consultation EP',
    },
    {
      label: 'Exclusive window',
      value: 'Site-first through April 30',
    },
    {
      label: 'Streaming release',
      value: CONSULTATION_RELEASE.streamingPlatformsDate,
    },
  ]
  const whatYouGet = [
    'Early access to new music',
    'Exclusive tracks not available everywhere',
    'First look at new era content',
    'Members-only download access',
    'Direct updates from Trey',
  ]
  const reassuranceItems = ['Free to join', 'No spam', 'Unsubscribe anytime']

  return (
    <>
      <section className="px-6 pb-20 pt-32 text-center md:pb-28 md:pt-40">
        <div className="mx-auto max-w-4xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-gold/90 glow-text">
            <Crown className="h-3.5 w-3.5" />
            {hero.eyebrow}
          </span>
          <h1 className="font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
            {hero.headline}
          </h1>
          <p className="mt-8 font-serif text-2xl font-medium italic text-balance text-foreground/90">
            {hero.subheadline}
          </p>

          <div className="mx-auto mt-10 max-w-[260px] overflow-hidden rounded-[1.6rem] border border-white/10 bg-black/20 shadow-[0_24px_64px_rgba(0,0,0,0.32)]">
            <Image
              src="/images/releases/the-consultation.jpeg"
              alt="The Consultation EP cover"
              width={720}
              height={720}
              className="h-auto w-full object-cover"
              sizes="(max-width: 640px) 260px, 260px"
            />
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="group h-14 min-w-[200px] w-full rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-105 hover:shadow-lg-dark active:scale-95 sm:w-auto"
            >
              <Link href={isAuthenticated ? '/the-consultation' : '#signup'}>
                {isAuthenticated ? hero.authenticatedCta : hero.primaryCta}
              </Link>
            </Button>
            {isAuthenticated ? (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="group h-14 min-w-[200px] w-full rounded-full border-accent/40 bg-accent/5 px-8 text-base font-semibold text-foreground transition-all duration-300 hover:scale-105 hover:bg-accent/15 hover:shadow-md-dark active:scale-95 sm:w-auto"
              >
                <Link href="/fan-hub">Open Fan Hub</Link>
              </Button>
            ) : (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="group h-14 min-w-[200px] w-full rounded-full border-accent/40 bg-accent/5 px-8 text-base font-semibold text-foreground transition-all duration-300 hover:scale-105 hover:bg-accent/15 hover:shadow-md-dark active:scale-95 sm:w-auto"
              >
                <Link href="/auth/login">{hero.signInCta}</Link>
              </Button>
            )}
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-sm font-medium uppercase tracking-[0.22em] text-accent/85 sm:text-[0.8rem]">
            {CONSULTATION_RELEASE.liveBannerMessage}. {CONSULTATION_RELEASE.unlockMessage}
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-[1.6rem] border border-gold/20 bg-gold/[0.03] px-5 py-5 text-left shadow-lg-dark">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">
                Stream the EP first
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground/85">
                {CONSULTATION_RELEASE.siteFirstMessage}
              </p>
            </div>
            <div className="rounded-[1.6rem] border border-gold/20 bg-gold/[0.03] px-5 py-5 text-left shadow-lg-dark">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">
                Exclusive premiere access
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground/85">
                This is a birthday release celebration. Get in early for the full experience.
              </p>
            </div>
            <div className="rounded-[1.6rem] border border-gold/20 bg-gold/[0.03] px-5 py-5 text-left shadow-lg-dark">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">
                First to streaming
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground/85">
                {CONSULTATION_RELEASE.streamingLaterMessage}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3 rounded-[1.8rem] border border-white/10 bg-secondary/20 p-4 shadow-xl-dark sm:grid-cols-3">
            {proofItems.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.2rem] border border-white/8 bg-background/40 px-4 py-4 text-left"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-2 text-base font-semibold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/10 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 font-serif text-4xl font-bold italic">{why.headline}</h2>
          <p className="font-serif text-2xl italic leading-relaxed text-balance text-foreground/90 md:text-4xl">
            {why.body}
          </p>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl font-bold italic">What you get</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-[2rem] border border-gold/20 bg-gold/[0.03] p-10 shadow-xl-dark">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold/90">
                <Crown className="h-3.5 w-3.5" />
                {featuredBenefit.label}
              </span>
              <h3 className="mb-5 text-3xl font-semibold leading-tight">
                {featuredBenefit.headline}
              </h3>
              <p className="leading-relaxed text-muted-foreground/90">
                {featuredBenefit.description}
              </p>
            </div>
            <div className="grid gap-4">
              {benefits.map((item, i) => (
                <div
                  key={i}
                  className="group rounded-3xl bg-gradient-to-br from-secondary/50 to-secondary/20 p-8 shadow-lg-dark ring-1 ring-border/20 transition-all duration-300 hover:bg-secondary/40 hover:ring-gold/40"
                >
                  <item.icon className="mb-5 h-8 w-8 text-gold/80 transition-transform group-hover:scale-110 group-hover:text-gold" />
                  <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground/80">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/10 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl font-bold italic">Explore everything</h2>
            <p className="mt-4 text-muted-foreground">
              Music, videos, stories, and merch.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {lanes.map((lane, i) => (
              <Link
                key={i}
                href={lane.href}
                className="group flex items-center gap-6 rounded-2xl bg-background p-6 ring-1 ring-border/20 transition-all duration-300 hover:shadow-xl-dark hover:ring-accent/40 md:p-8"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-secondary transition-colors group-hover:bg-accent/10">
                  <lane.icon className="h-6 w-6 text-foreground transition-colors group-hover:text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1 text-xl font-semibold transition-colors group-hover:text-accent">
                    {lane.title}
                  </h3>
                  <p className="text-sm text-muted-foreground/80">{lane.desc}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground/40 transition-all group-hover:translate-x-1 group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl font-bold italic">How this works</h2>
          </div>
          <div className="relative grid gap-8 md:grid-cols-3">
            <div className="absolute left-24 right-24 top-6 hidden h-px bg-border/40 md:block" />
            {steps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-lg font-bold text-background shadow-lg shadow-accent/20 ring-4 ring-background">
                  {step.step}
                </div>
                <h3 className="mb-3 text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground/80">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="signup" className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary/70 to-secondary/30 px-6 py-10 shadow-xl-dark ring-1 ring-border/20 md:px-10 md:py-14 lg:px-14">
            <div
              className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-accent/8 blur-3xl animate-pulse-glow"
              style={{ animationDelay: '1s' }}
            />
            <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-accent/6 blur-3xl animate-pulse-glow" />

            <div className="relative z-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
              <div className="text-left">
                <span className="inline-flex rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent/90">
                  Fan Access
                </span>
                <h2 className="mt-5 font-serif text-4xl font-bold italic leading-tight sm:text-5xl">
                  Join free and step inside the next Trey Trizzy drop before everyone else.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground/85">
                  Fan Access keeps the rollout personal: free entry, early music,
                  members-only downloads, first look content, and direct updates when Trey
                  is ready to move.
                </p>

                <div className="mt-8 rounded-[1.75rem] border border-accent/20 bg-accent/8 p-6 shadow-lg-dark">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-background shadow-lg shadow-accent/20">
                      <Download className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/90">
                        Instant reward
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-foreground">
                        Unlock the free &quot;Leave Me Be&quot; download right after you join.
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground/85">
                        Enter Fan Access once, get the free track, and stay first in line
                        for future exclusives tied to The Consultation era.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-background/35 p-6 shadow-lg-dark">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-accent" />
                    <h3 className="text-lg font-semibold text-foreground">What you get</h3>
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {whatYouGet.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4"
                      >
                        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                          <Disc3 className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-sm leading-6 text-foreground/90">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[1.9rem] border border-white/10 bg-background/55 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.28)] backdrop-blur-sm sm:p-8">
                {isAuthenticated ? (
                  <>
                    <div className="inline-flex rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent/90">
                      Access confirmed
                    </div>
                    <h2 className="mt-5 font-serif text-4xl font-bold italic leading-tight sm:text-5xl">
                      You&apos;re already inside
                    </h2>
                    <p className="mt-5 text-base leading-7 text-muted-foreground/80">
                      Your Fan Access account is active. Step straight into The Consultation for the cleanest premiere path, then circle back through Fan Hub for the deeper member-side experience.
                    </p>

                    <div className="mt-8 rounded-[1.5rem] border border-accent/15 bg-accent/8 p-5">
                      <div className="flex items-start gap-3">
                        <ShieldCheck className="mt-0.5 h-5 w-5 text-accent" />
                        <p className="text-sm leading-6 text-foreground/90">
                          Your next step is simple: enter The Consultation now for the cleanest path into the premiere, then come back through Fan Hub for the deeper member side.
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-4">
                      <Button
                        asChild
                        size="lg"
                        className="h-14 w-full rounded-full bg-foreground px-8 text-base font-semibold text-background shadow-[0_18px_40px_rgba(0,0,0,0.26)] transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98]"
                      >
                        <Link href="/the-consultation">Enter The Consultation</Link>
                      </Button>

                      <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="h-14 w-full rounded-full border-accent/40 bg-accent/5 px-8 text-base font-semibold text-foreground transition-all duration-300 hover:scale-[1.02] hover:bg-accent/15 hover:shadow-md-dark active:scale-[0.98]"
                      >
                        <Link href="/fan-hub">Open Fan Hub</Link>
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="inline-flex rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent/90">
                      Join Fan Access free
                    </div>
                    <h2 className="mt-5 font-serif text-4xl font-bold italic leading-tight sm:text-5xl">
                      {signup.headline}
                    </h2>
                    <p className="mt-5 text-base leading-7 text-muted-foreground/80">
                      {signup.subheadline}
                    </p>

                    <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-secondary/20 p-5">
                      <div className="flex items-start gap-3">
                        <BellRing className="mt-0.5 h-5 w-5 text-accent" />
                        <p className="text-sm leading-6 text-foreground/90">
                          This is where Trey sends early music, exclusive tracks, and
                          direct updates first, before the public rollout catches up.
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-4">
                      <Button
                        asChild
                        size="lg"
                        className="h-14 w-full rounded-full bg-white px-8 text-base font-semibold text-black shadow-[0_18px_40px_rgba(255,255,255,0.08)] transition-all duration-300 hover:scale-[1.02] hover:bg-gray-100 active:scale-[0.98]"
                      >
                        <Link href="/auth/login?provider=google">
                          <svg
                            className="mr-3 h-5 w-5"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                              fill="#4285F4"
                            />
                            <path
                              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                              fill="#34A853"
                            />
                            <path
                              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                              fill="#FBBC05"
                            />
                            <path
                              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                              fill="#EA4335"
                            />
                          </svg>
                          Continue with Google
                        </Link>
                      </Button>

                      <div className="relative my-2 flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-border/40" />
                        </div>
                        <div className="relative bg-background/5 px-4 text-xs font-medium uppercase tracking-widest text-muted-foreground backdrop-blur-sm">
                          Or
                        </div>
                      </div>

                      <Button
                        asChild
                        size="lg"
                        className="h-14 w-full rounded-full bg-foreground px-8 text-base font-semibold text-background shadow-[0_18px_40px_rgba(0,0,0,0.26)] transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98]"
                      >
                        <Link href="/auth/sign-up">
                          <Mail className="mr-3 h-5 w-5" />
                          {signup.button}
                        </Link>
                      </Button>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      {reassuranceItems.map((item) => (
                        <div
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
                        >
                          {item}
                        </div>
                      ))}
                    </div>

                    <p className="mt-8 text-sm font-medium text-muted-foreground">
                      <Link
                        href="/auth/login"
                        className="text-accent transition-colors hover:underline underline-offset-4"
                      >
                        {signup.signInText}
                      </Link>
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl font-bold italic">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <div
                key={i}
                className="rounded-2xl bg-gold/[0.03] p-6 ring-1 ring-gold/20 md:p-8"
              >
                <h3 className="mb-3 text-lg font-semibold">{item.q}</h3>
                <p className="leading-relaxed text-muted-foreground/80">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/10 bg-gradient-to-t from-secondary/30 to-transparent px-6 py-24 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-8 font-serif text-3xl font-bold italic md:text-5xl">
            {isAuthenticated ? 'Ready to enter?' : 'Ready to join?'}
          </h2>
          <Button
            asChild
            size="lg"
            className="group h-14 rounded-full bg-foreground px-10 text-base font-semibold text-background transition-all duration-300 hover:scale-105 hover:shadow-lg-dark active:scale-95"
          >
            <Link href={isAuthenticated ? '/the-consultation' : '#signup'}>
              {isAuthenticated ? 'Enter The Consultation' : 'Join free'}
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </>
  )
}
