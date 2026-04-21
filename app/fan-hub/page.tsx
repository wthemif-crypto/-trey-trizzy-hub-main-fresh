import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import {
  ArrowRight,
  BookOpen,
  Clock,
  FileText,
  Headphones,
  Lock,
  Play,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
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

function FanHubQuickNav() {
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
    <div className="mt-10 grid gap-4 sm:grid-cols-2">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-[1.75rem] border border-border/20 bg-background/75 px-5 py-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent/10"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent/80">{item.title}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground/85">{item.description}</p>
        </Link>
      ))}
    </div>
  )
}

export default async function FanHubPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('username, display_name, avatar_url')
    .eq('id', user.id)
    .maybeSingle()

  const fullName =
    typeof user.user_metadata?.full_name === 'string'
      ? user.user_metadata.full_name.trim()
      : ''

  const displayName =
    profile?.display_name?.trim() ||
    fullName ||
    user.email?.split('@')[0] ||
    'Fan'
  const username =
    profile?.username?.trim() ||
    user.email?.split('@')[0]?.toLowerCase().replace(/[^a-z0-9._-]+/g, '-') ||
    'fan'

  const memberSince = user.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : null

  const featuredRelease = releases.find((release) => release.id === '3') ?? releases[0]
  const featuredReleaseArt =
    RELEASE_COVER_ART[featuredRelease.id] ??
    featuredRelease.coverArtUrl ??
    siteImages.releases

  const vaultExclusiveArt =
    leaveMeBeExclusiveRelease.coverArtUrl ??
    siteImages.releases

  const visualWorldVideo = videos.find((video) => video.id === '3') ?? videos[0]
  const visualWorldThumb =
    VIDEO_DATA[visualWorldVideo.id]?.thumbnail ??
    visualWorldVideo.thumbnailUrl ??
    siteImages.story

  const featuredVideo = videos.find((video) => video.id === '1') ?? videos[0]
  const featuredVideoThumb =
    VIDEO_DATA[featuredVideo.id]?.thumbnail ??
    featuredVideo.thumbnailUrl ??
    siteImages.heroDesktop
  const vaultRelease = releases.find((release) => release.id === '4') ?? releases[0]
  const vaultReleaseArt =
    RELEASE_COVER_ART[vaultRelease.id] ??
    vaultRelease.coverArtUrl ??
    siteImages.story

  const privateNotesPost =
    posts.find((post) => post.slug === 'making-of-box') ?? posts[0]
  const rootsPost =
    posts.find((post) => post.slug === 'behind-grandmas') ?? posts[1] ?? posts[0]
  const pressPost = posts.find((post) => post.isFeatured) ?? posts[0]
  const merchSpotlight = merchLifestyleImages[2]

  return (
    <>
      <section className="relative min-h-[90dvh] overflow-hidden md:min-h-[100dvh]">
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
          <div className="absolute left-1/2 top-10 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]" />
          <div className="absolute -left-20 bottom-20 h-72 w-72 rounded-full bg-secondary/50 blur-[130px]" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-[calc(7rem+env(safe-area-inset-bottom,0px))] pt-28 sm:px-6 sm:pt-32 md:pb-32 md:pt-40">
          <div className="grid min-w-0 gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-end xl:gap-10">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-accent/90">
                <Lock className="h-3.5 w-3.5" />
                Members Only
              </span>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground/70">
                Welcome back, {displayName}
              </p>

              <h1 className="mt-5 max-w-4xl font-serif text-4xl font-bold italic leading-[0.96] text-balance sm:text-5xl md:text-7xl xl:text-[5.75rem]">
                Your exclusive content is here.
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground/80 md:text-xl">
                As a Fan Access member, you get early music, exclusive tracks, 
                and content you will not find anywhere else.
              </p>

              <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-relaxed text-foreground/90 text-balance">
                New music. Before anyone else.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98]"
                >
                  <Link href={`/listen/${featuredRelease.id}`}>
                    Start with {featuredRelease.title}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-14 rounded-full border-accent/40 bg-accent/5 px-8 text-base font-semibold transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark"
                >
                  <Link href={`/watch/${featuredVideo.id}`}>Watch {featuredVideo.title}</Link>
                </Button>
              </div>

              <FanHubQuickNav />

              <p className="mt-6 text-sm uppercase tracking-[0.22em] text-muted-foreground/60">
                Member benefits | Early access | Exclusive content
              </p>
            </div>

              <div className="grid gap-6 min-w-0 sm:grid-cols-2">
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

                <div className="relative flex min-h-[20rem] flex-col justify-end p-6 md:min-h-[24rem] md:p-8">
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

                <div className="relative flex min-h-[16rem] flex-col justify-end p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
                    Vault first listen
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-bold italic">
                    {leaveMeBeExclusiveRelease.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground/80">
                    A members-only cut that did not make the album, but still needed a room of its own.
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

                <div className="relative flex min-h-[16rem] flex-col justify-end p-5">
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
                  <p className="mt-3 text-sm font-medium leading-relaxed text-foreground break-all">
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
                Create the profile fans will recognize.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground/80">
                Set the name, handle, and avatar that appear with your community activity across Fan Access and Fan Hub.
              </p>
            </div>

            <div className="mt-8">
              <ProfileManager
                initialEmail={user.email || ''}
                initialDisplayName={displayName}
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

              <div className="grid gap-5 min-w-0 sm:grid-cols-2">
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
              description={leaveMeBeExclusiveRelease.description ?? 'A members-only record that stays private before the album arrives.'}
              imageSrc={vaultExclusiveArt}
              imageAlt={`${leaveMeBeExclusiveRelease.title} artwork`}
              className="xl:col-span-4"
              unoptimized
            />

            <FeatureCard
              href={`/watch/${visualWorldVideo.id}`}
              eyebrow="Visual World"
              title={visualWorldVideo.title}
              description={visualWorldVideo.description ?? 'A visual entrance into the darker, more cinematic side of the artist world.'}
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
