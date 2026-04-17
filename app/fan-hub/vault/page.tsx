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
  ShieldCheck,
  Video,
} from 'lucide-react'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import {
  formatDuration,
  getTrackAudioUrl,
  posts,
  releases,
  tracks,
  videos,
  RELEASE_COVER_ART,
  VIDEO_DATA,
} from '@/lib/data'
import {
  leaveMeBeExclusiveHref,
  leaveMeBeExclusiveRelease,
  leaveMeBeExclusiveTrack,
} from '@/lib/fan-exclusives'
import { siteImages } from '@/lib/site-images'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Fan Hub Vault',
  description:
    'A deeper members-only archive inside the Trey Trizzy world, built from real records, visuals, and writing already living in the project.',
}

type VaultFeatureCardProps = {
  href: string
  imageSrc: string
  imageAlt: string
  eyebrow: string
  title: string
  description: string
  className?: string
  priority?: boolean
  unoptimized?: boolean
}

function VaultFeatureCard({
  href,
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  description,
  className = '',
  priority = false,
  unoptimized = false,
}: VaultFeatureCardProps) {
  return (
    <Link
      href={href}
      className={`group relative overflow-hidden rounded-[2rem] border border-border/20 bg-background/70 shadow-xl-dark transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-2xl-dark ${className}`}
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
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent" />
      </div>

      <div className="relative flex min-h-[20rem] flex-col justify-end p-6 md:min-h-[24rem] md:p-8">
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
          Open
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}

export default async function FanHubVaultPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const fullName =
    typeof user.user_metadata?.full_name === 'string'
      ? user.user_metadata.full_name.trim()
      : ''

  const displayName = fullName || user.email?.split('@')[0] || 'Fan'

  const memberSince = user.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : null

  const boxVideo = videos.find((video) => video.id === '3') ?? videos[0]
  const boxVideoThumb =
    VIDEO_DATA[boxVideo.id]?.thumbnail ??
    boxVideo.thumbnailUrl ??
    siteImages.story

  const treasuredVideo = videos.find((video) => video.id === '2') ?? videos[0]
  const treasuredVideoThumb =
    VIDEO_DATA[treasuredVideo.id]?.thumbnail ??
    treasuredVideo.thumbnailUrl ??
    siteImages.heroDesktop

  const ohMyVideo = videos.find((video) => video.id === '1') ?? videos[0]
  const ohMyVideoThumb =
    VIDEO_DATA[ohMyVideo.id]?.thumbnail ??
    ohMyVideo.thumbnailUrl ??
    siteImages.heroDesktop

  const boxPost = posts.find((post) => post.slug === 'making-of-box') ?? posts[0]
  const rootsPost =
    posts.find((post) => post.slug === 'behind-grandmas') ?? posts[1] ?? posts[0]
  const pressPost = posts.find((post) => post.isFeatured) ?? posts[0]
  const leaveMeBeArt =
    leaveMeBeExclusiveRelease.coverArtUrl ??
    siteImages.releases

  const audioVaultItems = [
    {
      id: leaveMeBeExclusiveTrack.id,
      title: leaveMeBeExclusiveTrack.title,
      duration: formatDuration(leaveMeBeExclusiveTrack.duration),
      href: leaveMeBeExclusiveHref,
      description:
        leaveMeBeExclusiveRelease.description ??
        'A members-only album-session record kept close inside the vault.',
      imageSrc: leaveMeBeArt,
      imageAlt: `${leaveMeBeExclusiveRelease.title} artwork`,
      playbackReady: Boolean(
        leaveMeBeExclusiveTrack.audioUrl ??
          getTrackAudioUrl(leaveMeBeExclusiveTrack.id),
      ),
    },
    ...['7', '5', '6'].flatMap((trackId) => {
    const track = tracks.find((item) => item.id === trackId)

    if (!track) return []

    const release = releases.find((item) => item.id === track.releaseId)

    if (!release) return []

    return [
      {
        id: track.id,
        title: track.title,
        duration: formatDuration(track.duration),
        href: `/listen/${release.id}`,
        description: release.description,
        imageSrc:
          RELEASE_COVER_ART[release.id] ??
          release.coverArtUrl ??
          siteImages.releases,
        imageAlt: `${release.title} artwork`,
        playbackReady: Boolean(getTrackAudioUrl(track.id)),
      },
    ]
  }),
  ]

  const noteCards = [
    {
      href: `/read/${rootsPost.slug}`,
      imageSrc: rootsPost.coverImageUrl ?? siteImages.about,
      imageAlt: rootsPost.title,
      eyebrow: 'From the roots',
      title: rootsPost.title,
      description: rootsPost.excerpt,
    },
    {
      href: `/read/${pressPost.slug}`,
      imageSrc: pressPost.coverImageUrl ?? siteImages.press,
      imageAlt: pressPost.title,
      eyebrow: 'Outside the room',
      title: pressPost.title,
      description: pressPost.excerpt,
    },
  ]

  const vaultDoors = [
    {
      href: leaveMeBeExclusiveHref,
      title: 'First vault listen',
      description:
        'Start with Leave Me Be, a members-only cut from the album sessions that never made the final sequence.',
      icon: Headphones,
    },
    {
      href: `/watch/${boxVideo.id}`,
      title: 'Visuals with weight',
      description:
        'Move through the imagery that already exists in the project without flattening it into a generic media grid.',
      icon: Video,
    },
    {
      href: `/read/${boxPost.slug}`,
      title: 'Writing that stays with you',
      description:
        'Open the notes, context, and artist-world writing that make the work hit harder after the screen goes dark.',
      icon: BookOpen,
    },
  ]

  return (
    <>
      <section className="relative overflow-hidden px-4 pb-[calc(7rem+env(safe-area-inset-bottom,0px))] pt-28 sm:px-6 sm:pt-32 md:pb-28 md:pt-40">
        <div className="absolute inset-0">
          <Image
            src={siteImages.story}
            alt="Fan Hub Vault hero"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/68 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/72 to-background/30" />
          <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-accent/10 blur-[150px]" />
          <div className="absolute right-0 top-16 h-80 w-80 rounded-full bg-secondary/45 blur-[150px]" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="grid min-w-0 gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-end xl:gap-10">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-accent/90">
                <Lock className="h-3.5 w-3.5" />
                Fan Hub Vault
              </span>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground/70">
                {displayName}, this is the deeper archive
              </p>

              <h1 className="mt-5 max-w-4xl font-serif text-4xl font-bold italic leading-[0.96] text-balance sm:text-5xl md:text-7xl xl:text-[5.5rem]">
                The material that stays in the shadows a little longer lives here.
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground/82 md:text-xl">
                Fan Hub Vault is the quieter room inside Fan Hub: a private
                archive for records, visuals, and writing that deserve more
                atmosphere than a public feed can hold.
              </p>

              <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-relaxed text-foreground/90 text-balance">
                Less rollout. More residue. More of the work while it still
                feels like it belongs to a smaller room.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98]"
                >
                  <Link href="#audio-vault">
                    Start in the audio vault
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-14 rounded-full border-accent/35 bg-accent/5 px-8 text-base font-semibold transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark"
                >
                  <Link href="/fan-hub">Return to Fan Hub</Link>
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
                <span className="rounded-full border border-border/30 bg-background/35 px-4 py-2 backdrop-blur-sm">
                  Records
                </span>
                <span className="rounded-full border border-border/30 bg-background/35 px-4 py-2 backdrop-blur-sm">
                  Visuals
                </span>
                <span className="rounded-full border border-border/30 bg-background/35 px-4 py-2 backdrop-blur-sm">
                  Notes
                </span>
                <span className="rounded-full border border-border/30 bg-background/35 px-4 py-2 backdrop-blur-sm">
                  Members only
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-border/20 bg-background/60 p-5 shadow-xl-dark backdrop-blur-sm sm:p-6 md:p-8">
              <div className="absolute -right-16 top-0 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
              <div className="grid gap-4 min-w-0 sm:grid-cols-2">
                <Link
                  href={`/read/${boxPost.slug}`}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-border/20 bg-background/70 shadow-lg-dark sm:col-span-2"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={boxPost.coverImageUrl ?? siteImages.story}
                      alt={boxPost.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />
                  </div>

                  <div className="relative flex min-h-[18rem] flex-col justify-end p-5 md:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
                      Vault note
                    </p>
                    <h2 className="mt-3 max-w-xl font-serif text-3xl font-bold italic leading-tight text-balance">
                      {boxPost.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground/85">
                      {boxPost.excerpt}
                    </p>
                  </div>
                </Link>

                <Link
                  href={leaveMeBeExclusiveHref}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-border/20 bg-background/70 shadow-lg-dark"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={leaveMeBeArt}
                      alt={`${leaveMeBeExclusiveRelease.title} artwork`}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  </div>

                  <div className="relative flex min-h-[13rem] flex-col justify-end p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
                      Vault exclusive
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-bold italic leading-tight">
                      {leaveMeBeExclusiveRelease.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground/80">
                      A cut from the album sessions kept inside the room before the next chapter opens up.
                    </p>
                  </div>
                </Link>

                <div className="rounded-[1.75rem] border border-accent/20 bg-accent/10 p-5 shadow-lg-dark">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-background/45">
                    <ShieldCheck className="h-5 w-5 text-accent" />
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent/80">
                    Access confirmed
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90 break-all">
                    {user.email}
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground/80">
                    <Clock className="h-4 w-4 text-accent" />
                    <span>{memberSince ?? 'Recently unlocked'}</span>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground/80">
                    The Vault stays quiet on purpose. The point is proximity,
                    not noise.
                  </p>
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
              Featured Vault Items
            </p>
            <h2 className="mt-5 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
              The pieces that hold the room together.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground/80">
              Nothing here is fabricated. The Vault is built from real material
              already living in the Trey Trizzy world, arranged like an archive
              instead of a content dump.
            </p>
          </div>

          <div className="mt-12 grid gap-4 xl:grid-cols-12">
            <VaultFeatureCard
              href={leaveMeBeExclusiveHref}
              imageSrc={leaveMeBeArt}
              imageAlt={`${leaveMeBeExclusiveRelease.title} artwork`}
              eyebrow="Vault exclusive"
              title={leaveMeBeExclusiveRelease.title}
              description={leaveMeBeExclusiveRelease.description ?? 'A members-only record held close to the center of the room.'}
              className="xl:col-span-4"
              priority
              unoptimized
            />

            <VaultFeatureCard
              href={`/watch/${boxVideo.id}`}
              imageSrc={boxVideoThumb}
              imageAlt={boxVideo.title}
              eyebrow="Vault visual"
              title={boxVideo.title}
              description={boxVideo.description ?? 'A visual that carries the pressure and atmosphere of the work.'}
              className="xl:col-span-8"
            />

            <VaultFeatureCard
              href={`/read/${boxPost.slug}`}
              imageSrc={boxPost.coverImageUrl ?? siteImages.story}
              imageAlt={boxPost.title}
              eyebrow="Vault note"
              title={boxPost.title}
              description={boxPost.excerpt}
              className="xl:col-span-12"
            />
          </div>
        </div>
      </section>

      <section
        id="audio-vault"
        className="relative overflow-hidden bg-secondary/10 px-4 py-16 sm:px-6 sm:py-20 md:py-28"
      >
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-secondary/45 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
              Audio Vault
            </p>
            <h2 className="mt-5 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
              A listening wall for the records that stay closest.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground/80">
              No fake exclusives, no made-up streams, no empty widgets. Just
              real releases already in the project, arranged like a private
              listening room.
            </p>
          </div>

          <div className="mt-12 grid gap-4 min-w-0 md:grid-cols-3">
            {audioVaultItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group overflow-hidden rounded-[1.75rem] border border-border/20 bg-gradient-to-br from-secondary/45 via-background/90 to-background shadow-lg-dark transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-xl-dark"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent/80">
                      Track room
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground/75">
                      <Clock className="h-4 w-4" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  <h3 className="mt-5 font-serif text-3xl font-bold italic leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground/80">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">
                      {item.playbackReady
                        ? 'Playback ready in listening room'
                        : 'Open in listening room'}
                    </p>
                    <ArrowRight className="h-5 w-5 text-muted-foreground/60 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
              Visual Vault
            </p>
            <h2 className="mt-5 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
              Frames that keep their own atmosphere.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground/80">
              The visual side of the archive keeps the same standard: real
              project visuals, real thumbnails, and a layout that feels closer
              to a private screening room than a video dashboard.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <Link
              href={`/watch/${boxVideo.id}`}
              className="group relative overflow-hidden rounded-[2rem] border border-border/20 bg-background/70 shadow-xl-dark"
            >
              <div className="absolute inset-0">
                <Image
                  src={boxVideoThumb}
                  alt={boxVideo.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              </div>

              <div className="relative flex min-h-[24rem] flex-col justify-end p-6 md:min-h-[32rem] md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                  Featured screening
                </p>
                <h3 className="mt-4 max-w-2xl font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
                  {boxVideo.title}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground/85 md:text-base">
                  {boxVideo.description}
                </p>
              </div>
            </Link>

            <div className="grid gap-4">
              {[
                {
                  href: `/watch/${treasuredVideo.id}`,
                  imageSrc: treasuredVideoThumb,
                  imageAlt: treasuredVideo.title,
                  eyebrow: 'Private screening',
                  title: treasuredVideo.title,
                  description: treasuredVideo.description,
                },
                {
                  href: `/watch/${ohMyVideo.id}`,
                  imageSrc: ohMyVideoThumb,
                  imageAlt: ohMyVideo.title,
                  eyebrow: 'After-hours visual',
                  title: ohMyVideo.title,
                  description: ohMyVideo.description,
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-border/20 bg-background/70 shadow-lg-dark"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />
                  </div>

                  <div className="relative flex min-h-[15rem] flex-col justify-end p-5 md:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/80">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-bold italic leading-tight text-balance">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground/85">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-secondary/10 px-4 py-16 sm:px-6 sm:py-20 md:py-28">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-secondary/45 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="rounded-[2rem] border border-border/20 bg-gradient-to-br from-secondary/55 via-background/90 to-background p-6 shadow-xl-dark sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                Notes / Private Access
              </p>
              <h2 className="mt-6 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
                Access here means nearness, not status theater.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground/82">
                The Vault is where the writing sits with a little more weight.
                It is for context, memory, and artist-world detail that should
                feel closer than a public caption ever could.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-[1.5rem] border border-border/20 bg-background/70 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
                    Member identity
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground break-all">
                    {user.email}
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-accent/20 bg-accent/10 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent/80">
                    Archive status
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground">
                    Vault access active
                    {memberSince ? ` since ${memberSince}` : ''}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {noteCards.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group overflow-hidden rounded-[1.75rem] border border-border/20 bg-background/80 shadow-lg-dark transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-xl-dark"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent/80">
                        {item.eyebrow}
                      </p>
                      <FileText className="h-5 w-5 text-muted-foreground/60 transition-colors duration-300 group-hover:text-accent" />
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground/80">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
            <div className="relative overflow-hidden rounded-[2rem] border border-border/20 bg-background/70 shadow-xl-dark">
              <Image
                src={siteImages.galleryStudio}
                alt="Trey Trizzy studio archive image"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="relative flex min-h-[24rem] flex-col justify-end p-6 md:min-h-[30rem] md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                  Members-only lane
                </p>
                <h2 className="mt-4 max-w-xl font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
                  When something deserves a quieter landing, it belongs here first.
                </h2>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                Early Access / Members-Only
              </p>
              <h2 className="mt-5 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-5xl">
                Built for the material that should feel closer than public rollout.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground/82">
                The Vault is ready for the deeper layer of the Trey Trizzy
                world without pretending that every door is already full. What
                exists now is real. What lands here later should feel earned.
              </p>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {vaultDoors.map((door) => (
                  <Link
                    key={door.href}
                    href={door.href}
                    className="group rounded-[1.5rem] border border-border/20 bg-gradient-to-br from-secondary/45 via-background/95 to-background p-5 shadow-lg-dark transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-xl-dark"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10">
                      <door.icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold leading-tight">
                      {door.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground/80">
                      {door.description}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-foreground transition-colors group-hover:text-accent">
                      Step through
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-[calc(9rem+env(safe-area-inset-bottom,0px))] sm:px-6 md:pb-32">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border/20 shadow-xl-dark">
            <div className="absolute inset-0">
              <Image
                src={siteImages.galleryRooftop}
                alt="Fan Hub Vault closing image"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/35" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
            </div>

            <div className="relative px-5 py-12 sm:px-8 sm:py-14 md:px-16 md:py-20">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/80">
                  Keep It Close
                </p>
                <h2 className="mt-6 font-serif text-3xl font-bold italic leading-tight text-balance sm:text-4xl md:text-6xl">
                  The Vault is not supposed to feel open to everybody. That&apos;s why it matters.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground/82">
                  Stay in the archive a little longer. The records, visuals, and
                  notes already here were built to hold more than a passing
                  scroll.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark active:scale-[0.98]"
                  >
                    <Link href="/fan-hub">
                      Return to Fan Hub
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-14 rounded-full border-accent/35 bg-accent/5 px-8 text-base font-semibold transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark"
                  >
                    <Link href={`/watch/${boxVideo.id}`}>Watch BOX again</Link>
                  </Button>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
                  <span className="rounded-full border border-border/30 bg-background/35 px-4 py-2 backdrop-blur-sm">
                    Archive audio
                  </span>
                  <span className="rounded-full border border-border/30 bg-background/35 px-4 py-2 backdrop-blur-sm">
                    Private notes
                  </span>
                  <span className="rounded-full border border-border/30 bg-background/35 px-4 py-2 backdrop-blur-sm">
                    Visual vault
                  </span>
                  <span className="rounded-full border border-border/30 bg-background/35 px-4 py-2 backdrop-blur-sm">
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
