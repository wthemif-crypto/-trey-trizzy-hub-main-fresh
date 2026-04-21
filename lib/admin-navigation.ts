export type AdminNavItem = {
  label: string
  href: string
  description: string
  shortLabel?: string
  badge?: string
}

export type AdminNavGroup = {
  label: string
  items: AdminNavItem[]
}

export const ADMIN_NAV_GROUPS: AdminNavGroup[] = [
  {
    label: 'Command Center',
    items: [
      {
        label: 'Dashboard',
        href: '/admin',
        description: 'Mission control for site status, growth, and release momentum.',
        shortLabel: 'Home',
      },
      {
        label: 'Audience',
        href: '/admin/audience',
        description: 'Fan signups, segments, supporter flow, and retention health.',
        shortLabel: 'Audience',
      },
      {
        label: 'Community',
        href: '/admin/community',
        description: 'Profiles, moderation, featured members, and community health.',
        shortLabel: 'Community',
      },
      {
        label: 'Email Studio',
        href: '/admin/email',
        description: 'Campaign writing, AI drafting, scheduling, and blast analytics.',
        badge: 'AI',
        shortLabel: 'Email',
      },
      {
        label: 'Analytics',
        href: '/admin/analytics',
        description: 'Traffic, conversion signals, release engagement, and campaign lift.',
        shortLabel: 'Stats',
      },
    ],
  },
  {
    label: 'Publishing',
    items: [
      {
        label: 'Site Content',
        href: '/admin/content',
        description: 'Homepage storytelling, posts, publishing states, and revisions.',
      },
      {
        label: 'Releases',
        href: '/admin/releases',
        description: 'Release rollout control, featured projects, and campaign timing.',
      },
      {
        label: 'Go Live',
        href: '/admin/go-live',
        description: 'Hidden tabs, rollout timing, and staged pages that are ready to surface.',
      },
      {
        label: 'Video & Visuals',
        href: '/admin/videos',
        description: 'Videos, visual campaigns, cover art, and launch assets.',
      },
      {
        label: 'Media Library',
        href: '/admin/media',
        description: 'Images, logos, artwork, promo assets, and brand files.',
      },
      {
        label: 'Popups & Banners',
        href: '/admin/banners',
        description: 'Site banners, public notices, drop alerts, and update messaging.',
      },
    ],
  },
  {
    label: 'Platform Control',
    items: [
      {
        label: 'Site Controls',
        href: '/admin/site-controls',
        description: 'Maintenance mode, update state, downtime messaging, and access control.',
      },
      {
        label: 'SEO & Search',
        href: '/admin/seo',
        description: 'Search visibility, metadata, indexing signals, and structured content.',
      },
      {
        label: 'Settings',
        href: '/admin/settings',
        description: 'Global identity, social links, contact details, and homepage settings.',
        shortLabel: 'Settings',
      },
      {
        label: 'Admin Users',
        href: '/admin/users',
        description: 'Role-based access, admin activity, and security posture.',
      },
    ],
  },
]

const ADMIN_ROUTE_ALIASES: Record<string, string> = {
  '/admin/fans': '/admin/audience',
  '/admin/email-blasts': '/admin/email',
  '/admin/posts': '/admin/content',
  '/admin/announcements': '/admin/banners',
  '/admin/seo-search': '/admin/seo',
  '/admin/admin-users': '/admin/users',
}

export function resolveAdminPath(pathname: string | null | undefined) {
  const normalizedPath = pathname || '/admin'
  const aliasEntry = Object.entries(ADMIN_ROUTE_ALIASES)
    .filter(([legacyPath]) => normalizedPath === legacyPath || normalizedPath.startsWith(`${legacyPath}/`))
    .sort((a, b) => b[0].length - a[0].length)[0]

  if (!aliasEntry) {
    return normalizedPath
  }

  const [legacyPath, canonicalPath] = aliasEntry
  return normalizedPath.replace(legacyPath, canonicalPath)
}

export function getAdminPageMeta(pathname: string | null | undefined) {
  const canonicalPath = resolveAdminPath(pathname)

  const allItems = ADMIN_NAV_GROUPS.flatMap((group) => group.items)
  const match = allItems
    .filter((item) => canonicalPath === item.href || (item.href !== '/admin' && canonicalPath.startsWith(item.href)))
    .sort((a, b) => b.href.length - a.href.length)[0]

  return match ?? ADMIN_NAV_GROUPS[0].items[0]
}
