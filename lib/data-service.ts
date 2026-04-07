import { createClient } from '@/lib/supabase/server'
import { releases as staticReleases, videos as staticVideos, tracks as staticTracks, siteSettings as staticSettings, artist } from '@/lib/data'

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

// Fetch releases from database with fallback to static data
export async function getReleases() {
  try {
    const supabase = await createClient()
    
    const { data: releases, error } = await supabase
      .from('releases')
      .select('*, tracks(*)')
      .eq('is_public', true)
      .order('release_date', { ascending: false })
    
    if (error) throw error
    
    // If we have database releases, use them
    if (releases && releases.length > 0) {
      return releases as DbRelease[]
    }
    
    // Fallback to static data
    return staticReleases.map(r => ({
      id: r.id,
      title: r.title,
      type: r.type,
      release_date: r.releaseDate.toISOString(),
      description: r.description,
      cover_art_url: null,
      is_featured: r.isFeatured,
      is_public: r.isPublic,
      mood: r.mood,
      streaming_links: r.streamingLinks,
      created_at: r.createdAt.toISOString(),
      updated_at: r.updatedAt.toISOString(),
      tracks: staticTracks.filter(t => t.releaseId === r.id).map(t => ({
        id: t.id,
        release_id: t.releaseId,
        title: t.title,
        track_number: t.trackNumber,
        duration: t.duration,
        is_explicit: t.isExplicit,
        preview_url: null,
        is_public: t.isPublic,
        is_members_only: t.isMembersOnly,
      }))
    })) as DbRelease[]
  } catch (error) {
    console.error('Error fetching releases:', error)
    // Return static data on error
    return staticReleases.map(r => ({
      id: r.id,
      title: r.title,
      type: r.type,
      release_date: r.releaseDate.toISOString(),
      description: r.description,
      cover_art_url: null,
      is_featured: r.isFeatured,
      is_public: r.isPublic,
      mood: r.mood,
      streaming_links: r.streamingLinks,
      created_at: r.createdAt.toISOString(),
      updated_at: r.updatedAt.toISOString(),
      tracks: staticTracks.filter(t => t.releaseId === r.id).map(t => ({
        id: t.id,
        release_id: t.releaseId,
        title: t.title,
        track_number: t.trackNumber,
        duration: t.duration,
        is_explicit: t.isExplicit,
        preview_url: null,
        is_public: t.isPublic,
        is_members_only: t.isMembersOnly,
      }))
    })) as DbRelease[]
  }
}

// Get featured release
export async function getFeaturedRelease() {
  try {
    const supabase = await createClient()
    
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
      return release as DbRelease
    }
    
    // Fallback to most recent release
    const releases = await getReleases()
    return releases[0] || null
  } catch (error) {
    console.error('Error fetching featured release:', error)
    const staticFeatured = staticReleases.find(r => r.isFeatured)
    if (staticFeatured) {
      return {
        id: staticFeatured.id,
        title: staticFeatured.title,
        type: staticFeatured.type,
        release_date: staticFeatured.releaseDate.toISOString(),
        description: staticFeatured.description,
        cover_art_url: null,
        is_featured: true,
        is_public: true,
        mood: staticFeatured.mood,
        streaming_links: staticFeatured.streamingLinks,
        created_at: staticFeatured.createdAt.toISOString(),
        updated_at: staticFeatured.updatedAt.toISOString(),
        tracks: staticTracks.filter(t => t.releaseId === staticFeatured.id).map(t => ({
          id: t.id,
          release_id: t.releaseId,
          title: t.title,
          track_number: t.trackNumber,
          duration: t.duration,
          is_explicit: t.isExplicit,
          preview_url: null,
          is_public: t.isPublic,
          is_members_only: t.isMembersOnly,
        }))
      } as DbRelease
    }
    return null
  }
}

// Fetch videos from database
export async function getVideos() {
  try {
    const supabase = await createClient()
    
    const { data: videos, error } = await supabase
      .from('videos')
      .select('*')
      .eq('is_public', true)
      .order('release_date', { ascending: false })
    
    if (error) throw error
    
    if (videos && videos.length > 0) {
      return videos as DbVideo[]
    }
    
    // Fallback to static data
    return staticVideos.map(v => ({
      id: v.id,
      title: v.title,
      type: v.type,
      youtube_url: v.youtubeUrl,
      vimeo_url: v.vimeoUrl,
      thumbnail_url: v.thumbnailUrl,
      duration: v.duration,
      release_date: v.releaseDate.toISOString(),
      description: v.description,
      is_featured: v.isFeatured,
      is_public: v.isPublic,
      release_id: v.releaseId,
    })) as DbVideo[]
  } catch (error) {
    console.error('Error fetching videos:', error)
    return staticVideos.map(v => ({
      id: v.id,
      title: v.title,
      type: v.type,
      youtube_url: v.youtubeUrl,
      vimeo_url: v.vimeoUrl,
      thumbnail_url: v.thumbnailUrl,
      duration: v.duration,
      release_date: v.releaseDate.toISOString(),
      description: v.description,
      is_featured: v.isFeatured,
      is_public: v.isPublic,
      release_id: v.releaseId,
    })) as DbVideo[]
  }
}

// Get featured video
export async function getFeaturedVideo() {
  try {
    const supabase = await createClient()
    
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
      return video as DbVideo
    }
    
    // Fallback
    const videos = await getVideos()
    return videos[0] || null
  } catch (error) {
    console.error('Error fetching featured video:', error)
    const staticFeatured = staticVideos.find(v => v.isFeatured)
    if (staticFeatured) {
      return {
        id: staticFeatured.id,
        title: staticFeatured.title,
        type: staticFeatured.type,
        youtube_url: staticFeatured.youtubeUrl,
        vimeo_url: staticFeatured.vimeoUrl,
        thumbnail_url: staticFeatured.thumbnailUrl,
        duration: staticFeatured.duration,
        release_date: staticFeatured.releaseDate.toISOString(),
        description: staticFeatured.description,
        is_featured: true,
        is_public: true,
        release_id: staticFeatured.releaseId,
      } as DbVideo
    }
    return null
  }
}

// Get upcoming shows
export async function getUpcomingShows() {
  try {
    const supabase = await createClient()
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
    const supabase = await createClient()
    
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
