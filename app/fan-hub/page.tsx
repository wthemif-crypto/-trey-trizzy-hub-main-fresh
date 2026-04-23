
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import {
  ArrowRight,
  BookOpen,
  Headphones,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { FanHubEntryOverlay } from '@/components/fan-hub/fan-hub-entry-overlay'
import { ProfileManager } from '@/components/fan-hub/profile-manager'
import {
  posts,
  releases,
  videos,
  RELEASE_COVER_ART,
  VIDEO_DATA,
} from '@/lib/data'
import {
  leaveMeBeExclusiveHref,
  leaveMeBeExclusiveRelease,
} from '@/lib/fan-exclusives'
import { getFanHubGreeting } from '@/lib/get-consultation-greeting'
import { getDisplayName, type UserProfile } from '@/lib/get-display-name'
import { siteImages } from '@/lib/site-images'
import { createClient } from '@/lib/supabase/server'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Fan Hub',
  description:
    'A members-only world inside Trey Trizzy where the music, visuals, and meaning arrive before they go public.',
}

const merchLifestyleImages = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9316-yKeMOHzZYixYHOGEVuEWQRcwT2QkO1.jpeg',
    alt: 'Trey Trizzy fashion - desert style',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9244.png-exErsXyvGUMv9bn2JKPPTnDjAiZmfE.jpeg',
    alt: 'Trey Trizzy fashion - spring collection',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-38-34-uMslUibsgbVR8BbwBOgA4Hfr7kYGJm.jpeg',
    alt: 'Trey Trizzy fashion - performance style',
  },
]

const vibeToneMap: Record<
  string,
  { badge: string; chip: string; orb: string; firstMoveShell: string }
> = {
  'late-night-cinematic': {
    badge: 'border-violet-400/30 bg-violet-500/12 text-violet-200',
    chip: 'border-violet-400/20 bg-violet-500/10 text-violet-200',
    orb: 'bg-violet-500/16',
    firstMoveShell:
      'border-violet-400/20 bg-[linear-gradient(180deg,rgba(109,40,217,0.18),rgba(12,12,18,0.96))]',
  },
  'first-listen-energy': {
    badge: 'border-cyan-400/30 bg-cyan-500/12 text-cyan-200',
    chip: 'border-cyan-400/20 bg-cyan-500/10 text-cyan-200',
    orb: 'bg-cyan-500/16',
    firstMoveShell:
      'border-cyan-400/20 bg-[linear-gradient(180deg,rgba(6,182,212,0.18),rgba(12,12,18,0.96))]',
  },
  'artist-world-access': {
    badge: 'border-amber-400/30 bg-amber-500/12 text-amber-100',
    chip: 'border-amber-400/20 bg-amber-500/10 text-amber-100',
    orb: 'bg-amber-500/16',
    firstMoveShell:
      'border-amber-400/20 bg-[linear-gradient(180deg,rgba(245,158,11,0.18),rgba(12,12,18,0.96))]',
  },
}

type FeatureCardProps = {
  href: string
  eyebrow: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  className?: string
  priority?: boolean
  unoptimized?: boolean
}

function FeatureCard({
  href,
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  className,
  priority = false,
  unoptimized = false,
}: FeatureCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group relative overflow-hidden rounded-[2rem] border border-border/20 bg-background/70 shadow-xl-dark transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-2xl-dark',
        className,
      )}
    >
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority={priority}
          unoptimized={unoptimized}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent" />
      </div>

      <div className="relative flex min-h-[22rem] flex-col justify-end p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
          {eyebrow}
        </p>
        <h3 className="mt-4 max-w-xl font-serif text-3xl font-bold italic leading-tight text-balance md:text-4xl">
          {title}
        </h3>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground/85 md:text-base">
          {description}
        </p>
        <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-foreground transition-colors group-hover:text-accent">
          Enter
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}

type ActionCardProps = {
  href: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  icon: LucideIcon
}

