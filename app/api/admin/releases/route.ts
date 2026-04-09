import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()
    
    const { data: releases, error } = await supabase
      .from('releases')
      .select('*, tracks(*)')
      .order('release_date', { ascending: false })
    
    if (error) throw error
    
    return NextResponse.json({ releases })
  } catch (error) {
    console.error('Error fetching releases:', error)
    return NextResponse.json({ error: 'Failed to fetch releases' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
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
    
    // Insert release
    const { data: release, error: releaseError } = await supabase
      .from('releases')
      .insert({
        ...releaseData,
        created_by: user.id,
      })
      .select()
      .single()
    
    if (releaseError) throw releaseError
    
    // Insert tracks if provided
    if (trackData && trackData.length > 0) {
      const tracksWithReleaseId = trackData.map((track: any, index: number) => ({
        ...track,
        release_id: release.id,
        track_number: index + 1,
      }))
      
      const { error: tracksError } = await supabase
        .from('tracks')
        .insert(tracksWithReleaseId)
      
      if (tracksError) throw tracksError
    }
    
    return NextResponse.json({ release })
  } catch (error) {
    console.error('Error creating release:', error)
    return NextResponse.json({ error: 'Failed to create release' }, { status: 500 })
  }
}
