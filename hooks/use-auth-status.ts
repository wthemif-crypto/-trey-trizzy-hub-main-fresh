'use client'

import { useEffect, useMemo, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'

export function useAuthStatus() {
  const supabase = useMemo(() => createClient(), [])
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    if (!supabase) {
      setIsAuthenticated(false)
      setAuthReady(true)
      return
    }

    let mounted = true

    const syncAuthState = async (accessToken?: string) => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser(accessToken)

      if (!mounted) return

      setIsAuthenticated(!error && !!user)
      setAuthReady(true)
    }

    const syncSessionState = (session: Session | null) => {
      if (!session?.access_token) {
        if (!mounted) return

        setIsAuthenticated(false)
        setAuthReady(true)
        return
      }

      // Validate the access token outside the auth callback before trusting it.
      setTimeout(() => {
        void syncAuthState(session.access_token)
      }, 0)
    }

    void syncAuthState()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return

      if (event === 'SIGNED_OUT') {
        setIsAuthenticated(false)
        setAuthReady(true)
        return
      }

      syncSessionState(session)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [supabase])

  return {
    authReady,
    isAuthenticated,
    supabase,
  }
}