function ActionCard({
  href,
  title,
  description,
  imageSrc,
  imageAlt,
  icon: Icon,
}: ActionCardProps) {
  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-[1.75rem] border border-border/20 bg-gradient-to-br from-secondary/45 via-background/90 to-background shadow-lg-dark transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-xl-dark"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10">
            <Icon className="h-5 w-5 text-accent" />
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground/60 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent" />
        </div>

        <h3 className="mt-6 text-2xl font-semibold">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground/80">
          {description}
        </p>
      </div>
    </Link>
  )
}

function FanHubQuickNav({ className }: { className?: string }) {
  const navItems = [
    {
      href: '/fan-hub/vault',
      title: 'Vault',
      description: 'Exclusive tracks and downloads only for members.',
    },
    {
      href: '/watch',
      title: 'Videos',
      description: 'Official music videos and behind-the-scenes content.',
    },
    {
      href: '/listen',
      title: 'Listen',
      description: 'Stream all the music.',
    },
    {
      href: '/read',
      title: 'Stories',
      description: 'Notes and stories behind the songs.',
    },
  ]

  return (
    <div
      className={cn(
        'mt-10 grid gap-3 sm:grid-cols-2 sm:mt-12 sm:gap-4',
        className,
      )}
    >
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-[1.4rem] border border-border/20 bg-background/75 px-4 py-4.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent/10 sm:rounded-[1.75rem] sm:px-5 sm:py-6"
        >
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent/80 sm:text-sm sm:tracking-[0.2em]">
            {item.title}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground/85">
            {item.description}
          </p>
        </Link>
      ))}
    </div>
  )
}

