import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/layout/footer'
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

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 px-6 text-center">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-accent/15 border border-accent/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent/90 glow-text mb-6">
            {hero.eyebrow}
          </span>
          <h1 className="font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
            {hero.headline}
          </h1>
          <p className="mt-8 text-2xl font-medium text-foreground/90 font-serif italic text-balance">
            {hero.subheadline}
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="group h-14 min-w-[200px] w-full sm:w-auto rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:shadow-lg-dark hover:scale-105 active:scale-95">
              <Link href={isAuthenticated ? '/fan-hub' : '#signup'}>
                {isAuthenticated ? hero.authenticatedCta : hero.primaryCta}
              </Link>
            </Button>
            {isAuthenticated ? (
              <Button asChild variant="outline" size="lg" className="group h-14 min-w-[200px] w-full sm:w-auto rounded-full border-accent/40 bg-accent/5 px-8 text-base font-semibold text-foreground transition-all duration-300 hover:bg-accent/15 hover:shadow-md-dark hover:scale-105 active:scale-95">
                <Link href="/listen">
                  Keep listening
                </Link>
              </Button>
            ) : (
              <Button asChild variant="outline" size="lg" className="group h-14 min-w-[200px] w-full sm:w-auto rounded-full border-accent/40 bg-accent/5 px-8 text-base font-semibold text-foreground transition-all duration-300 hover:bg-accent/15 hover:shadow-md-dark hover:scale-105 active:scale-95">
                <Link href="/auth/login">
                  {hero.signInCta}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* "Why this exists" Section */}
      <section className="py-16 md:py-24 px-6 bg-secondary/10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold italic mb-6">{why.headline}</h2>
          <p className="font-serif text-2xl md:text-4xl italic leading-relaxed text-foreground/90 text-balance">
            {why.body}
          </p>
        </div>
      </section>

      {/* "What Fan Access delivers" Section */}
      <section className="py-20 md:py-28 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold italic">What Fan Access delivers</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-[2rem] border border-border/20 bg-secondary/20 p-10 shadow-xl-dark">
              <span className="inline-flex rounded-full bg-accent/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-accent/90 mb-5">
                {featuredBenefit.label}
              </span>
              <h3 className="text-3xl font-semibold leading-tight mb-5">{featuredBenefit.headline}</h3>
              <p className="text-muted-foreground/90 leading-relaxed">{featuredBenefit.description}</p>
            </div>
            <div className="grid gap-4">
              {benefits.map((item, i) => (
                <div key={i} className="group rounded-3xl bg-gradient-to-br from-secondary/50 to-secondary/20 p-8 ring-1 ring-border/20 transition-all duration-300 hover:ring-accent/40 hover:bg-secondary/40 shadow-lg-dark">
                  <item.icon className="h-8 w-8 text-accent/80 mb-5 transition-transform group-hover:scale-110 group-hover:text-accent" />
                  <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground/80 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* "Pick your lane" Section */}
      <section className="py-20 md:py-28 px-6 bg-secondary/10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold italic">Explore everything</h2>
            <p className="mt-4 text-muted-foreground">Music, videos, stories, and merch.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {lanes.map((lane, i) => (
              <Link key={i} href={lane.href} className="group flex items-center gap-6 p-6 md:p-8 rounded-2xl bg-background ring-1 ring-border/20 transition-all duration-300 hover:ring-accent/40 hover:shadow-xl-dark">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-secondary transition-colors group-hover:bg-accent/10">
                  <lane.icon className="h-6 w-6 text-foreground transition-colors group-hover:text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-1 group-hover:text-accent transition-colors">{lane.title}</h3>
                  <p className="text-sm text-muted-foreground/80">{lane.desc}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground/40 transition-all group-hover:translate-x-1 group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* "How this works" Section */}
      <section className="py-20 md:py-28 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold italic">How this works</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-6 left-24 right-24 h-px bg-border/40" />
            
            {steps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-background font-bold text-lg mb-6 shadow-lg shadow-accent/20 ring-4 ring-background">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground/80">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connection / Auth Section */}
      <section id="signup" className="py-20 md:py-28 px-6">
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary/70 to-secondary/30 px-8 py-20 md:px-20 shadow-xl-dark ring-1 ring-border/20 text-center">
            {/* Background decoration */}
            <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-accent/8 blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
            <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-accent/6 blur-3xl animate-pulse-glow" />
            
            <div className="relative z-10 mx-auto max-w-xl">
              {isAuthenticated ? (
                <>
                  <h2 className="font-serif text-4xl font-bold italic leading-tight sm:text-5xl">
                    You&apos;re already in
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-muted-foreground/80">
                    Your account is active. Head straight into Fan Hub or keep exploring the music while you wait for the next private drop.
                  </p>

                  <div className="mt-10 flex flex-col gap-4">
                    <Button asChild size="lg" className="h-14 w-full rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:shadow-lg-dark hover:scale-[1.02] active:scale-[0.98]">
                      <Link href="/fan-hub">
                        Enter Fan Hub
                      </Link>
                    </Button>

                    <Button asChild variant="outline" size="lg" className="h-14 w-full rounded-full border-accent/40 bg-accent/5 px-8 text-base font-semibold text-foreground transition-all duration-300 hover:bg-accent/15 hover:shadow-md-dark hover:scale-[1.02] active:scale-[0.98]">
                      <Link href="/listen">
                        Explore the catalog
                      </Link>
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="font-serif text-4xl font-bold italic leading-tight sm:text-5xl">
                    {signup.headline}
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-muted-foreground/80">
                    {signup.subheadline}
                  </p>

                  <div className="mt-10 flex flex-col gap-4">
                    {/* Google Auth Button */}
                    <Button asChild size="lg" className="h-14 w-full rounded-full bg-white px-8 text-base font-semibold text-black transition-all duration-300 hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98]">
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

                    <div className="relative my-4 flex items-center justify-center">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-border/40" />
                      </div>
                      <div className="relative bg-background/5 px-4 text-xs font-medium uppercase tracking-widest text-muted-foreground backdrop-blur-sm">
                        Or
                      </div>
                    </div>

                    {/* Email Sign Up Button */}
                    <Button asChild size="lg" className="h-14 w-full rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:shadow-lg-dark hover:scale-[1.02] active:scale-[0.98]">
                      <Link href="/auth/sign-up">
                        <Mail className="mr-3 h-5 w-5" />
                        {signup.button}
                      </Link>
                    </Button>
                  </div>

                  <p className="mt-8 text-sm font-medium text-muted-foreground">
                    <Link href="/auth/login" className="text-accent hover:underline underline-offset-4 transition-colors">
                      {signup.signInText}
                    </Link>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28 px-6">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold italic">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <div key={i} className="p-6 md:p-8 rounded-2xl bg-secondary/20 ring-1 ring-border/20">
                <h3 className="text-lg font-semibold mb-3">{item.q}</h3>
                <p className="text-muted-foreground/80 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Band */}
      <section className="py-24 px-6 text-center border-t border-border/10 bg-gradient-to-t from-secondary/30 to-transparent">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-3xl md:text-5xl font-bold italic mb-8">Ready to join?</h2>
          <Button asChild size="lg" className="group h-14 rounded-full bg-foreground px-10 text-base font-semibold text-background transition-all duration-300 hover:shadow-lg-dark hover:scale-105 active:scale-95">
            <Link href="#signup">
              Join free
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </>
  )
}
