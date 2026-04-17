import type { Release, Track, Video } from '@/types'
import { formatLongDate } from '@/lib/content-metadata'

export const OH_MY_RELEASE_ID = '1'
export const OH_MY_VIDEO_ID = 'L9HkoO1aGLs'

export const OH_MY_CANONICAL = {
  releaseId: OH_MY_RELEASE_ID,
  videoId: OH_MY_VIDEO_ID,
  releaseTitle: 'Oh My',
  videoTitle: 'Trey Trizzy - Oh My (Official Music Video)',
  releaseType: 'single' as const,
  releaseDate: '2026-03-31T00:00:00.000Z',
  videoPublishedAt: '2026-04-10T00:00:00.000Z',
  runtimeSeconds: 191,
}

function isOhMyTitle(value?: string | null) {
  return typeof value === 'string' && /oh my/i.test(value)
}

export function isOhMyRelease(release: Pick<Release, 'id' | 'title'>) {
  return release.id === OH_MY_RELEASE_ID || isOhMyTitle(release.title)
}

export function isOhMyTrack(track: Pick<Track, 'id' | 'title' | 'releaseId'>) {
  return track.releaseId === OH_MY_RELEASE_ID || track.id === '6' || isOhMyTitle(track.title)
}

export function isOhMyVideo(video: Pick<Video, 'id' | 'title' | 'videoUrl'>) {
  return (
    video.id === OH_MY_VIDEO_ID ||
    video.id === OH_MY_RELEASE_ID ||
    video.videoUrl?.includes(OH_MY_VIDEO_ID) === true ||
    isOhMyTitle(video.title)
  )
}

export function normalizeOhMyTrack(track: Track): Track {
  if (!isOhMyTrack(track)) {
    return track
  }

  return {
    ...track,
    id: track.id || '6',
    title: OH_MY_CANONICAL.releaseTitle,
    duration: OH_MY_CANONICAL.runtimeSeconds,
    trackNumber: 1,
    releaseId: OH_MY_CANONICAL.releaseId,
  }
}

export function normalizeOhMyRelease(release: Release): Release {
  if (!isOhMyRelease(release)) {
    return release
  }

  return {
    ...release,
    id: OH_MY_CANONICAL.releaseId,
    title: OH_MY_CANONICAL.releaseTitle,
    type: OH_MY_CANONICAL.releaseType,
    releaseDate: new Date(OH_MY_CANONICAL.releaseDate),
    tracks: Array.isArray(release.tracks) ? release.tracks.map(normalizeOhMyTrack) : [],
  }
}

export function normalizeOhMyVideo(video: Video): Video {
  if (!isOhMyVideo(video)) {
    return video
  }

  return {
    ...video,
    id: video.id === OH_MY_RELEASE_ID ? OH_MY_VIDEO_ID : video.id,
    title: OH_MY_CANONICAL.videoTitle,
    duration: OH_MY_CANONICAL.runtimeSeconds,
    releaseDate: new Date(OH_MY_CANONICAL.videoPublishedAt),
    relatedReleaseId: OH_MY_CANONICAL.releaseId,
    publishedLabel: undefined,
  }
}

export function getOhMyCanonicalFacts() {
  return {
    releaseTitle: OH_MY_CANONICAL.releaseTitle,
    videoTitle: OH_MY_CANONICAL.videoTitle,
    releaseType: OH_MY_CANONICAL.releaseType,
    releaseDate: new Date(OH_MY_CANONICAL.releaseDate),
    videoPublishedAt: new Date(OH_MY_CANONICAL.videoPublishedAt),
    runtimeSeconds: OH_MY_CANONICAL.runtimeSeconds,
    releaseDateLabel: formatLongDate(new Date(OH_MY_CANONICAL.releaseDate)),
    videoPublishedLabel: formatLongDate(new Date(OH_MY_CANONICAL.videoPublishedAt)),
  }
}
