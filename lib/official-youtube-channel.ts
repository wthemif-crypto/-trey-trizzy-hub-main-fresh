import type { Video } from '@/types'
import { VIDEO_DATA, videos as fallbackVideos } from '@/lib/data'
import { OFFICIAL_TREY_TRIZZY_YOUTUBE_CHANNEL_URL } from '@/lib/official-links'
import { normalizeOhMyVideo } from '@/lib/oh-my'

const OFFICIAL_TREY_TRIZZY_FEATURED_VIDEO_ID = 'L9HkoO1aGLs'

type YouTubeTextRun = {
  text?: string
}

type YouTubeTextField = {
  runs?: YouTubeTextRun[]
  simpleText?: string
}

type YouTubeThumbnail = {
  url?: string
}

type YouTubeVideoRenderer = {
  videoId?: string
  title?: YouTubeTextField
  descriptionSnippet?: YouTubeTextField
  publishedTimeText?: YouTubeTextField
  lengthText?: YouTubeTextField
  thumbnail?: {
    thumbnails?: YouTubeThumbnail[]
  }
}

function getText(field: YouTubeTextField | undefined) {
  if (!field) {
    return ''
  }

  if (field.simpleText) {
    return field.simpleText
  }

  return field.runs?.map((run) => run.text ?? '').join('') ?? ''
}

function getThumbnail(renderer: YouTubeVideoRenderer) {
  const thumbnail = renderer.thumbnail?.thumbnails?.at(-1)?.url
  if (thumbnail) {
    return thumbnail.replace(/\\u0026/g, '&')
  }

  return renderer.videoId
    ? `https://i.ytimg.com/vi/${renderer.videoId}/hqdefault.jpg`
    : undefined
}

function parseDuration(durationText: string) {
  const parts = durationText
    .split(':')
    .map((part) => Number.parseInt(part, 10))
    .filter((part) => !Number.isNaN(part))

  if (parts.length === 0) {
    return 0
  }

  return parts.reduce((total, part) => total * 60 + part, 0)
}

function parsePublishedLabel(label: string) {
  const now = new Date()
  const normalized = label.trim().toLowerCase()

  if (!normalized || normalized === 'today' || normalized === 'just now') {
    return now
  }

  if (normalized === 'yesterday') {
    const date = new Date(now)
    date.setUTCDate(date.getUTCDate() - 1)
    return date
  }

  const match = normalized.match(/(\d+)\s+(second|minute|hour|day|week|month|year)s?\s+ago/)
  if (!match) {
    return now
  }

  const amount = Number.parseInt(match[1], 10)
  const unit = match[2]
  const date = new Date(now)

  switch (unit) {
    case 'second':
      date.setUTCSeconds(date.getUTCSeconds() - amount)
      break
    case 'minute':
      date.setUTCMinutes(date.getUTCMinutes() - amount)
      break
    case 'hour':
      date.setUTCHours(date.getUTCHours() - amount)
      break
    case 'day':
      date.setUTCDate(date.getUTCDate() - amount)
      break
    case 'week':
      date.setUTCDate(date.getUTCDate() - amount * 7)
      break
    case 'month':
      date.setUTCMonth(date.getUTCMonth() - amount)
      break
    case 'year':
      date.setUTCFullYear(date.getUTCFullYear() - amount)
      break
    default:
      break
  }

  return date
}

function inferVideoType(title: string, description: string): Video['type'] {
  const haystack = `${title} ${description}`.toLowerCase()

  if (haystack.includes('interview') || haystack.includes('q&a')) {
    return 'interview'
  }

  if (haystack.includes('behind the scenes') || haystack.includes('making of')) {
    return 'behind_the_scenes'
  }

  if (
    haystack.includes('official audio') ||
    haystack.includes('official lyric') ||
    haystack.includes('audio only')
  ) {
    return 'visualizer'
  }

  if (
    haystack.includes('snippet') ||
    haystack.includes('out now') ||
    haystack.includes('what are skins') ||
    haystack.includes('premiere time')
  ) {
    return 'promo'
  }

  return 'music_video'
}

function buildTags(title: string, description: string, type: Video['type']) {
  const lower = `${title} ${description}`.toLowerCase()
  const tags = new Set<string>([type.replace('_', '-')])

  if (lower.includes('official music video') || lower.includes('official video')) {
    tags.add('official-video')
  }

  if (lower.includes('official audio')) {
    tags.add('official-audio')
  }

  if (lower.includes('oh my')) {
    tags.add('oh-my')
  }

  if (lower.includes('treasured')) {
    tags.add('treasured')
  }

  if (lower.includes('box')) {
    tags.add('box')
  }

  return [...tags]
}

