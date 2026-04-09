import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// GET - Get comments for content/track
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

    // First, get comments
    let query = supabase
      .from('comments')
      .select('id, text, created_at, updated_at, user_id')
      .order('created_at', { ascending: false })
    
    if (contentId) query = query.eq('content_id', contentId)
    if (trackId) query = query.eq('track_id', trackId)
    
    const { data: comments, error } = await query

    if (error) throw error

    if (!comments || comments.length === 0) {
      return NextResponse.json({ comments: [] })
    }

    // Get unique user IDs
    const userIds = [...new Set(comments.map(c => c.user_id))]

    // Fetch profiles for those users
    const { data: profiles } = await supabase
      .from('profiles')
      .select('id, username, display_name, avatar_url')
      .in('id', userIds)

    // Create a map for quick lookup
    const profileMap = new Map(profiles?.map(p => [p.id, p]) || [])

    // Combine comments with profile data
    const commentsWithProfiles = comments.map(comment => ({
      ...comment,
      profile: profileMap.get(comment.user_id) || {
        id: comment.user_id,
        username: 'Anonymous',
        display_name: 'Anonymous User',
        avatar_url: null
      }
    }))

    return NextResponse.json({ comments: commentsWithProfiles })
  } catch (error) {
    console.error('Error fetching comments:', error)
    return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 })
  }
}

// POST - Create comment
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    // Get current user
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { content_id, track_id, text } = body

    if (!content_id && !track_id) {
      return NextResponse.json(
        { error: 'content_id or track_id is required' },
        { status: 400 }
      )
    }

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Comment text is required' },
        { status: 400 }
      )
    }

    if (text.length > 1000) {
      return NextResponse.json(
        { error: 'Comment must be less than 1000 characters' },
        { status: 400 }
      )
    }

    // Insert comment
    const { data: comment, error } = await supabase
      .from('comments')
      .insert({
        user_id: user.id,
        content_id: content_id || null,
        track_id: track_id || null,
        text: text.trim(),
      })
      .select('id, text, created_at, updated_at, user_id')
      .single()

    if (error) throw error

    // Fetch the user's profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('id, username, display_name, avatar_url')
      .eq('id', user.id)
      .single()

    return NextResponse.json({ 
      comment: {
        ...comment,
        profile: profile || {
          id: user.id,
          username: 'Anonymous',
          display_name: 'Anonymous User',
          avatar_url: null
        }
      }
    })
  } catch (error) {
    console.error('Error creating comment:', error)
    return NextResponse.json({ error: 'Failed to create comment' }, { status: 500 })
  }
}

// DELETE - Delete comment
export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    // Get current user
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = request.nextUrl
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Comment ID is required' }, { status: 400 })
    }

    // Check if user owns the comment or is admin
    const { data: comment } = await supabase
      .from('comments')
      .select('user_id')
      .eq('id', id)
      .single()

    if (!comment) {
      return NextResponse.json({ error: 'Comment not found' }, { status: 404 })
    }

    // Check if user is admin
    const { data: profile } = await supabase
      .from('profiles')
      .select('is_admin')
      .eq('id', user.id)
      .single()

    if (comment.user_id !== user.id && !profile?.is_admin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id)

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting comment:', error)
    return NextResponse.json({ error: 'Failed to delete comment' }, { status: 500 })
  }
}
