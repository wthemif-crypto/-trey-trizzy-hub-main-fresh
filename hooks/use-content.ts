'use client'

import useSWR from 'swr'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState, useRef } from 'react'

export interface Content {
  id: string
  title: string
  description: string | null
  type: 'video' | 'photo' | 'music'
  url: string
  thumbnail_url: string | null
  is_premium: boolean
  is_published: boolean
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
}

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}

// Hook for fetching content with SWR (caching + revalidation)
export function useContent(type?: 'video' | 'photo' | 'music') {
  const url = type ? `/api/public/content?type=${type}` : '/api/public/content'
  
  const { data, error, isLoading, mutate } = useSWR<{ content: Content[] }>(
    url,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 5000,
    }
  )

  return {
    content: data?.content || [],
    isLoading,
    error,
    mutate,
  }
}

// Hook for real-time content updates using Supabase Realtime
export function useRealtimeContent(type?: 'video' | 'photo' | 'music') {
  const { content, isLoading, error, mutate } = useContent(type)
  const [realtimeContent, setRealtimeContent] = useState<Content[]>([])
  const prevContentRef = useRef<string>('')
  
  // Only update when content actually changes (compare by JSON string)
  useEffect(() => {
    const contentStr = JSON.stringify(content)
    if (contentStr !== prevContentRef.current) {
      prevContentRef.current = contentStr
      setRealtimeContent(content)
    }
  }, [content])

  useEffect(() => {
    const supabase = createClient()
    
    // Subscribe to content changes
    const channel = supabase
      .channel('content-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'content',
          filter: type ? `type=eq.${type}` : undefined,
        },
        (payload) => {
          // Handle different events
          if (payload.eventType === 'INSERT') {
            const newContent = payload.new as Content
            if (newContent.is_published) {
              setRealtimeContent(prev => [newContent, ...prev])
            }
          } else if (payload.eventType === 'UPDATE') {
            const updatedContent = payload.new as Content
            setRealtimeContent(prev => 
              prev.map(item => 
                item.id === updatedContent.id ? updatedContent : item
              ).filter(item => item.is_published)
            )
          } else if (payload.eventType === 'DELETE') {
            const deletedId = (payload.old as Content).id
            setRealtimeContent(prev => prev.filter(item => item.id !== deletedId))
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [type])

  return {
    content: realtimeContent,
    isLoading,
    error,
    refresh: mutate,
  }
}

// Hook for videos specifically
export function useVideos() {
  return useRealtimeContent('video')
}

// Hook for photos specifically
export function usePhotos() {
  return useRealtimeContent('photo')
}

// Hook for music specifically
export function useMusic() {
  return useRealtimeContent('music')
}