export default async function FanHubPage({
  searchParams,
}: {
  searchParams?: Promise<{ entry?: string | string[] }>
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('username, display_name, full_name, avatar_url')
    .eq('id', user.id)
    .maybeSingle()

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

  const displayName = getDisplayName(userProfile)
  const fanHubGreeting = getFanHubGreeting(userProfile)
  const overlayDisplayName = displayName ?? 'Fan'

  const username =
    profile?.username?.trim() ||
    user.email?.split('@')[0]?.toLowerCase().replace(/[^a-z0-9._-]+/g, '-') ||
    'fan'

  const onboardingVibe =
    typeof user.user_metadata?.onboarding_vibe === 'string'
      ? user.user_metadata.onboarding_vibe
      : ''
  const onboardingPriority =
    typeof user.user_metadata?.onboarding_priority === 'string'
      ? user.user_metadata.onboarding_priority
      : ''
  const onboardingConnection =
    typeof user.user_metadata?.onboarding_connection === 'string'
      ? user.user_metadata.onboarding_connection
      : ''
  const onboardingInterests = Array.isArray(
    user.user_metadata?.onboarding_interests,
  )
    ? user.user_metadata.onboarding_interests.filter(
        (item): item is string => typeof item === 'string',
      )
    : []

  const resolvedSearchParams = searchParams ? await searchParams : undefined
  const entryParam = Array.isArray(resolvedSearchParams?.entry)
    ? resolvedSearchParams.entry[0]
    : resolvedSearchParams?.entry

  const vibeTone =
    vibeToneMap[onboardingVibe] ?? {
      badge: 'border-accent/30 bg-accent/10 text-accent/90',
      chip: 'border-accent/20 bg-accent/10 text-accent/90',
      orb: 'bg-accent/10',
      firstMoveShell:
        'border-accent/20 bg-[linear-gradient(180deg,rgba(132,92,255,0.18),rgba(12,12,18,0.96))]',
    }

  const memberSince = user.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : null

  const featuredRelease =
    releases.find((release) => release.id === '3') ?? releases[0]
  const featuredReleaseArt =
    RELEASE_COVER_ART[featuredRelease.id] ??
    featuredRelease.coverArtUrl ??
    siteImages.releases

  const vaultExclusiveArt =
    leaveMeBeExclusiveRelease.coverArtUrl ?? siteImages.releases

  const visualWorldVideo =
    videos.find((video) => video.id === '3') ?? videos[0]
  const visualWorldThumb =
    VIDEO_DATA[visualWorldVideo.id]?.thumbnail ??
    visualWorldVideo.thumbnailUrl ??
    siteImages.story

  const featuredVideo = videos.find((video) => video.id === '1') ?? videos[0]
  const featuredVideoThumb =
    VIDEO_DATA[featuredVideo.id]?.thumbnail ??
    featuredVideo.thumbnailUrl ??
    siteImages.heroDesktop

  const vaultRelease =
    releases.find((release) => release.id === '4') ?? releases[0]
  const vaultReleaseArt =
    RELEASE_COVER_ART[vaultRelease.id] ??
    vaultRelease.coverArtUrl ??
    siteImages.story

  const privateNotesPost =
    posts.find((post) => post.slug === 'making-of-box') ?? posts[0]
  const rootsPost =
    posts.find((post) => post.slug === 'behind-grandmas') ??
    posts[1] ??
    posts[0]
  const pressPost = posts.find((post) => post.isFeatured) ?? posts[0]
  const merchSpotlight = merchLifestyleImages[2]

  const secondaryHeroCta =
    fanHubGreeting.variant === 'returning'
      ? {
          href: '/the-consultation/album-book',
          label: fanHubGreeting.secondaryCtaLabel,
        }
      : {
          href: '/the-consultation/lookbook',
          label: fanHubGreeting.secondaryCtaLabel,
        }

  const firstMove =
    onboardingPriority === 'Hear new music first'
      ? {
          label: fanHubGreeting.primaryCtaLabel,
          href: `/listen/${featuredRelease.id}`,
          eyebrow: 'First move',
          title: 'Press play before the public catches up.',
          description:
            'Start with the record that belongs at the center of your access experience right now.',
        }
      : onboardingPriority === 'Get the private drops'
        ? {
            label: 'Open the Vault',
            href: '/fan-hub/vault',
            eyebrow: 'First move',
            title: 'Go straight to what stays private.',
            description:
              'Your lane is leaning into exclusive cuts, download moments, and members-only access first.',
          }
        : onboardingPriority === 'Stay close to the rollout story'
          ? {
              label: 'Read the note',
              href: `/read/${privateNotesPost.slug}`,
              eyebrow: 'First move',
              title: 'Start with the story behind the move.',
              description:
                'The context, notes, and emotion behind the rollout are where your access should begin.',
            }
          : onboardingPriority === 'Watch visuals and artist moments'
            ? {
                label: `Watch ${featuredVideo.title}`,
                href: `/watch/${featuredVideo.id}`,
                eyebrow: 'First move',
                title: 'Enter through the visual world.',
                description:
                  'Your space is tuned toward artist presence, imagery, and the moments that give the records atmosphere.',
              }
            : {
                label: fanHubGreeting.primaryCtaLabel,
                href: `/listen/${featuredRelease.id}`,
                eyebrow: 'First move',
                title: 'Start where the music opens the door.',
                description:
                  'Let the first step inside your lane feel immediate, personal, and tied to the current Trey Trizzy moment.',
              }

  const preferenceChips =
    onboardingVibe || onboardingConnection || onboardingInterests.length > 0 ? (
      <div className="grid max-w-lg grid-cols-1 gap-2.5 min-[390px]:grid-cols-2 sm:flex sm:max-w-xl sm:flex-wrap sm:gap-3">
        {onboardingVibe ? (
          <span
            className={cn(
              'flex min-h-[3rem] items-center justify-center rounded-full border px-4 py-3 text-center text-[11px] font-semibold uppercase leading-tight tracking-[0.17em] sm:min-h-0 sm:w-auto sm:justify-start sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.2em]',
              vibeTone.chip,
            )}
          >
            {onboardingVibe.replace(/-/g, ' ')}
          </span>
        ) : null}
        {onboardingConnection ? (
          <span className="flex min-h-[3rem] items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-center text-[11px] font-semibold uppercase leading-tight tracking-[0.17em] text-foreground/85 sm:min-h-0 sm:w-auto sm:justify-start sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.2em]">
            {onboardingConnection}
          </span>
        ) : null}
        {onboardingInterests.slice(0, 2).map((interest) => (
          <span
            key={interest}
            className="flex min-h-[3rem] items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-center text-[11px] font-semibold uppercase leading-tight tracking-[0.17em] text-muted-foreground sm:min-h-0 sm:w-auto sm:justify-start sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.2em]"
          >
            {interest}
          </span>
        ))}
      </div>
    ) : null

  return (
    <>
      <FanHubEntryOverlay
        displayName={overlayDisplayName}
        firstMoveLabel={firstMove.label}
        vibeToneClass={
          entryParam === 'onboarding' ? vibeTone.firstMoveShell : ''
        }
      />

      <section className="fan-hub-hero-shell relative overflow-hidden md:min-h-[100dvh]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 hidden md:block">
            <Image
              src={siteImages.heroDesktop}
              alt="Trey Trizzy members-only hero"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>

          <div className="absolute inset-0 md:hidden">
            <Image
              src={siteImages.heroMobile}
              alt="Trey Trizzy members-only hero"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>

          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={siteImages.heroDesktop}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/videos/trey-oh-my.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/55 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-background/25" />
          <div
            className={cn(
              'absolute left-1/2 top-10 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full blur-[150px]',
              vibeTone.orb,
            )}
          />
          <div className="absolute -left-20 bottom-20 h-72 w-72 rounded-full bg-secondary/50 blur-[130px]" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-6 sm:px-6 sm:pb-24 sm:pt-10 md:pb-32 md:pt-40">
          <div className="grid min-w-0 gap-12 xl:grid-cols-[1.02fr_0.98fr] xl:items-end xl:gap-10">
            <div className="max-w-3xl">
              <span
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.24em]',
                  vibeTone.badge,
                )}
              >
                <Lock className="h-3.5 w-3.5" />
                {fanHubGreeting.eyebrow}
              </span>

              <h1 className="mt-7 max-w-4xl font-serif text-[3.2rem] font-bold italic leading-[0.94] text-balance sm:mt-8 sm:text-5xl md:text-7xl xl:text-[5.75rem]">
                {fanHubGreeting.heading}
              </h1>

              <p className="mt-5 max-w-2xl text-[1.01rem] leading-[1.72] text-muted-foreground/80 sm:mt-7 sm:text-lg sm:leading-relaxed md:text-xl">
                {fanHubGreeting.subtext}
              </p>

              <p className="mt-5 max-w-2xl font-serif text-[1.72rem] italic leading-[1.12] text-foreground/90 text-balance sm:mt-6 sm:text-2xl">
                New music. Before anyone else.
              </p>

              <div className="mt-7 flex max-w-xl flex-col gap-2.5 sm:mt-10 sm:flex-row sm:gap-4">
                <Button
                  asChild
                  size="lg"
                  className="h-15 w-full justify-center rounded-full bg-foreground px-6 text-base font-semibold text-background shadow-[0_18px_40px_rgba(12,12,18,0.36)] transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98] sm:w-auto sm:px-8"
                >
                  <Link href={`/listen/${featuredRelease.id}`}>
                    {fanHubGreeting.primaryCtaLabel}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-10 w-full justify-center self-start rounded-full border-accent/25 bg-accent/5 px-4 text-sm font-medium transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark sm:h-15 sm:w-auto sm:px-8 sm:text-base sm:font-semibold"
                >
                  <Link href={secondaryHeroCta.href}>
                    {secondaryHeroCta.label}
                  </Link>
                </Button>
              </div>

              <FanHubQuickNav className="mt-8 md:hidden" />

              <div className="mt-6 sm:mt-8">{preferenceChips}</div>

              <div
                className={cn(
                  'mt-10 hidden max-w-2xl rounded-[1.5rem] border p-5 shadow-xl-dark sm:mt-10 sm:block sm:rounded-[1.6rem] sm:p-5',
                  vibeTone.firstMoveShell,
                )}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
                  {firstMove.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-[1.65rem] font-bold italic leading-tight text-foreground sm:text-[1.9rem] md:text-3xl">
                  {firstMove.title}
                </h2>
                <p className="mt-4 text-sm leading-6 text-muted-foreground/82">
                  {firstMove.description}
                </p>
                <div className="mt-6">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 w-full rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:bg-foreground/90 sm:w-auto"
                  >
                    <Link href={firstMove.href}>
                      {firstMove.label}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <FanHubQuickNav className="hidden md:grid" />

              <p className="mt-7 hidden text-sm uppercase tracking-[0.2em] text-muted-foreground/60 sm:mt-6 sm:block sm:tracking-[0.22em]">
                {onboardingPriority || 'Member benefits'} |{' '}
                {onboardingConnection || 'Personal access'} | Exclusive content
              </p>
            </div>

            <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-6">
              <Link
                href={`/read/${privateNotesPost.slug}`}
                className="group relative overflow-hidden rounded-[2rem] border border-border/20 bg-background/65 shadow-xl-dark sm:col-span-2"
              >
                <div className="absolute inset-0">
                  <Image
                    src={privateNotesPost.coverImageUrl ?? siteImages.story}
                    alt={privateNotesPost.title}
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/5" />
                </div>

                <div className="relative flex min-h-[18rem] flex-col justify-end p-5 sm:min-h-[20rem] sm:p-6 md:min-h-[24rem] md:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                    Private Notes
                  </p>
                  <h2 className="mt-4 max-w-2xl font-serif text-3xl font-bold italic leading-tight text-balance md:text-4xl">
                    {privateNotesPost.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground/85 md:text-base">
                    {privateNotesPost.excerpt}
                  </p>
                </div>
              </Link>

              <Link
                href={leaveMeBeExclusiveHref}
                className="group relative overflow-hidden rounded-[1.75rem] border border-border/20 bg-background/65 shadow-lg-dark"
              >
                <div className="absolute inset-0">
                  <Image
                    src={vaultExclusiveArt}
                    alt={`${leaveMeBeExclusiveRelease.title} cover art`}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                </div>

                <div className="relative flex min-h-[15rem] flex-col justify-end p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
                    Vault first listen
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-bold italic">
                    {leaveMeBeExclusiveRelease.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground/80">
                    A members-only cut that did not make the album, but still
                    needed a room of its own.
                  </p>
                </div>
              </Link>

              <Link
                href={`/watch/${featuredVideo.id}`}
                className="group relative overflow-hidden rounded-[1.75rem] border border-border/20 bg-background/65 shadow-lg-dark"
              >
                <div className="absolute inset-0">
                  <Image
                    src={featuredVideoThumb}
                    alt={featuredVideo.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                </div>

                <div className="relative flex min-h-[15rem] flex-col justify-end p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
                    Visual World
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-bold italic">
                    {featuredVideo.title}
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 sm:py-10 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="rounded-[2rem] border border-border/20 bg-gradient-to-br from-secondary/55 via-background/90 to-background p-6 shadow-xl-dark sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                Your Account
              </p>
              <h2 className="mt-6 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
                You&apos;re in.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground/80 md:text-lg">
                Your Fan Access membership is active. You have access to
                exclusive tracks, early releases, and member-only content.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                <div className="rounded-[1.5rem] border border-border/20 bg-background/70 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
                    Email
                  </p>
                  <p className="mt-3 break-all text-sm font-medium leading-relaxed text-foreground">
                    {user.email}
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-border/20 bg-background/70 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
                    Joined
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-foreground">
                    {memberSince ?? 'Just now'}
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-accent/20 bg-accent/10 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/45">
                    <ShieldCheck className="h-5 w-5 text-accent" />
                  </div>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-foreground">
                    Active member
                  </p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-border/20 bg-background/70 shadow-xl-dark">
              <Image
                src={siteImages.galleryStudio}
                alt="Trey Trizzy in the studio"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="relative flex min-h-[22rem] flex-col justify-end p-6 md:min-h-[26rem] md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                  Behind the Scenes
                </p>
                <h3 className="mt-4 max-w-xl font-serif text-3xl font-bold italic leading-tight text-balance md:text-4xl">
                  Where the music gets made.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 sm:py-10 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-border/20 bg-gradient-to-br from-secondary/35 via-background/95 to-background p-6 shadow-xl-dark sm:p-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                Your Profile
              </p>
              <h2 className="font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl">
                Make Fan Hub feel like it knows you.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground/80">
                Shape the identity that follows you through comments, exclusives,
                and every members-only corner of Trey&apos;s world.
              </p>
            </div>

            <div className="mt-8">
              <ProfileManager
                initialEmail={user.email || ''}
                initialDisplayName={displayName ?? ''}
                initialUsername={username}
                initialAvatarUrl={profile?.avatar_url ?? null}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 sm:py-10 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border/20 shadow-xl-dark">
            <div className="absolute inset-0">
              <Image
                src={siteImages.story}
                alt="Fan Hub Vault preview"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/88 to-background/50" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
            </div>

            <div className="relative grid min-w-0 gap-8 px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                  The Vault
                </p>
                <h2 className="mt-5 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-6xl">
                  Exclusive downloads.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground/85">
                  Tracks, writing, and visuals that are only available to members.
                  Download them here.
                </p>
                <p className="mt-5 max-w-xl font-serif text-2xl italic leading-relaxed text-foreground/90 text-balance">
                  Music you will not find anywhere else.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98]"
                  >
                    <Link href="/fan-hub/vault">
                      Open the Vault
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-14 rounded-full border-accent/35 bg-accent/5 px-8 text-base font-semibold transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark"
                  >
                    <Link href={`/read/${privateNotesPost.slug}`}>
                      Read the note first
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                <div className="group relative overflow-hidden rounded-[1.75rem] border border-border/20 bg-background/70 shadow-lg-dark sm:col-span-2">
                  <div className="absolute inset-0">
                    <Image
                      src={privateNotesPost.coverImageUrl ?? siteImages.story}
                      alt={privateNotesPost.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />
                  </div>

                  <div className="relative flex min-h-[16rem] flex-col justify-end p-5 md:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
                      Private Writing
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-bold italic leading-tight text-balance">
                      {privateNotesPost.title}
                    </h3>
                  </div>
                </div>

                <div className="group relative overflow-hidden rounded-[1.75rem] border border-border/20 bg-background/70 shadow-lg-dark">
                  <div className="absolute inset-0">
                    <Image
                      src={vaultReleaseArt}
                      alt={`${vaultRelease.title} cover art`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent" />
                  </div>

                  <div className="relative flex min-h-[13rem] flex-col justify-end p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
                      Audio Kept Close
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-bold italic leading-tight">
                      {vaultRelease.title}
                    </h3>
                  </div>
                </div>

                <div className="group relative overflow-hidden rounded-[1.75rem] border border-border/20 bg-background/70 shadow-lg-dark">
                  <div className="absolute inset-0">
                    <Image
                      src={visualWorldThumb}
                      alt={visualWorldVideo.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent" />
                  </div>

                  <div className="relative flex min-h-[13rem] flex-col justify-end p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
                      Visual Archive
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-bold italic leading-tight">
                      {visualWorldVideo.title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
              Member Content
            </p>
            <h2 className="mt-5 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
              Exclusive to Fan Access members.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground/80">
              Tracks, videos, photos, and stories that are only available here.
            </p>
          </div>

          <div className="mt-12 grid gap-4 xl:grid-cols-12">
            <FeatureCard
              href={leaveMeBeExclusiveHref}
              eyebrow="Vault exclusive"
              title={leaveMeBeExclusiveRelease.title}
              description={
                leaveMeBeExclusiveRelease.description ??
                'A members-only record that stays private before the album arrives.'
              }
              imageSrc={vaultExclusiveArt}
              imageAlt={`${leaveMeBeExclusiveRelease.title} artwork`}
              className="xl:col-span-4"
              unoptimized
            />

            <FeatureCard
              href={`/watch/${visualWorldVideo.id}`}
              eyebrow="Visual World"
              title={visualWorldVideo.title}
              description={
                visualWorldVideo.description ??
                'A visual entrance into the darker, more cinematic side of the artist world.'
              }
              imageSrc={visualWorldThumb}
              imageAlt={visualWorldVideo.title}
              className="xl:col-span-8"
            />

            <FeatureCard
              href={`/read/${rootsPost.slug}`}
              eyebrow="Behind the Scenes"
              title={rootsPost.title}
              description={rootsPost.excerpt}
              imageSrc={rootsPost.coverImageUrl ?? siteImages.about}
              imageAlt={rootsPost.title}
              className="xl:col-span-7"
            />

            <FeatureCard
              href={`/read/${privateNotesPost.slug}`}
              eyebrow="Private Notes"
              title={privateNotesPost.title}
              description={privateNotesPost.excerpt}
              imageSrc={privateNotesPost.coverImageUrl ?? siteImages.story}
              imageAlt={privateNotesPost.title}
              className="xl:col-span-5"
            />

            <FeatureCard
              href="/gallery"
              eyebrow="Photo Gallery"
              title="Behind the scenes."
              description="Photos from the studio, shoots, and around Memphis."
              imageSrc={siteImages.galleryRooftop}
              imageAlt="Trey Trizzy rooftop image"
              className="xl:col-span-12"
            />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-secondary/10 px-4 py-16 sm:px-6 sm:py-20 md:py-28">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-secondary/50 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                What You Get
              </p>
              <h2 className="mt-5 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-6xl">
                Early music. Exclusive content. Real access.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground/80">
                Fan Hub is where you get tracks before they go public, exclusive
                photos, and the stories behind the music.
              </p>
              <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-relaxed text-foreground/90 text-balance">
                The good stuff, only for members.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  src: siteImages.galleryCityscape,
                  alt: 'Trey Trizzy cityscape image',
                  label: 'Cityscape',
                },
                {
                  src: siteImages.galleryRooftop,
                  alt: 'Trey Trizzy rooftop image',
                  label: 'Rooftop',
                },
                {
                  src: siteImages.galleryStudio,
                  alt: 'Trey Trizzy studio image',
                  label: 'Studio',
                },
              ].map((image) => (
                <div
                  key={image.label}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-border/20 bg-background/70 shadow-lg-dark"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent/80">
                      {image.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
              Explore
            </p>
            <h2 className="mt-5 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
              More to check out.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground/80">
              Listen to music, watch videos, read stories, or shop merch.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <ActionCard
              href="/listen"
              title="Listen"
              description="Stream all the music."
              imageSrc={featuredReleaseArt}
              imageAlt={`${featuredRelease.title} artwork`}
              icon={Headphones}
            />

            <ActionCard
              href="/watch"
              title="Watch"
              description="Official music videos and more."
              imageSrc={featuredVideoThumb}
              imageAlt={featuredVideo.title}
              icon={Video}
            />

            <ActionCard
              href="/read"
              title="Read"
              description="Stories and updates."
              imageSrc={pressPost.coverImageUrl ?? siteImages.press}
              imageAlt={pressPost.title}
              icon={BookOpen}
            />

            <ActionCard
              href="/merch"
              title="Merch"
              description="Official gear coming soon."
              imageSrc={merchSpotlight.src}
              imageAlt={merchSpotlight.alt}
              icon={ShoppingBag}
            />
          </div>
        </div>
      </section>

      <section className="px-4 pb-[calc(9rem+env(safe-area-inset-bottom,0px))] sm:px-6 md:pb-36">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border/20 shadow-xl-dark">
            <div className="absolute inset-0">
              <Image
                src={siteImages.heroDesktop}
                alt="Trey Trizzy closing fan hub image"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/35" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            </div>

            <div className="relative px-5 py-12 sm:px-8 sm:py-14 md:px-16 md:py-20">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                  Stay Connected
                </p>
                <h2 className="mt-6 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-6xl">
                  More music is coming.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground/80">
                  As a Fan Access member, you will be first to hear new releases
                  and get exclusive content.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98]"
                  >
                    <Link href="/listen">
                      Move with the music
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-14 rounded-full border-accent/40 bg-accent/5 px-8 text-base font-semibold transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark"
                  >
                    <Link href="/watch">Stay in the visual world</Link>
                  </Button>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/65">
                  <span className="rounded-full border border-border/30 bg-background/40 px-4 py-2 backdrop-blur-sm">
                    Early access
                  </span>
                  <span className="rounded-full border border-border/30 bg-background/40 px-4 py-2 backdrop-blur-sm">
                    Exclusive tracks
                  </span>
                  <span className="rounded-full border border-border/30 bg-background/40 px-4 py-2 backdrop-blur-sm">
                    Behind the scenes
                  </span>
                  <span className="rounded-full border border-border/30 bg-background/40 px-4 py-2 backdrop-blur-sm">
                    Members only
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
