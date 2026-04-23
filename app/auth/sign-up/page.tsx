'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Disc3, Eye, EyeOff, Loader2, ShieldCheck, Sparkles, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CONSULTATION_RELEASE } from '@/lib/consultation-release'
import { createClient } from '@/lib/supabase/client'
import { FAN_ACCESS_COPY } from '@/lib/fan-access'

const signUpCopy = FAN_ACCESS_COPY.signUpPage

function getOnboardingRedirectUrl(origin: string) {
  const baseRedirect =
    process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
    `${origin}/auth/callback`

  const redirectUrl = new URL(baseRedirect)
  redirectUrl.searchParams.set('next', '/fan-hub/welcome')
  return redirectUrl.toString()
}

export default function SignUpPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingProvider, setLoadingProvider] = useState<'email' | 'google' | null>(null)
  const trimmedName = name.trim()
  const firstName = trimmedName.split(/\s+/)[0] || 'You'
  const memberHandle = (
    trimmedName
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, '-')
      .replace(/-{2,}/g, '-')
      .replace(/^-|-$/g, '')
      || email.split('@')[0]
      || 'fan'
  ).slice(0, 20)
  const provider = searchParams.get('provider')

  const handleGoogleSignUp = async () => {
    const supabase = createClient()
    setIsLoading(true)
    setLoadingProvider('google')
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: getOnboardingRedirectUrl(window.location.origin),
        },
      })

      if (error) throw error
    } catch (oauthError: unknown) {
      setError(
        oauthError instanceof Error
          ? oauthError.message
          : 'An error occurred with Google Sign-Up'
      )
      setIsLoading(false)
      setLoadingProvider(null)
    }
  }

  useEffect(() => {
    if (provider === 'google') {
      void handleGoogleSignUp()
    }
  }, [provider])

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setLoadingProvider('email')
    setError(null)

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      setLoadingProvider(null)
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      setIsLoading(false)
      setLoadingProvider(null)
      return
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: getOnboardingRedirectUrl(window.location.origin),
          data: {
            full_name: name,
            onboarding_completed: false,
          },
        },
      })
      if (error) throw error
      const params = new URLSearchParams()
      if (trimmedName) {
        params.set('name', trimmedName)
      }
      router.push(`/auth/sign-up-success${params.toString() ? `?${params.toString()}` : ''}`)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsLoading(false)
      setLoadingProvider(null)
    }
  }

  return (
    <div className="auth-safe-shell relative pt-20 md:pt-24">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_02-04-2026-10-47-19-2LVM57VIqnUKlJrzXt9okVc0cpbSTI.jpeg"
          alt="Trey Trizzy exclusive members area"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="auth-safe-content relative flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 backdrop-blur-sm">
              <Star className="h-7 w-7 text-accent" />
            </div>
            <h1 className="font-serif text-3xl font-bold">{signUpCopy.headline}</h1>
            <p className="mt-2 text-muted-foreground">
              {signUpCopy.subheadline}
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold/80">
              {CONSULTATION_RELEASE.liveBannerMessage}. {CONSULTATION_RELEASE.liveSubMessage}.
            </p>
          </div>

          {/* Day Ones badge */}
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/5 p-4">
            <Star className="h-5 w-5 flex-shrink-0 text-accent" />
            <div>
              <p className="text-sm font-medium">{signUpCopy.dayOneHeadline}</p>
              <p className="text-xs text-muted-foreground">
                {signUpCopy.dayOneSubtext}
              </p>
            </div>
          </div>

          <div className="mb-6 overflow-hidden rounded-[1.6rem] border border-white/10 bg-black/30 shadow-xl-dark">
            <div className="border-b border-white/10 bg-white/[0.03] px-5 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent/90">
                Personal connection preview
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold italic text-foreground">
                From artist hub to your side of the world.
              </h2>
            </div>

            <div className="space-y-4 px-5 py-5">
              <div className="rounded-[1.2rem] border border-accent/20 bg-accent/8 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">
                  Your member identity
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/20 text-sm font-semibold text-accent">
                    {firstName.slice(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{trimmedName || 'Your name here'}</p>
                    <p className="text-xs text-muted-foreground">@{memberHandle || 'your-handle'}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-foreground/85">
                  This becomes the identity you carry through Fan Hub, comments, exclusive drops, and the member side of the Trey Trizzy experience.
                </p>
              </div>

              <div className="grid gap-3">
                {[
                  {
                    icon: Disc3,
                    title: 'Hear the next move first',
                    body: 'Your account becomes the direct line for early music, private drops, and members-first moments.',
                  },
                  {
                    icon: Sparkles,
                    title: 'Make Fan Hub feel like yours',
                    body: 'You will be able to shape your profile, add an avatar, and give your presence a recognizable feel inside the app.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Stay close without the noise',
                    body: 'The experience shifts from public artist site to a quieter, more personal lane built for real supporters.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3 rounded-[1.2rem] border border-white/10 bg-white/[0.03] p-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <item.icon className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.title}</p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-6 rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
              {error}
            </div>
          )}

          <Button
            type="button"
            onClick={handleGoogleSignUp}
            className="mb-6 h-12 w-full rounded-full bg-white text-black hover:bg-gray-100"
            disabled={isLoading}
          >
            {isLoading && loadingProvider === 'google' ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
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
            )}
            Continue with Google
          </Button>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with email
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSignUp} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="What should Trey call you?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 rounded-lg border-border/50 bg-secondary"
                disabled={isLoading}
              />
              <p className="text-xs leading-5 text-muted-foreground">
                We use this to make the members side of the site feel personal the moment you step in.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder={signUpCopy.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 rounded-lg border-border/50 bg-secondary"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="h-12 rounded-lg border-border/50 bg-secondary pr-12"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                className="h-12 rounded-lg border-border/50 bg-secondary"
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              className="h-12 w-full rounded-full bg-foreground text-background hover:bg-foreground/90"
              disabled={isLoading}
            >
              {isLoading && loadingProvider === 'email' ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  {signUpCopy.button}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </form>

          {/* Links */}
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link
                href="/auth/login"
                className="text-foreground underline-offset-4 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>

          <div className="mt-4 text-center">
            <Link
              href="/fan-access"
              className="text-sm text-muted-foreground underline-offset-4 hover:underline"
            >
              Back to Fan Access
            </Link>
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            By continuing, you agree to our Terms and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  )
}