function mapRendererToVideo(renderer: YouTubeVideoRenderer): Video | null {
  if (!renderer.videoId) {
    return null
  }

  const title = getText(renderer.title).trim()
  const description = getText(renderer.descriptionSnippet).trim()
  const publishedLabel = getText(renderer.publishedTimeText).trim()
  const releaseDate = parsePublishedLabel(publishedLabel)
  const type = inferVideoType(title, description)

  return normalizeOhMyVideo({
    id: renderer.videoId,
    title,
    description: description || undefined,
    thumbnailUrl: getThumbnail(renderer),
    videoUrl: `https://www.youtube.com/watch?v=${renderer.videoId}`,
    type,
    duration: parseDuration(getText(renderer.lengthText)),
    releaseDate,
    isFeatured:
      renderer.videoId === OFFICIAL_TREY_TRIZZY_FEATURED_VIDEO_ID || /oh my/i.test(title),
    isPublic: true,
    isMembersOnly: false,
    tags: buildTags(title, description, type),
    createdAt: releaseDate,
    updatedAt: releaseDate,
    publishedLabel: publishedLabel || undefined,
  })
}

function collectVideos(node: unknown, results: Video[], seen: Set<string>) {
  if (!node || typeof node !== 'object') {
    return
  }

  if (Array.isArray(node)) {
    node.forEach((entry) => collectVideos(entry, results, seen))
    return
  }

  const maybeRenderer = (node as { videoRenderer?: YouTubeVideoRenderer }).videoRenderer
  if (maybeRenderer?.videoId && !seen.has(maybeRenderer.videoId)) {
    const video = mapRendererToVideo(maybeRenderer)
    if (video) {
      seen.add(video.id)
      results.push(video)
    }
  }

  Object.values(node).forEach((value) => collectVideos(value, results, seen))
}

function getFallbackOfficialVideos(): Video[] {
  return fallbackVideos.map((video) => {
    const videoData = VIDEO_DATA[video.id]
    const canonicalId = videoData?.youtubeId ?? video.id
    const youtubeUrl =
      video.videoUrl ??
      (videoData?.youtubeId ? `https://www.youtube.com/watch?v=${videoData.youtubeId}` : undefined)
    const thumbnailUrl =
      video.thumbnailUrl ?? videoData?.thumbnail ?? undefined

    return normalizeOhMyVideo({
      ...video,
      id: canonicalId,
      videoUrl: youtubeUrl,
      thumbnailUrl,
    })
  })
}

async function parseOfficialTreyTrizzyChannelVideos() {
  const response = await fetch(OFFICIAL_TREY_TRIZZY_YOUTUBE_CHANNEL_URL, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36',
    },
    next: { revalidate: 3600 },
  })

  if (!response.ok) {
    throw new Error(`YouTube channel fetch failed with status ${response.status}`)
  }

  const html = await response.text()
  const initialDataMatch = html.match(/var ytInitialData = ([\s\S]*?);<\/script>/)

  if (!initialDataMatch) {
    throw new Error('Unable to locate ytInitialData in the channel page response')
  }

  const initialData = JSON.parse(initialDataMatch[1])
  const results: Video[] = []
  const seen = new Set<string>()

  collectVideos(initialData, results, seen)

  if (results.length === 0) {
    throw new Error('No videos were parsed from the YouTube channel response')
  }

  return results
}

function mergeWithFallback(videos: Video[]) {
  const fallback = getFallbackOfficialVideos()
  const seen = new Set(videos.map((video) => video.id))
  const merged = [...videos]

  for (const fallbackVideo of fallback) {
    if (!seen.has(fallbackVideo.id)) {
      merged.push(fallbackVideo)
    }
  }

  return merged.sort((a, b) => b.releaseDate.getTime() - a.releaseDate.getTime())
}

export async function getOfficialTreyTrizzyChannelVideos() {
  try {
    const videos = await parseOfficialTreyTrizzyChannelVideos()
    return mergeWithFallback(videos)
  } catch (error) {
    console.error('Error fetching official Trey Trizzy YouTube videos:', error)
    return getFallbackOfficialVideos()
  }
}

export async function getFeaturedOfficialTreyTrizzyVideo() {
  const videos = await getOfficialTreyTrizzyChannelVideos()

  return (
    videos.find((video) => video.id === OFFICIAL_TREY_TRIZZY_FEATURED_VIDEO_ID) ??
    videos.find((video) => video.isFeatured) ??
    videos[0] ??
    null
  )
}

function resolveLegacyVideoAlias(id: string) {
  const directLegacyMatch = fallbackVideos.find((video) => video.id === id)
  if (directLegacyMatch) {
    const canonicalId = VIDEO_DATA[id]?.youtubeId
    return canonicalId ?? id
  }

  const legacyEntry = Object.entries(VIDEO_DATA).find(([, value]) => value.youtubeId === id)
  if (legacyEntry) {
    return legacyEntry[1].youtubeId
  }

  return id
}

export async function getOfficialTreyTrizzyVideoById(id: string) {
  const videos = await getOfficialTreyTrizzyChannelVideos()
  const resolvedId = resolveLegacyVideoAlias(id)

  return videos.find((video) => video.id === resolvedId) ?? null
}
