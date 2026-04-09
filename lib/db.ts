import { createClient } from '@/lib/supabase/server'

// Types for database content
export interface DBContent {
  id: string
  title: string
  description: string | null
  type: 'video' | 'photo' | 'music'
  url: string
  thumbnail_url: string | null
  is_premium: boolean
  is_published: boolean
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
}

// Fetch all public content of a specific type
export async function getPublicContent(type: 'video' | 'photo' | 'music'): Promise<DBContent[]> {
  try {
    const supabase = await createClient()
    
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .eq('type', type)
      .eq('is_published', true)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching content:', error)
      return []
    }
    
    return data || []
  } catch (error) {
    console.error('Error fetching content:', error)
    return []
  }
}

// Fetch all public videos
export async function getVideos(): Promise<DBContent[]> {
  return getPublicContent('video')
}

// Fetch all public photos
export async function getPhotos(): Promise<DBContent[]> {
  return getPublicContent('photo')
}

// Fetch all public music
export async function getMusic(): Promise<DBContent[]> {
  return getPublicContent('music')
}

// Fetch a single content item by ID
export async function getContentById(id: string): Promise<DBContent | null> {
  try {
    const supabase = await createClient()
    
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching content:', error)
      return null
    }
    
    return data
  } catch (error) {
    console.error('Error fetching content:', error)
    return null
  }
}

// Fetch featured content (most recent premium content or first public)
export async function getFeaturedContent(type: 'video' | 'photo' | 'music'): Promise<DBContent | null> {
  try {
    const supabase = await createClient()
    
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .eq('type', type)
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
    
    if (error) {
      return null
    }
    
    return data
  } catch (error) {
    console.error('Error fetching featured content:', error)
    return null
  }
}

// Fetch premium content (requires authentication)
export async function getPremiumContent(type: 'video' | 'photo' | 'music'): Promise<DBContent[]> {
  try {
    const supabase = await createClient()
    
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .eq('type', type)
      .eq('is_premium', true)
      .eq('is_published', true)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching premium content:', error)
      return []
    }
    
    return data || []
  } catch (error) {
    console.error('Error fetching premium content:', error)
    return []
  }
}

// Count content by type
export async function getContentCount(type: 'video' | 'photo' | 'music'): Promise<number> {
  try {
    const supabase = await createClient()
    
    const { count, error } = await supabase
      .from('content')
      .select('*', { count: 'exact', head: true })
      .eq('type', type)
      .eq('is_published', true)
    
    if (error) {
      console.error('Error counting content:', error)
      return 0
    }
    
    return count || 0
  } catch (error) {
    console.error('Error counting content:', error)
    return 0
  }
}
