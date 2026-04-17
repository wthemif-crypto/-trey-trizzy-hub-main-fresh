'use client'

import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from 'react'
import type { Track, Release, PlayerState } from '@/types'
import { getReleaseById, getTrackAudioUrl } from '@/lib/data'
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
  setQueue: (tracks: Track[], startIndex?: number, release?: Release) => void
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
  const stateRef = useRef<PlayerState>(defaultState)

  useEffect(() => {
    stateRef.current = state
  }, [state])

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

  const resolveRelease = useCallback((track: Track, release?: Release | null) => {
    if (release?.id === track.releaseId) {
      return release
    }

    if (stateRef.current.currentRelease?.id === track.releaseId) {
      return stateRef.current.currentRelease
    }

    return getReleaseById(track.releaseId) ?? null
  }, [])

  const startPlayback = useCallback(
    async (
      track: Track,
      options?: {
        release?: Release | null
        queue?: Track[]
      },
    ) => {
      const resolvedRelease = resolveRelease(track, options?.release)

      setState(prev => ({
        ...prev,
        ...(options?.queue ? { queue: options.queue } : {}),
        currentTrack: track,
        currentRelease: resolvedRelease,
        currentTime: 0,
        duration: track.duration,
      }))

      const authed = await checkAuth()

      if (!authed) {
        if (audioRef.current) {
          audioRef.current.pause()
          audioRef.current.src = ''
        }

        setAudioState('requires-auth')
        setState(prev => ({ ...prev, isPlaying: false }))
        return
      }

      const audioUrl = track.audioUrl ?? getTrackAudioUrl(track.id)

      if (!audioUrl) {
        if (audioRef.current) {
          audioRef.current.pause()
          audioRef.current.src = ''
        }

        setAudioState('no-audio')
        setState(prev => ({ ...prev, isPlaying: false }))
        return
      }

      if (!audioRef.current) return

      try {
        setAudioState('loading')
        audioRef.current.pause()
        audioRef.current.src = audioUrl
        audioRef.current.currentTime = 0
        await audioRef.current.play()
        setState(prev => ({
          ...prev,
          ...(options?.queue ? { queue: options.queue } : {}),
          currentTrack: track,
          currentRelease: resolvedRelease,
          isPlaying: true,
          currentTime: 0,
          duration: track.duration,
        }))
      } catch (err) {
        console.error('[v0] Audio playback error:', err)
        setAudioState('error')
        setState(prev => ({ ...prev, isPlaying: false }))
      }
    },
    [checkAuth, resolveRelease],
  )

  const play = useCallback((track: Track, release?: Release) => {
    void startPlayback(track, { release })
  }, [startPlayback])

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
    } else if (stateRef.current.currentTrack) {
      void startPlayback(stateRef.current.currentTrack, {
        release: stateRef.current.currentRelease,
        queue: stateRef.current.queue,
      })
    }
  }, [startPlayback])

  const next = useCallback(() => {
    const { queue, currentTrack, currentRelease, repeatMode } = stateRef.current

    if (queue.length === 0) return

    if (repeatMode === 'one' && currentTrack) {
      void startPlayback(currentTrack, { release: currentRelease, queue })
      return
    }

    const currentIndex = queue.findIndex(t => t.id === currentTrack?.id)
    let nextIndex = currentIndex + 1

    if (nextIndex >= queue.length) {
      if (repeatMode === 'all') {
        nextIndex = 0
      } else {
        if (audioRef.current) {
          audioRef.current.pause()
        }

        setAudioState('idle')
        setState(prev => ({ ...prev, isPlaying: false, currentTime: prev.duration }))
        return
      }
    }

    const nextTrack = queue[nextIndex]
    if (!nextTrack) return

    void startPlayback(nextTrack, { release: currentRelease, queue })
  }, [startPlayback])

  const previous = useCallback(() => {
    const { queue, currentTrack, currentRelease, repeatMode } = stateRef.current

    if (queue.length === 0) return

    const currentIndex = queue.findIndex(t => t.id === currentTrack?.id)
    let prevIndex = currentIndex - 1

    if (prevIndex < 0) {
      if (repeatMode === 'all') {
        prevIndex = queue.length - 1
      } else {
        if (audioRef.current && audioRef.current.src) {
          audioRef.current.currentTime = 0
        }
        setState(prev => ({ ...prev, currentTime: 0 }))
        return
      }
    }

    const prevTrack = queue[prevIndex]
    if (!prevTrack) return

    void startPlayback(prevTrack, { release: currentRelease, queue })
  }, [startPlayback])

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

  const setQueue = useCallback((tracks: Track[], startIndex = 0, release?: Release) => {
    if (tracks.length === 0) {
      setState(prev => ({ ...prev, queue: [] }))
      return
    }

    const safeIndex = Math.max(0, Math.min(startIndex, tracks.length - 1))
    const track = tracks[safeIndex]

    void startPlayback(track, {
      release,
      queue: tracks,
    })
  }, [startPlayback])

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
