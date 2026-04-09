import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'

export interface AdminSession {
  id: string
  username: string
  exp: number
  source: 'cookie' | 'supabase'
}

/**
 * Check for admin session from either:
 * 1. Cookie-based session (hardcoded admin)
 * 2. Supabase user with is_admin metadata
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  // First, check cookie-based admin session
  const cookieSession = await getCookieAdminSession()
  if (cookieSession) {
    return cookieSession
  }

  // Then check Supabase-based admin
  const supabaseSession = await getSupabaseAdminSession()
  if (supabaseSession) {
    return supabaseSession
  }

  return null
}

async function getCookieAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('admin_session')

  if (!sessionCookie?.value) {
    return null
  }

  try {
    const session = JSON.parse(
      Buffer.from(sessionCookie.value, 'base64').toString()
    ) as Omit<AdminSession, 'source'>

    // Check if session has expired
    if (session.exp < Date.now()) {
      return null
    }

    return { ...session, source: 'cookie' }
  } catch {
    return null
  }
}

async function getSupabaseAdminSession(): Promise<AdminSession | null> {
  try {
    const supabase = await createClient()
    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
      return null
    }

    // Check if user has admin metadata OR is_admin in profiles table
    const isAdminFromMetadata = user.user_metadata?.is_admin === true
    
    // Also check the profiles table
    const { data: profile } = await supabase
      .from('profiles')
      .select('is_admin')
      .eq('id', user.id)
      .single()
    
    const isAdminFromProfile = profile?.is_admin === true

    if (!isAdminFromMetadata && !isAdminFromProfile) {
      return null
    }

    return {
      id: user.id,
      username: user.email || 'admin',
      exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
      source: 'supabase',
    }
  } catch {
    return null
  }
}

export async function requireAdminAuth(): Promise<AdminSession> {
  const session = await getAdminSession()
  
  if (!session) {
    throw new Error('Unauthorized')
  }
  
  return session
}

/**
 * Check if the current request is from an admin user
 * Useful for API routes
 */
export async function isAdmin(): Promise<boolean> {
  const session = await getAdminSession()
  return session !== null
}
