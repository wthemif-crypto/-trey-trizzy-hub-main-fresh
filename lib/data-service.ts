import { createPublicClient } from '@/lib/supabase/public'
import {
  releases as staticReleases,
  videos as staticVideos,
  tracks as staticTracks,
  siteSettings as staticSettings,
  artist,
  VIDEO_DATA,
} from '@/lib/data'
import { normalizeOhMyRelease, normalizeOhMyTrack, normalizeOhMyVideo } from '@/lib/oh-my'
import type { Release, StreamingLinks, Track, Video } from '@/types'

// Types matching database schema
export interface DbRelease {
  id: string
  title: string
  type: 'single' | 'ep' | 'album' | 'mixtape'
  release_date: string
  description: string | null
  cover_art_url: string | null
  is_featured: boolean
  is_public: boolean
  mood: string[] | null
  streaming_links: Record<string, string> | null
  created_at: string
  updated_at: string
  tracks?: DbTrack[]
}

export interface DbTrack {
  id: string
  release_id: string
  title: string
  track_number: number
  duration: number | null
  is_explicit: boolean
  preview_url: string | null
  is_public: boolean
  is_members_only: boolean
}

export interface DbVideo {
  id: string
  title: string
  type: 'music_video' | 'visualizer' | 'behind_the_scenes' | 'live' | 'interview'
  youtube_url: string | null
  vimeo_url: string | null
  thumbnail_url: string | null
  duration: number | null
  release_date: string
  description: string | null
  is_featured: boolean
  is_public: boolean
  release_id: string | null
  created_at?: string | null
  updated_at?: string | null
}

export interface DbShow {
  id: string
  venue: string
  city: string
  state: string
  country: string
  date: string
  doors_time: string | null
  show_time: string | null
  ticket_url: string | null
  is_sold_out: boolean
  is_cancelled: boolean
  notes: string | null
}

function mapDbTrack(track: DbTrack): Track {
  return normalizeOhMyTrack({
    id: track.id,
    title: track.title,
    duration: track.duration ?? 0,
    trackNumber: track.track_number,
    previewUrl: track.preview_url ?? undefined,
    isExplicit: track.is_explicit,
    releaseId: track.release_id,
    isPublic: track.is_public,
    isMembersOnly: track.is_members_only,
  })
}

function mapDbRelease(release: DbRelease): Release {
  return normalizeOhMyRelease({
    id: release.id,
    title: release.title,
    type: release.type,
    releaseDate: new Date(release.release_date),
    coverArtUrl: release.cover_art_url ?? undefined,
    description: release.description ?? undefined,
    tracks: Array.isArray(release.tracks) ? release.tracks.map(mapDbTrack) : [],
    streamingLinks: (release.streaming_links ?? {}) as StreamingLinks,
    isFeatured: release.is_featured,
    isPublic: release.is_public,
    mood: release.mood ?? undefined,
    createdAt: new Date(release.created_at),
    updatedAt: new Date(release.updated_at),
  })
}

function mapDbVideo(video: DbVideo): Video {
  const youtubeId = VIDEO_DATA[video.id]?.youtubeId
  const youtubeUrl = video.youtube_url ?? (youtubeId ? `https://www.youtube.com/watch?v=${youtubeId}` : undefined)
  const releaseDate = new Date(video.release_date)
  const createdAt = video.created_at ? new Date(video.created_at) : releaseDate
  const updatedAt = video.updated_at ? new Date(video.updated_at) : createdAt

  return normalizeOhMyVideo({
    id: video.id,
    title: video.title,
    description: video.description ?? undefined,
    thumbnailUrl: video.thumbnail_url ?? undefined,
    videoUrl: youtubeUrl ?? video.vimeo_url ?? undefined,
    type: video.type,
    duration: video.duration ?? 0,
    releaseDate,
    isFeatured: video.is_featured,
    isPublic: video.is_public,
    isMembersOnly: false,
    relatedReleaseId: video.release_id ?? undefined,
    tags: [],
    createdAt,
    updatedAt,
  })
}

// Fetch releases from database with fallback to static data
export async function getReleases(): Promise<Release[]> {
  try {
    const supabase = createPublicClient()
    if (!supabase) {
      return staticReleases.map((release) =>
        normalizeOhMyRelease({
          ...release,
          tracks: staticTracks
            .filter((track) => track.releaseId === release.id)
            .map(normalizeOhMyTrack),
        }),
      )
    }
    
    const { data: releases, error } = await supabase
      .from('releases')
      .select('*, tracks(*)')
      .eq('is_public', true)
      .order('release_date', { ascending: false })
    
    if (error) throw error
    
    // If we have database releases, use them
    if (releases && releases.length > 0) {
      const mappedReleases = (releases as DbRelease[]).map(mapDbRelease)
      
      // Deduplicate releases by title, keeping the oldest one
      const seen = new Map<string, Release>()
      const deduplicated: Release[] = []
      
      // Process in reverse order to keep oldest first
      for (const release of [...mappedReleases].reverse()) {
        if (!seen.has(release.title.toLowerCase())) {
          seen.set(release.title.toLowerCase(), release)
          deduplicated.unshift(release)
        }
      }
      
      return deduplicated
    }
    
    return staticReleases.map((release) =>
      normalizeOhMyRelease({
        ...release,
        tracks: staticTracks
          .filter((track) => track.releaseId === release.id)
          .map(normalizeOhMyTrack),
      }),
    )
  } catch (error) {
    console.error('Error fetching releases:', error)
    return staticReleases.map((release) =>
      normalizeOhMyRelease({
        ...release,
        tracks: staticTracks
          .filter((track) => track.releaseId === release.id)
          .map(normalizeOhMyTrack),
      }),
    )
  }
}

