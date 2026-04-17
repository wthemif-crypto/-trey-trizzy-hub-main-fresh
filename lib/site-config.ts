export const APEX_PRODUCTION_HOST = 'treytrizzy.com'
export const PREFERRED_PRODUCTION_HOST = 'www.treytrizzy.com'
export const CANONICAL_SITE_URL = `https://${PREFERRED_PRODUCTION_HOST}`

function normalizeSiteUrl(value?: string | null) {
  if (!value) return CANONICAL_SITE_URL

  const trimmed = value.trim()
  if (!trimmed) return CANONICAL_SITE_URL

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`

  try {
    const normalizedUrl = new URL(withProtocol)

    // Keep the canonical production host stable even if someone configures the apex domain.
    if (normalizedUrl.hostname === APEX_PRODUCTION_HOST) {
      normalizedUrl.hostname = PREFERRED_PRODUCTION_HOST
    }

    return normalizedUrl.toString().replace(/\/+$/, '')
  } catch {
    return withProtocol.replace(/\/+$/, '')
  }
}

export const SITE_NAME = 'Trey Trizzy'
export const DEPLOYMENT_SITE_URL = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL,
)
export const SITE_URL = CANONICAL_SITE_URL
export const ROBOTS_URL = new URL('/robots.txt', SITE_URL).toString()
export const SITEMAP_URL = new URL('/sitemap.xml', SITE_URL).toString()

export function shouldRedirectToPreferredHost(hostname?: string | null) {
  if (!hostname) return false

  const normalizedHost = hostname.toLowerCase().trim()
  return normalizedHost === APEX_PRODUCTION_HOST
}

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//i.test(path)) {
    return path
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return new URL(normalizedPath, SITE_URL).toString()
}
