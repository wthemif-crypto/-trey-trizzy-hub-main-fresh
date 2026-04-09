import { NextRequest, NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { createClient } from '@/lib/supabase/server'

// GET - List all content
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const type = searchParams.get('type') // 'video', 'photo', 'music'
    
    const supabase = await createClient()
    
    let query = supabase
      .from('content')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (type) {
      query = query.eq('type', type)
    }
    
    const { data, error } = await query
    
    if (error) throw error
    
    return NextResponse.json({ content: data || [] })
  } catch (error) {
    console.error('Error fetching content:', error)
    return NextResponse.json({ error: 'Failed to fetch content' }, { status: 500 })
  }
}

// POST - Create new content
export async function POST(request: NextRequest) {
  try {
    const session = await getAdminSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { 
      title, 
      description, 
      type, 
      url, 
      thumbnail_url, 
      is_premium, 
      is_public, 
      metadata,
      media_source_type,
      media_url,
      access_level
    } = body

    if (!title || !type) {
      return NextResponse.json(
        { error: 'Title and type are required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data, error } = await supabase
      .from('content')
      .insert({
        title,
        description,
        type,
        url: url || media_url,
        file_url: media_source_type === 'upload' ? url : null,
        thumbnail_url,
        is_premium: is_premium || false,
        is_published: is_public !== false,
        metadata: metadata || {},
        media_source_type: media_source_type || 'upload',
        media_url: media_url || url,
        access_level: access_level || 'public',
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ content: data })
  } catch (error) {
    console.error('Error creating content:', error)
    return NextResponse.json({ error: 'Failed to create content' }, { status: 500 })
  }
}

// PATCH - Update content
export async function PATCH(request: NextRequest) {
  try {
    const session = await getAdminSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json({ error: 'Content ID is required' }, { status: 400 })
    }

    const supabase = await createClient()

    // Build update object with only provided fields
    const updateData: Record<string, unknown> = {}
    if (updates.title !== undefined) updateData.title = updates.title
    if (updates.description !== undefined) updateData.description = updates.description
    if (updates.thumbnail_url !== undefined) updateData.thumbnail_url = updates.thumbnail_url
    if (updates.is_premium !== undefined) updateData.is_premium = updates.is_premium
    if (updates.is_published !== undefined) updateData.is_published = updates.is_published
    if (updates.media_source_type !== undefined) updateData.media_source_type = updates.media_source_type
    if (updates.media_url !== undefined) {
      updateData.media_url = updates.media_url
      updateData.url = updates.media_url
    }
    if (updates.access_level !== undefined) updateData.access_level = updates.access_level
    updateData.updated_at = new Date().toISOString()

    const { data, error } = await supabase
      .from('content')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ content: data })
  } catch (error) {
    console.error('Error updating content:', error)
    return NextResponse.json({ error: 'Failed to update content' }, { status: 500 })
  }
}

// DELETE - Delete content
export async function DELETE(request: NextRequest) {
  try {
    const session = await getAdminSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = request.nextUrl
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Content ID is required' }, { status: 400 })
    }

    const supabase = await createClient()

    const { error } = await supabase
      .from('content')
      .delete()
      .eq('id', id)

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting content:', error)
    return NextResponse.json({ error: 'Failed to delete content' }, { status: 500 })
  }
}
