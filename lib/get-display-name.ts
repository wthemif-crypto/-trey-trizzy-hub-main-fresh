import type { User } from '@supabase/supabase-js'

type Profile = {
  username?: string | null
  display_name?: string | null
  full_name?: string | null
}

export type UserProfile = {
  user: User | null
  profile: Profile | null
}

/**
 * Gets clean display name following priority order.
 * Returns null if no usable name found.
 */
export function getDisplayName({ user, profile }: UserProfile): string | null {
  const metadataFullName =
    typeof user?.user_metadata?.full_name === 'string'
      ? user.user_metadata.full_name
      : null

  const candidates = [
    profile?.username,
    profile?.display_name,
    profile?.full_name,
    metadataFullName,
    user?.email?.split('@')[0],
  ]

  for (const value of candidates) {
    if (typeof value === 'string') {
      const clean = value.trim()
      if (clean) return clean
    }
  }

  return null
}