export async function getPublicReleaseById(id: string): Promise<Release | null> {
  const releases = await getReleases()
  return releases.find((release) => release.id === id) ?? null
}

// Get featured release
export async function getFeaturedRelease(): Promise<Release | null> {
  try {
    const supabase = createPublicClient()
    if (!supabase) {
      const staticFeatured = staticReleases.find(r => r.isFeatured)
      if (staticFeatured) {
        return normalizeOhMyRelease({
          ...staticFeatured,
          tracks: staticTracks
            .filter((track) => track.releaseId === staticFeatured.id)
            .map(normalizeOhMyTrack),
        })
      }
      return null
    }
    
    const { data: release, error } = await supabase
      .from('releases')
      .select('*, tracks(*)')
      .eq('is_featured', true)
      .eq('is_public', true)
      .order('release_date', { ascending: false })
      .limit(1)
      .single()
    
    if (error && error.code !== 'PGRST116') throw error
    
    if (release) {
      return mapDbRelease(release as DbRelease)
    }
    
    // Fallback to most recent release
    const releases = await getReleases()
    return releases[0] || null
  } catch (error) {
    console.error('Error fetching featured release:', error)
    const staticFeatured = staticReleases.find(r => r.isFeatured)
    if (staticFeatured) {
      return normalizeOhMyRelease({
        ...staticFeatured,
        tracks: staticTracks
          .filter((track) => track.releaseId === staticFeatured.id)
          .map(normalizeOhMyTrack),
      })
    }
    return null
  }
}

// Fetch videos from database
export async function getVideos(): Promise<Video[]> {
  try {
    const supabase = createPublicClient()
    if (!supabase) {
      return staticVideos.map(normalizeOhMyVideo)
    }
    
    const { data: videos, error } = await supabase
      .from('videos')
      .select('*')
      .eq('is_public', true)
      .order('release_date', { ascending: false })
    
    if (error) throw error
    
    if (videos && videos.length > 0) {
      return (videos as DbVideo[]).map(mapDbVideo)
    }
    
    return staticVideos.map(normalizeOhMyVideo)
  } catch (error) {
    console.error('Error fetching videos:', error)
    return staticVideos.map(normalizeOhMyVideo)
  }
}

// Get featured video
export async function getFeaturedVideo(): Promise<Video | null> {
  try {
    const supabase = createPublicClient()
    if (!supabase) {
      const staticFeatured = staticVideos.find(v => v.isFeatured)
      return staticFeatured ? normalizeOhMyVideo(staticFeatured) : null
    }
    
    const { data: video, error } = await supabase
      .from('videos')
      .select('*')
      .eq('is_featured', true)
      .eq('is_public', true)
      .order('release_date', { ascending: false })
      .limit(1)
      .single()
    
    if (error && error.code !== 'PGRST116') throw error
    
    if (video) {
      return mapDbVideo(video as DbVideo)
    }
    
    // Fallback
    const videos = await getVideos()
    return videos[0] || null
  } catch (error) {
    console.error('Error fetching featured video:', error)
    const staticFeatured = staticVideos.find(v => v.isFeatured)
    if (staticFeatured) {
      return normalizeOhMyVideo(staticFeatured)
    }
    return null
  }
}

// Get upcoming shows
export async function getUpcomingShows() {
  try {
    const supabase = createPublicClient()
    if (!supabase) {
      return []
    }
    const today = new Date().toISOString().split('T')[0]
    
    const { data: shows, error } = await supabase
      .from('shows')
      .select('*')
      .gte('date', today)
      .eq('is_cancelled', false)
      .order('date', { ascending: true })
    
    if (error) throw error
    
    return (shows || []) as DbShow[]
  } catch (error) {
    console.error('Error fetching shows:', error)
    return []
  }
}

// Get site settings
export async function getSiteSettings() {
  try {
    const supabase = createPublicClient()
    if (!supabase) {
      return {
        artistName: staticSettings.artistName,
        tagline: staticSettings.tagline,
        heroHeadline: staticSettings.heroHeadline,
        heroSubheadline: staticSettings.heroSubheadline || '',
        seoTitle: staticSettings.seoTitle,
        seoDescription: staticSettings.seoDescription,
      }
    }
    
    const { data: settingsData, error } = await supabase
      .from('site_settings')
      .select('key, value')
    
    if (error) throw error
    
    if (settingsData && settingsData.length > 0) {
      const settings: Record<string, string> = {}
      settingsData.forEach(({ key, value }) => {
        settings[key] = value
      })
      return settings
    }
    
    // Fallback to static settings
    return {
      artistName: staticSettings.artistName,
      tagline: staticSettings.tagline,
      heroHeadline: staticSettings.heroHeadline,
      heroSubheadline: staticSettings.heroSubheadline || '',
      seoTitle: staticSettings.seoTitle,
      seoDescription: staticSettings.seoDescription,
    }
  } catch (error) {
    console.error('Error fetching settings:', error)
    return {
      artistName: staticSettings.artistName,
      tagline: staticSettings.tagline,
      heroHeadline: staticSettings.heroHeadline,
      heroSubheadline: staticSettings.heroSubheadline || '',
      seoTitle: staticSettings.seoTitle,
      seoDescription: staticSettings.seoDescription,
    }
  }
}

// Export artist info (static for now)
export { artist }
