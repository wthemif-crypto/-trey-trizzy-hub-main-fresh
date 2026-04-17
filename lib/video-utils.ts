import type { Video } from '@/types'
import { formatShortDate } from '@/lib/content-metadata'

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/

export function getYouTubeIdFromUrl(url: string | undefined) {
  if (!url) {
    return null
  }

  const watchMatch = url.match(/[?&]v=([A-Za-z0-9_-]{11})/)
  if (watchMatch) {
    return watchMatch[1]
  }

  const shortMatch = url.match(/youtu\.be\/([A-Za-z0-9_-]{11})/)
  if (shortMatch) {
    return shortMatch[1]
  }

  const embedMatch = url.match(/embed\/([A-Za-z0-9_-]{11})/)
  if (embedMatch) {
    return embedMatch[1]
  }

  return null
}

export function getVideoYouTubeId(video: Pick<Video, 'id' | 'videoUrl'>) {
  if (YOUTUBE_ID_PATTERN.test(video.id)) {
    return video.id
  }

  return getYouTubeIdFromUrl(video.videoUrl)
}

export function getVideoThumbnail(video: Pick<Video, 'id' | 'thumbnailUrl' | 'videoUrl'>) {
  if (video.thumbnailUrl) {
    return video.thumbnailUrl
  }

  const youtubeId = getVideoYouTubeId(video)
  return youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : undefined
}

export function getVideoPublishedLabel(video: Pick<Video, 'publishedLabel' | 'releaseDate'>) {
  return formatShortDate(video.releaseDate)
}
