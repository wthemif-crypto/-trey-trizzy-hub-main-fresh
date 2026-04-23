import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

function hasCompletedOnboarding(value: unknown) {
  return value === true || value === 'true'
}

function sanitizeString(value: unknown, maxLength: number) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function sanitizeStringArray(value: unknown, maxItems: number, maxLength: number) {
  if (!Array.isArray(value)) {
    return [] as string[]
  }

  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxLength))
    .filter(Boolean)
    .slice(0, maxItems)
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json().catch(() => ({}))
    const vibe = sanitizeString(body.vibe, 40)
    const priority = sanitizeString(body.priority, 60)
    const connection = sanitizeString(body.connection, 60)
    const interests = sanitizeStringArray(body.interests, 6, 40)

    const nextMetadata = {
      ...(user.user_metadata || {}),
      onboarding_completed: true,
      onboarding_completed_at: new Date().toISOString(),
      onboarding_vibe: vibe || null,
      onboarding_priority: priority || null,
      onboarding_connection: connection || null,
      onboarding_interests: interests,
    }

    if (
      hasCompletedOnboarding(user.user_metadata?.onboarding_completed) &&
      user.user_metadata?.onboarding_vibe === nextMetadata.onboarding_vibe &&
      user.user_metadata?.onboarding_priority === nextMetadata.onboarding_priority &&
      user.user_metadata?.onboarding_connection === nextMetadata.onboarding_connection &&
      JSON.stringify(user.user_metadata?.onboarding_interests ?? []) === JSON.stringify(interests)
    ) {
      return NextResponse.json({ ok: true })
    }

    const { error } = await supabase.auth.updateUser({
      data: nextMetadata,
    })

    if (error) {
      throw error
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Error completing onboarding:', error)
    return NextResponse.json({ error: 'Failed to complete onboarding' }, { status: 500 })
  }
}
