'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Release, Track } from '@/types'
import { usePlayer } from '@/contexts/player-context'
import { formatDuration, RELEASE_COVER_ART, getVideoByReleaseId } from '@/lib/data'
import {
  formatLongDate,
  formatRuntimeLabel,
  formatTrackCount,
} from '@/lib/content-metadata'
import { cn } from '@/lib/utils'
import { 
  Music, 
  Play, 
  Pause, 
  ExternalLink, 
  ArrowLeft,
  Clock,
  Shuffle,
  MoreHorizontal,
  Lock,
  Loader2,
  Share2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/empty-state'
import { PlatformLogo, getPlatformLabel } from '@/components/ui/platform-logo'
import { LikeButton } from '@/components/social/like-button'
import { CommentSection } from '@/components/social/comment-section'

interface ReleaseDetailProps {
  release: Release
  tracks: Track[]
}

export function ReleaseDetail({ release, tracks }: ReleaseDetailProps) {
  const { 
    currentTrack, 
    isPlaying, 
    pause, 
    resume,
    setQueue,
    toggleShuffle,
    audioState,
    isAuthenticated,
  } = usePlayer()

  const isCurrentRelease = currentTrack?.releaseId === release.id
  const totalDuration = tracks.reduce((acc, t) => acc + t.duration, 0)
  const releaseDate = formatLongDate(release.releaseDate)
  const coverArt = release.coverArtUrl ?? RELEASE_COVER_ART[release.id]
  const releaseVideo = getVideoByReleaseId(release.id)

  const handlePlayAll = () => {
    if (tracks.length > 0) {
      setQueue(tracks, 0, release)
    }
  }

  const handleShufflePlay = () => {
    if (tracks.length > 0) {
      const shuffled = [...tracks].sort(() => Math.random() - 0.5)
      setQueue(shuffled, 0, release)
      toggleShuffle()
    }
  }

  const handleTrackClick = (track: Track) => {
    if (currentTrack?.id === track.id) {
      isPlaying ? pause() : resume()
    } else {
      setQueue(tracks, tracks.findIndex(t => t.id === track.id), release)
    }
  }

  const handleTrackShare = async (track: Track) => {
    const url = `${window.location.href.split('#')[0]}#track-${track.id}`

    if (navigator.share) {
      await navigator.share({
        title: track.title,
        text: `Listen to ${track.title} by Trey Trizzy.`,
        url,
      })
    } else {
      await navigator.clipboard.writeText(url)
      window.alert('Track link copied to clipboard!')
    }
  }

  const handleTrackKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, track: Track) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleTrackClick(track)
    }
  }

  return (
    <div className="pt-20 md:pt-24">
      {/* Back button */}
      <div className="mx-auto max-w-7xl px-6 py-4">
        <Link
          href="/listen"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Library
        </Link>
      </div>

      {/* Release Header */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-10 md:gap-12 md:flex-row md:items-end">
          {/* Cover Art */}
          <div className="flex-shrink-0">
            <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-3xl bg-secondary shadow-xl-dark md:mx-0 md:w-72 lg:w-80 ring-2 ring-accent/20">
              {coverArt ? (
                <Image
                  src={coverArt}
                  alt={`${release.title} cover art`}
                  fill
                  className="object-cover"
                  sizes="320px"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-secondary/80">
                  <Music className="h-24 w-24 text-muted-foreground/10" />
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 pb-4 md:pb-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent/90 glow-text">
              {release.type}
            </span>
            <h1 className="mt-4 font-serif text-5xl font-bold italic leading-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              {release.title}
            </h1>
            
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Trey Trizzy</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
              <span suppressHydrationWarning>Release date {releaseDate}</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
              <span className="font-medium">{formatTrackCount(tracks.length)}</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
              <span className="font-medium">{formatRuntimeLabel(totalDuration)}</span>
            </div>

            {release.description && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground/90">
                {release.description}
              </p>
            )}

            {releaseVideo && (
              <div className="mt-6 rounded-3xl border border-accent/20 bg-accent/5 p-5 text-sm text-foreground shadow-sm shadow-black/5">
                <p className="font-semibold">Watch the official video</p>
                <p className="mt-2 text-muted-foreground/80">
                  This release has a visual premiere on the Watch page. Experience the song in motion and then return to stream the full release.
                </p>
                <div className="mt-4">
                  <Link
                    href={`/watch/${releaseVideo.id}`}
                    className="inline-flex rounded-full border border-border/30 bg-background px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent/5"
                  >
                    Watch {releaseVideo.title}
                  </Link>
                </div>
              </div>
            )}

            {/* Auth prompt for logged-out users */}
            {!isAuthenticated && (
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-accent/10 border border-accent/20 px-4 py-3">
                <Lock className="h-5 w-5 text-accent flex-shrink-0" />
                <p className="text-sm text-muted-foreground">
                  <Link href="/auth/login" className="text-accent font-medium hover:underline">Sign in</Link>
                  {' '}to listen to full tracks
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button 
                onClick={handlePlayAll}
                size="lg"
                className="group rounded-full bg-foreground px-8 py-3 text-background font-semibold transition-all duration-300 hover:shadow-lg-dark hover:scale-105 active:scale-95"
              >
                {audioState === 'loading' ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : !isAuthenticated ? (
                  <Lock className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                ) : (
                  <Play className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" fill="currentColor" />
                )}
                {isAuthenticated ? 'Play Album' : 'Sign in to Play'}
              </Button>
              <Button 
                onClick={handleShufflePlay}
                variant="outline"
                size="lg"
                className="group rounded-full border-accent/40 bg-accent/5 px-8 py-3 font-semibold text-foreground transition-all duration-300 hover:bg-accent/15 hover:shadow-md-dark hover:scale-105 active:scale-95"
              >
                <Shuffle className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                Shuffle
              </Button>
              {release.streamingLinks.spotify && (
                <Button 
                  asChild 
                  variant="outline"
                  size="lg"
                  className="group rounded-full border-border/40 bg-transparent px-8 py-3 font-semibold text-foreground transition-all duration-300 hover:bg-secondary/50 hover:shadow-md-dark hover:scale-105 active:scale-95"
                >
                  <a 
                    href={release.streamingLinks.spotify} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <PlatformLogo
                      platform="spotify"
                      brand
                      className="mr-2 h-5 w-5 transition-transform group-hover:scale-110"
                    />
                    Listen on Spotify
                  </a>
                </Button>
              )}
            </div>

            {/* Social Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <LikeButton contentId={release.id} />
              <Button 
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: release.title,
                      text: `Check out ${release.title} by Trey Trizzy`,
                      url: window.location.href,
                    }).catch(() => {})
                  } else {
                    navigator.clipboard.writeText(window.location.href)
                    alert('Link copied to clipboard!')
                  }
                }}
              >
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Track List */}
      <div className="mx-auto max-w-7xl px-6 py-14">
        {tracks.length > 0 ? (
          <div className="rounded-2xl glass-strong overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-4 border-b border-border/30 px-4 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span className="w-8 text-center">#</span>
              <span className="flex-1">Title</span>
              <Clock className="h-4 w-4" />
            </div>

            {/* Tracks */}
            <div className="divide-y divide-border/20">
              {tracks.map((track, index) => {
                const isCurrentTrack = currentTrack?.id === track.id
                const isTrackPlaying = isCurrentTrack && isPlaying

                return (
                  <div
                    key={track.id}
                    id={`track-${track.id}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleTrackClick(track)}
                    onKeyDown={(event) => handleTrackKeyDown(event, track)}
                    className={cn(
                      'group flex w-full items-center gap-4 px-4 py-3.5 text-left transition-all duration-200',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-inset',
                      'hover:bg-secondary/40',
                      isCurrentTrack && 'bg-accent/10'
                    )}
                  >
                    {/* Track Number / Play Icon */}
                    <div className="flex h-8 w-8 items-center justify-center flex-shrink-0">
                      {!isAuthenticated ? (
                        <>
                          <span className={cn(
                            'group-hover:hidden text-xs font-medium text-muted-foreground'
                          )}>
                            {track.trackNumber}
                          </span>
                          <Lock className="hidden h-4 w-4 group-hover:block text-accent/70" />
                        </>
                      ) : isTrackPlaying ? (
                        <Pause className="h-4 w-4 text-accent" fill="currentColor" />
                      ) : (
                        <>
                          <span className={cn(
                            'group-hover:hidden text-xs font-medium',
                            isCurrentTrack ? 'text-accent font-semibold' : 'text-muted-foreground'
                          )}>
                            {track.trackNumber}
                          </span>
                          <Play className="hidden h-4 w-4 group-hover:block fill-current" />
                        </>
                      )}
                    </div>

                    {/* Title */}
                    <div className="min-w-0 flex-1">
                      <p className={cn(
                        'truncate font-medium text-base',
                        isCurrentTrack ? 'text-accent font-semibold' : 'text-foreground'
                      )}>
                        {track.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        {track.isExplicit && (
                          <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-bold uppercase text-muted-foreground">
                            E
                          </span>
                        )}
                        {track.isMembersOnly && (
                          <span className="text-xs font-medium text-accent/80">★ Members Only</span>
                        )}
                      </div>
                    </div>

                    {/* Duration */}
                    <span className="text-sm font-medium text-muted-foreground">
                      {formatDuration(track.duration)}
                    </span>

                    {/* More button */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          void handleTrackShare(track)
                        }}
                        className="hidden h-8 rounded-full border border-white/10 bg-background/70 px-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-all duration-200 hover:border-accent/30 hover:text-foreground group-hover:inline-flex"
                      >
                        <Share2 className="mr-1 h-4 w-4" />
                        Share
                      </button>

                      <div 
                        className="flex h-8 w-8 items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100 flex-shrink-0"
                        onClick={(e) => {
                          e.stopPropagation()
                          // TODO: Open track options menu
                        }}
                      >
                        <MoreHorizontal className="h-5 w-5 text-muted-foreground/60" />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <EmptyState
            icon={Music}
            title="Tracklist Updating"
            description="This release page will expand as soon as the full tracklist is ready."
          />
        )}
      </div>

      {/* Comments Section */}
      <div className="mx-auto max-w-7xl px-6 pb-12">
        <div className="max-w-2xl rounded-2xl glass-strong p-6">
          <CommentSection contentId={release.id} />
        </div>
      </div>

      {/* Streaming Links */}
      {Object.entries(release.streamingLinks).some(([, url]) => url) && (
        <div className="mx-auto max-w-7xl px-6 pb-12">
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Stream Everywhere
          </h2>
          <div className="flex flex-wrap gap-3">
            {Object.entries(release.streamingLinks).map(([platform, url]) => {
              if (!url) return null
              return (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-medium transition-all hover:bg-accent/20 hover:scale-105"
                >
                  <PlatformLogo platform={platform} brand className="h-4 w-4" />
                  {getPlatformLabel(platform)}
                  <ExternalLink className="h-3 w-3 text-muted-foreground" />
                </a>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
