import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()
    
    const { data: shows, error } = await supabase
      .from('shows')
      .select('*')
      .order('date', { ascending: true })
    
    if (error) throw error
    
    return NextResponse.json({ shows })
  } catch (error) {
    console.error('Error fetching shows:', error)
    return NextResponse.json({ error: 'Failed to fetch shows' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const body = await request.json()
    
    const { data: show, error } = await supabase
      .from('shows')
      .insert({
        venue: body.venue,
        city: body.city,
        state: body.state,
        country: body.country || 'USA',
        date: body.date,
        doors_time: body.doors_time,
        show_time: body.show_time,
        ticket_url: body.ticket_url,
        is_sold_out: body.is_sold_out || false,
        is_cancelled: body.is_cancelled || false,
        notes: body.notes,
      })
      .select()
      .single()
    
    if (error) throw error
    
    return NextResponse.json({ show })
  } catch (error) {
    console.error('Error creating show:', error)
    return NextResponse.json({ error: 'Failed to create show' }, { status: 500 })
  }
}
