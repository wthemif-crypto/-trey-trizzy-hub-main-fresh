import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { ImmersiveOnboarding } from '@/components/fan-hub/immersive-onboarding'
import { createClient } from '@/lib/supabase/server'
import { PROMO_CONFIG } from '@/lib/promo-config'

export const metadata: Metadata = {
  title: 'Welcome To Fan Hub',
  description:
    'A first-entry welcome experience that turns Trey Trizzy from public artist hub into a more personal member connection.',
}

function hasCompletedOnboarding(value: unknown) {
  return value === true || value === 'true'
}

export default async function FanHubWelcomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  if (hasCompletedOnboarding(user.user_metadata?.onboarding_completed)) {
    redirect('/fan-hub')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('username, display_name, avatar_url')
    .eq('id', user.id)
    .maybeSingle()

  const fullName =
    typeof user.user_metadata?.full_name === 'string'
      ? user.user_metadata.full_name.trim()
      : ''

  const displayName =
    profile?.display_name?.trim() ||
    fullName ||
    user.email?.split('@')[0] ||
    'Fan'

  const username =
    profile?.username?.trim() ||
    user.email?.split('@')[0]?.toLowerCase().replace(/[^a-z0-9._-]+/g, '-') ||
    'fan'

  const memberSince = user.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'today'

  const firstName = displayName.split(/\s+/)[0] || 'You'
  const currentFocus = PROMO_CONFIG.title || 'The Consultation'
  const onboardingVibe =
    typeof user.user_metadata?.onboarding_vibe === 'string'
      ? user.user_metadata.onboarding_vibe
      : ''
  const onboardingPriority =
    typeof user.user_metadata?.onboarding_priority === 'string'
      ? user.user_metadata.onboarding_priority
      : ''
  const onboardingConnection =
    typeof user.user_metadata?.onboarding_connection === 'string'
      ? user.user_metadata.onboarding_connection
      : ''
  const onboardingInterests = Array.isArray(user.user_metadata?.onboarding_interests)
    ? user.user_metadata.onboarding_interests.filter((item): item is string => typeof item === 'string')
    : []

  return (
    <ImmersiveOnboarding
      initialEmail={user.email || ''}
      initialDisplayName={displayName}
      initialUsername={username}
      initialAvatarUrl={profile?.avatar_url ?? null}
      initialVibe={onboardingVibe}
      initialPriority={onboardingPriority}
      initialConnection={onboardingConnection}
      initialInterests={onboardingInterests}
      currentFocus={currentFocus}
    />
  )
}
