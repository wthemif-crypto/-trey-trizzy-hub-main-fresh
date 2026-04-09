'use client'

import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from 'react'
import type { Track, Release, PlayerState } from '@/types'
import { getTrackAudioUrl } from '@/lib/data'
import { createClient } from '@/lib/supabase/client'

export type AudioPlaybackState = 'idle' | 'loading' | 'playing' | 'paused' | 'error' | 'no-audio' | 'requires-auth'

interface PlayerContextType extends PlayerState {
  play: (track: Track, release?: Release) => void
  pause: () => void
  resume: () => void
  next: () => void
  previous: () => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  toggleShuffle: () => void
  cycleRepeatMode: () => void
  seek: (time: number) => void
  addToQueue: (track: Track) => void
  clearQueue: () => void
  setQueue: (tracks: Track[], startIndex?: number) => void
  // Audio state
  audioState: AudioPlaybackState
  isAuthenticated: boolean
  checkAuth: () => Promise<boolean>
}

const defaultState: PlayerState = {
  currentTrack: null,
  currentRelease: null,
  queue: [],
  isPlaying: false,
  volume: 0.8,
  isMuted: false,
  isShuffled: false,
  repeatMode: 'off',
  currentTime: 0,
  duration: 0,
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined)

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlayerState>(defaultState)
  const [audioState, setAudioState] = useState<AudioPlaybackState>('idle')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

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

  // Check auth on mount and set up audio element
  useEffect(() => {
    checkAuth()
    
    // Initialize audio element
    if (typeof window !== 'undefined' && !audioRef.current) {
      audioRef.current = new Audio()
      audioRef.current.preload = 'metadata'
      
      audioRef.current.addEventListener('loadstart', () => setAudioState('loading'))
      audioRef.current.addEventListener('canplay', () => setAudioState('paused'))
      audioRef.current.addEventListener('playing', () => setAudioState('playing'))
      audioRef.current.addEventListener('pause', () => {
        if (audioRef.current && !audioRef.current.ended) {
          setAudioState('paused')
        }
      })
      audioRef.current.addEventListener('ended', () => {
        setAudioState('idle')
        // Auto-play next track
      })
      audioRef.current.addEventListener('error', () => setAudioState('error'))
      audioRef.current.addEventListener('timeupdate', () => {
        if (audioRef.current) {
          setState(prev => ({ ...prev, currentTime: audioRef.current!.currentTime }))
        }
      })
      audioRef.current.addEventListener('loadedmetadata', () => {
        if (audioRef.current) {
          setState(prev => ({ ...prev, duration: audioRef.current!.duration }))
        }
      })
    }
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [checkAuth])

  // Sync volume with audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = state.isMuted ? 0 : state.volume
    }
  }, [state.volume, state.isMuted])

  const play = useCallback(async (track: Track, release?: Release) => {
    setState(prev => ({
      ...prev,
      currentTrack: track,
      currentRelease: release || prev.currentRelease,
      currentTime: 0,
      duration: track.duration,
    }))
    
    // Check auth before playing
    const authed = await checkAuth()
    
    if (!authed) {
      setAudioState('requires-auth')
      setState(prev => ({ ...prev, isPlaying: false }))
      return
    }
    
    // Get the audio URL
    const audioUrl = getTrackAudioUrl(track.id)
    
    if (!audioUrl) {
      setAudioState('no-audio')
      setState(prev => ({ ...prev, isPlaying: false }))
      return
    }
    
    if (!audioRef.current) return
    
    try {
      setAudioState('loading')
      audioRef.current.src = audioUrl
      await audioRef.current.play()
      setState(prev => ({ ...prev, isPlaying: true }))
    } catch (err) {
      console.error('[v0] Audio playback error:', err)
      setAudioState('error')
      setState(prev => ({ ...prev, isPlaying: false }))
    }
  }, [checkAuth])

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setState(prev => ({ ...prev, isPlaying: false }))
  }, [])

  const resume = useCallback(async () => {
    if (audioRef.current && audioRef.current.src) {
      try {
        await audioRef.current.play()
        setState(prev => ({ ...prev, isPlaying: true }))
      } catch (err) {
        console.error('[v0] Audio resume error:', err)
        setAudioState('error')
      }
    } else {
      // No audio loaded, just update state for simulated playback
      setState(prev => ({ ...prev, isPlaying: true }))
    }
  }, [])

  const next = useCallback(() => {
    setState(prev => {
      if (prev.queue.length === 0) return prev
      const currentIndex = prev.queue.findIndex(t => t.id === prev.currentTrack?.id)
      let nextIndex = currentIndex + 1
      
      if (nextIndex >= prev.queue.length) {
        if (prev.repeatMode === 'all') {
          nextIndex = 0
        } else {
          return { ...prev, isPlaying: false }
        }
      }
      
      const nextTrack = prev.queue[nextIndex]
      return {
        ...prev,
        currentTrack: nextTrack,
        isPlaying: true,
        currentTime: 0,
        duration: nextTrack.duration,
      }
    })
  }, [])

  const previous = useCallback(() => {
    setState(prev => {
      if (prev.queue.length === 0) return prev
      const currentIndex = prev.queue.findIndex(t => t.id === prev.currentTrack?.id)
      let prevIndex = currentIndex - 1
      
      if (prevIndex < 0) {
        if (prev.repeatMode === 'all') {
          prevIndex = prev.queue.length - 1
        } else {
          return { ...prev, currentTime: 0 }
        }
      }
      
      const prevTrack = prev.queue[prevIndex]
      return {
        ...prev,
        currentTrack: prevTrack,
        isPlaying: true,
        currentTime: 0,
        duration: prevTrack.duration,
      }
    })
  }, [])

  const setVolume = useCallback((volume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, volume))
    if (audioRef.current) {
      audioRef.current.volume = clampedVolume
    }
    setState(prev => ({ ...prev, volume: clampedVolume, isMuted: false }))
  }, [])

  const toggleMute = useCallback(() => {
    setState(prev => ({ ...prev, isMuted: !prev.isMuted }))
  }, [])

  const toggleShuffle = useCallback(() => {
    setState(prev => {
      if (!prev.isShuffled) {
        // Shuffle queue
        const shuffled = [...prev.queue].sort(() => Math.random() - 0.5)
        return { ...prev, isShuffled: true, queue: shuffled }
      }
      return { ...prev, isShuffled: false }
    })
  }, [])

  const cycleRepeatMode = useCallback(() => {
    setState(prev => {
      const modes: ('off' | 'all' | 'one')[] = ['off', 'all', 'one']
      const currentIndex = modes.indexOf(prev.repeatMode)
      const nextMode = modes[(currentIndex + 1) % modes.length]
      return { ...prev, repeatMode: nextMode }
    })
  }, [])

  const seek = useCallback((time: number) => {
    if (audioRef.current && audioRef.current.src) {
      audioRef.current.currentTime = time
    }
    setState(prev => ({ ...prev, currentTime: Math.max(0, Math.min(time, prev.duration)) }))
  }, [])

  const addToQueue = useCallback((track: Track) => {
    setState(prev => ({ ...prev, queue: [...prev.queue, track] }))
  }, [])

  const clearQueue = useCallback(() => {
    setState(prev => ({ ...prev, queue: [] }))
  }, [])

  const setQueue = useCallback((tracks: Track[], startIndex = 0) => {
    const track = tracks[startIndex]
    setState(prev => ({
      ...prev,
      queue: tracks,
      currentTrack: track,
      isPlaying: true,
      currentTime: 0,
      duration: track?.duration || 0,
    }))
  }, [])

  return (
    <PlayerContext.Provider
      value={{
        ...state,
        play,
        pause,
        resume,
        next,
        previous,
        setVolume,
        toggleMute,
        toggleShuffle,
        cycleRepeatMode,
        seek,
        addToQueue,
        clearQueue,
        setQueue,
        audioState,
        isAuthenticated,
        checkAuth,
      }}
    >
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const context = useContext(PlayerContext)
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider')
  }
  return context
}
