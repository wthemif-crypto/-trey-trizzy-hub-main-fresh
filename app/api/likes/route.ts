import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// GET - Get like status and count for content/track
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const contentId = searchParams.get('content_id')
    const trackId = searchParams.get('track_id')

    if (!contentId && !trackId) {
      return NextResponse.json(
        { error: 'content_id or track_id is required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    
    // Get current user
    const { data: { user } } = await supabase.auth.getUser()

    // Build query for like count
    let countQuery = supabase.from('likes').select('id', { count: 'exact' })
    if (contentId) countQuery = countQuery.eq('content_id', contentId)
    if (trackId) countQuery = countQuery.eq('track_id', trackId)
    
    const { count } = await countQuery

    // Check if current user has liked
    let isLiked = false
    if (user) {
      let likeQuery = supabase.from('likes').select('id').eq('user_id', user.id)
      if (contentId) likeQuery = likeQuery.eq('content_id', contentId)
      if (trackId) likeQuery = likeQuery.eq('track_id', trackId)
      
      const { data: likeData } = await likeQuery.single()
      isLiked = !!likeData
    }

    return NextResponse.json({
      count: count || 0,
      isLiked,
      isAuthenticated: !!user,
    })
  } catch (error) {
    console.error('Error fetching likes:', error)
    return NextResponse.json({ error: 'Failed to fetch likes' }, { status: 500 })
  }
}

// POST - Toggle like
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    // Get current user
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { content_id, track_id } = body

    if (!content_id && !track_id) {
      return NextResponse.json(
        { error: 'content_id or track_id is required' },
        { status: 400 }
      )
    }

    // Check if already liked
    let existingQuery = supabase.from('likes').select('id').eq('user_id', user.id)
    if (content_id) existingQuery = existingQuery.eq('content_id', content_id)
    if (track_id) existingQuery = existingQuery.eq('track_id', track_id)
    
    const { data: existing } = await existingQuery.single()

    if (existing) {
      // Unlike - delete the like
      const { error } = await supabase.from('likes').delete().eq('id', existing.id)
      if (error) throw error
      
      return NextResponse.json({ liked: false })
    } else {
      // Like - create new like
      const { error } = await supabase.from('likes').insert({
        user_id: user.id,
        content_id: content_id || null,
        track_id: track_id || null,
      })
      if (error) throw error
      
      return NextResponse.json({ liked: true })
    }
  } catch (error) {
    console.error('Error toggling like:', error)
    return NextResponse.json({ error: 'Failed to toggle like' }, { status: 500 })
  }
}
