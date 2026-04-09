'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { getTrackAudioUrl } from '@/lib/data'
import { createClient } from '@/lib/supabase/client'

export type AudioState = 'idle' | 'loading' | 'playing' | 'paused' | 'error' | 'no-audio' | 'requires-auth'

interface UseAudioPlayerReturn {
  audioRef: React.RefObject<HTMLAudioElement | null>
  audioState: AudioState
  errorMessage: string | null
  isAuthenticated: boolean
  currentTime: number
  duration: number
  play: (trackId: string) => Promise<void>
  pause: () => void
  resume: () => void
  seek: (time: number) => void
  setVolume: (volume: number) => void
  checkAuth: () => Promise<boolean>
}

export function useAudioPlayer(): UseAudioPlayerReturn {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [audioState, setAudioState] = useState<AudioState>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  // Check authentication status
  const checkAuth = useCallback(async (): Promise<boolean> => {
    try {
      const supabase = createClient()
      const { data: { user }, error } = await supabase.auth.getUser()
      
      if (error || !user) {
        setIsAuthenticated(false)
        return false
      }
      
      setIsAuthenticated(true)
      return true
    } catch {
      setIsAuthenticated(false)
      return false
    }
  }, [])

  // Check auth on mount
  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  // Initialize audio element
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
      audioRef.current.preload = 'metadata'
      
      audioRef.current.addEventListener('loadstart', () => {
        setAudioState('loading')
      })
      
      audioRef.current.addEventListener('canplay', () => {
        setAudioState('paused')
      })
      
      audioRef.current.addEventListener('playing', () => {
        setAudioState('playing')
      })
      
      audioRef.current.addEventListener('pause', () => {
        if (audioRef.current && !audioRef.current.ended) {
          setAudioState('paused')
        }
      })
      
      audioRef.current.addEventListener('ended', () => {
        setAudioState('idle')
      })
      
      audioRef.current.addEventListener('error', () => {
        setAudioState('error')
        setErrorMessage('Failed to load audio')
      })
      
      audioRef.current.addEventListener('timeupdate', () => {
        if (audioRef.current) {
          setCurrentTime(audioRef.current.currentTime)
        }
      })
      
      audioRef.current.addEventListener('loadedmetadata', () => {
        if (audioRef.current) {
          setDuration(audioRef.current.duration)
        }
      })
    }
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [])

  const play = useCallback(async (trackId: string): Promise<void> => {
    // First check authentication
    const authed = await checkAuth()
    
    if (!authed) {
      setAudioState('requires-auth')
      setErrorMessage('Sign in to listen to full tracks')
      return
    }
    
    // Get the audio URL for this track
    const audioUrl = getTrackAudioUrl(trackId)
    
    if (!audioUrl) {
      setAudioState('no-audio')
      setErrorMessage('Audio coming soon')
      return
    }
    
    if (!audioRef.current) return
    
    try {
      setAudioState('loading')
      setErrorMessage(null)
      
      audioRef.current.src = audioUrl
      await audioRef.current.play()
    } catch (err) {
      setAudioState('error')
      setErrorMessage('Playback failed')
      console.error('[v0] Audio playback error:', err)
    }
  }, [checkAuth])

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
  }, [])

  const resume = useCallback(async () => {
    if (audioRef.current && audioRef.current.src) {
      try {
        await audioRef.current.play()
      } catch (err) {
        setAudioState('error')
        setErrorMessage('Playback failed')
        console.error('[v0] Audio resume error:', err)
      }
    }
  }, [])

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }, [])

  const setVolume = useCallback((volume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0, Math.min(1, volume))
    }
  }, [])

  return {
    audioRef,
    audioState,
    errorMessage,
    isAuthenticated,
    currentTime,
    duration,
    play,
    pause,
    resume,
    seek,
    setVolume,
    checkAuth,
  }
}
