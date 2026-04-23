import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

function hasCompletedOnboarding(value: unknown) {
  return value === true || value === 'true'
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const code = searchParams.get('code')
  const requestedNext = searchParams.get('next')

  const next =
    requestedNext && requestedNext.startsWith('/')
      ? requestedNext
      : '/fan-access'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user && !hasCompletedOnboarding(user.user_metadata?.onboarding_completed) && next === '/fan-hub/welcome') {
        return NextResponse.redirect(`${origin}/fan-hub/welcome`)
      }

      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  return NextResponse.redirect(`${origin}/auth/error`)
}
