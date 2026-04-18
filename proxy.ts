import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'
import { PREFERRED_PRODUCTION_HOST, shouldRedirectToPreferredHost } from '@/lib/site-config'

function getRequestHostname(request: NextRequest) {
  const forwardedHost = request.headers.get('x-forwarded-host')
  if (forwardedHost) {
    return forwardedHost.split(',')[0]?.trim().toLowerCase() ?? null
  }

  const host = request.headers.get('host')
  return host?.split(':')[0]?.trim().toLowerCase() ?? null
}

export async function proxy(request: NextRequest) {
  if (shouldRedirectToPreferredHost(getRequestHostname(request))) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.host = PREFERRED_PRODUCTION_HOST
    redirectUrl.port = ''
    redirectUrl.protocol = 'https:'

    // Preserve method and request body when redirecting form submits and API calls
    // from the apex domain to the canonical www host.
    return NextResponse.redirect(redirectUrl, 308)
  }

  return await updateSession(request)
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp3|mp4)$).*)',
  ],
}
