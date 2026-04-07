import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    
    const { data: release, error } = await supabase
      .from('releases')
      .select('*, tracks(*)')
      .eq('id', id)
      .single()
    
    if (error) throw error
    
    return NextResponse.json({ release })
  } catch (error) {
    console.error('Error fetching release:', error)
    return NextResponse.json({ error: 'Failed to fetch release' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    
    // Verify admin
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const { data: adminUser } = await supabase
      .from('admin_users')
      .select('id')
      .eq('user_id', user.id)
      .single()
    
    if (!adminUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { tracks: trackData, ...releaseData } = body
    
    // Update release
    const { data: release, error: releaseError } = await supabase
      .from('releases')
      .update(releaseData)
      .eq('id', id)
      .select()
      .single()
    
    if (releaseError) throw releaseError
    
    // Update tracks if provided
    if (trackData) {
      // Delete existing tracks
      await supabase.from('tracks').delete().eq('release_id', id)
      
      // Insert new tracks
      if (trackData.length > 0) {
        const tracksWithReleaseId = trackData.map((track: any, index: number) => ({
          ...track,
          release_id: id,
          track_number: index + 1,
          id: undefined, // Remove id to create new records
        }))
        
        await supabase.from('tracks').insert(tracksWithReleaseId)
      }
    }
    
    return NextResponse.json({ release })
  } catch (error) {
    console.error('Error updating release:', error)
    return NextResponse.json({ error: 'Failed to update release' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    
    // Verify admin
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const { data: adminUser } = await supabase
      .from('admin_users')
      .select('id')
      .eq('user_id', user.id)
      .single()
    
    if (!adminUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Delete release (tracks will be cascade deleted)
    const { error } = await supabase
      .from('releases')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting release:', error)
    return NextResponse.json({ error: 'Failed to delete release' }, { status: 500 })
  }
}
