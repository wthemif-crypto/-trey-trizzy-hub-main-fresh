import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

type CookieAdminSession = {
  id: string
  username: string
  exp: number
}

function hasCompletedOnboarding(value: unknown) {
  return value === true || value === 'true'
}

function getCookieAdminSession(request: NextRequest): CookieAdminSession | null {
  const sessionCookie = request.cookies.get('admin_session')

  if (!sessionCookie?.value) {
    return null
  }

  try {
    const session = JSON.parse(atob(sessionCookie.value)) as CookieAdminSession

    if (session.exp < Date.now()) {
      return null
    }

    return session
  } catch {
    return null
  }
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })
  const pathname = request.nextUrl.pathname

  try {
    if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
      const cookieAdminSession = getCookieAdminSession(request)
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (!supabaseUrl || !supabaseAnonKey) {
        if (cookieAdminSession) {
          return supabaseResponse
        }

        const url = request.nextUrl.clone()
        url.pathname = '/admin/login'
        url.search = ''
        return NextResponse.redirect(url)
      }
    }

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

    if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
      const cookieAdminSession = getCookieAdminSession(request)

      if (cookieAdminSession) {
        return supabaseResponse
      }

      if (!user) {
        const url = request.nextUrl.clone()
        url.pathname = '/admin/login'
        url.search = ''
        return NextResponse.redirect(url)
      }

      const isAdminFromMetadata = user.user_metadata?.is_admin === true

      const { data: profile } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', user.id)
        .single()

      const isAdminFromProfile = profile?.is_admin === true

      if (!isAdminFromMetadata && !isAdminFromProfile) {
        const url = request.nextUrl.clone()
        url.pathname = '/admin/login'
        url.search = ''
        return NextResponse.redirect(url)
      }

      return supabaseResponse
    }

    const protectedUserRoutes = [
      '/dashboard',
      '/fan-access/premium',
      '/fan-hub',
    ]
    const onboardingRoute = '/fan-hub/welcome'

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
      user &&
      request.nextUrl.pathname.startsWith('/fan-hub') &&
      !request.nextUrl.pathname.startsWith(onboardingRoute) &&
      !hasCompletedOnboarding(user.user_metadata?.onboarding_completed)
    ) {
      const url = request.nextUrl.clone()
      url.pathname = onboardingRoute
      url.search = ''
      return NextResponse.redirect(url)
    }

    if (
      guestOnlyRoutes.some((path) =>
        request.nextUrl.pathname.startsWith(path),
      ) &&
      user
    ) {
      const url = request.nextUrl.clone()
      url.pathname = hasCompletedOnboarding(user.user_metadata?.onboarding_completed)
        ? '/fan-hub'
        : onboardingRoute
      return NextResponse.redirect(url)
    }

    return supabaseResponse
  } catch (error) {
    console.error('[v0] Middleware error:', error)

    if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
      const cookieAdminSession = getCookieAdminSession(request)

      if (!cookieAdminSession) {
        const url = request.nextUrl.clone()
        url.pathname = '/admin/login'
        url.search = ''
        return NextResponse.redirect(url)
      }
    }

    return supabaseResponse
  }
}
