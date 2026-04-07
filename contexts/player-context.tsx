'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Track, Release, PlayerState } from '@/types'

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

  const play = useCallback((track: Track, release?: Release) => {
    setState(prev => ({
      ...prev,
      currentTrack: track,
      currentRelease: release || prev.currentRelease,
      isPlaying: true,
      currentTime: 0,
      duration: track.duration,
    }))
    // TODO: Connect to actual audio playback
    // Audio element will be controlled in the player component
  }, [])

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: false }))
  }, [])

  const resume = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: true }))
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
    setState(prev => ({ ...prev, volume: Math.max(0, Math.min(1, volume)), isMuted: false }))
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
