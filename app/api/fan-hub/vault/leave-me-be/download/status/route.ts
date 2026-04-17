import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ claimed: false }, { status: 401 })
    }

    const claimed =
      user.user_metadata?.leave_me_be_downloaded === true ||
      user.user_metadata?.leave_me_be_downloaded === 'true'

    return NextResponse.json({ claimed })
  } catch (error) {
    console.error('Failed to fetch Leave Me Be download status:', error)
    return NextResponse.json({ claimed: false }, { status: 500 })
  }
}
