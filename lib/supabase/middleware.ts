import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  try {
    // Check if environment variables are available
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseAnonKey) {
      // Return early if Supabase is not configured
      return supabaseResponse
    }

    const supabase = createServerClient(
      supabaseUrl,
      supabaseAnonKey,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) =>
              request.cookies.set(name, value),
            )
            supabaseResponse = NextResponse.next({
              request,
            })
            cookiesToSet.forEach(({ name, value, options }) =>
              supabaseResponse.cookies.set(name, value, options),
            )
          },
        },
      },
    )

    const {
      data: { user },
    } = await supabase.auth.getUser()

    const protectedUserRoutes = [
      '/dashboard',
      '/fan-access/premium',
      '/fan-hub',
    ]

    const guestOnlyRoutes = [
      '/auth/login',
      '/auth/sign-up',
    ]

    if (
      protectedUserRoutes.some((path) =>
        request.nextUrl.pathname.startsWith(path),
      ) &&
      !user
    ) {
      const url = request.nextUrl.clone()
      url.pathname = '/auth/login'
      return NextResponse.redirect(url)
    }

    if (
      guestOnlyRoutes.some((path) =>
        request.nextUrl.pathname.startsWith(path),
      ) &&
      user
    ) {
      const url = request.nextUrl.clone()
      url.pathname = '/fan-hub'
      return NextResponse.redirect(url)
    }

    return supabaseResponse
  } catch (error) {
    console.error('[v0] Middleware error:', error)
    return supabaseResponse
  }
}
