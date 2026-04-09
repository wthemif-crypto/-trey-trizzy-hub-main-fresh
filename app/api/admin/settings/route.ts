import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()
    
    const { data: settings, error } = await supabase
      .from('site_settings')
      .select('*')
      .single()
    
    if (error && error.code !== 'PGRST116') throw error // PGRST116 = no rows
    
    return NextResponse.json({ settings: settings || null })
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient()
    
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
    
    // Check if settings exist
    const { data: existing } = await supabase
      .from('site_settings')
      .select('id')
      .single()
    
    let settings
    if (existing) {
      // Update existing
      const { data, error } = await supabase
        .from('site_settings')
        .update(body)
        .eq('id', existing.id)
        .select()
        .single()
      
      if (error) throw error
      settings = data
    } else {
      // Insert new
      const { data, error } = await supabase
        .from('site_settings')
        .insert(body)
        .select()
        .single()
      
      if (error) throw error
      settings = data
    }
    
    return NextResponse.json({ settings })
  } catch (error) {
    console.error('Error updating settings:', error)
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}
