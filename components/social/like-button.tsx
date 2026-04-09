'use client'

import { useState, useEffect } from 'react'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'

interface LikeButtonProps {
  contentId?: string
  trackId?: string
  variant?: 'default' | 'compact' | 'icon'
  className?: string
  showCount?: boolean
}

export function LikeButton({ 
  contentId, 
  trackId, 
  variant = 'default',
  className,
  showCount = true 
}: LikeButtonProps) {
  const router = useRouter()
  const [isLiked, setIsLiked] = useState(false)
  const [count, setCount] = useState(0)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const fetchLikeStatus = async () => {
      try {
        const params = new URLSearchParams()
        if (contentId) params.set('content_id', contentId)
        if (trackId) params.set('track_id', trackId)
        
        const res = await fetch(`/api/likes?${params}`)
        if (res.ok) {
          const data = await res.json()
          setIsLiked(data.isLiked)
          setCount(data.count)
          setIsAuthenticated(data.isAuthenticated)
        }
      } catch (error) {
        console.error('Failed to fetch like status:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLikeStatus()
  }, [contentId, trackId])

  const handleClick = async () => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }

    // Optimistic update
    setIsLiked(!isLiked)
    setCount(prev => isLiked ? prev - 1 : prev + 1)
    setIsAnimating(true)

    try {
      const res = await fetch('/api/likes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content_id: contentId,
          track_id: trackId,
        }),
      })

      if (!res.ok) {
        // Revert on error
        setIsLiked(isLiked)
        setCount(prev => isLiked ? prev + 1 : prev - 1)
      }
    } catch (error) {
      // Revert on error
      setIsLiked(isLiked)
      setCount(prev => isLiked ? prev + 1 : prev - 1)
    }

    setTimeout(() => setIsAnimating(false), 300)
  }

  if (variant === 'icon') {
    return (
      <button
        onClick={handleClick}
        disabled={isLoading}
        className={cn(
          'group flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-red-500',
          isLiked && 'text-red-500',
          className
        )}
      >
        <Heart 
          className={cn(
            'h-5 w-5 transition-transform',
            isLiked && 'fill-current',
            isAnimating && 'scale-125'
          )} 
        />
        {showCount && count > 0 && (
          <span className="text-sm font-medium">{count}</span>
        )}
      </button>
    )
  }

  if (variant === 'compact') {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={handleClick}
        disabled={isLoading}
        className={cn(
          'gap-1.5 rounded-full',
          isLiked && 'text-red-500 hover:text-red-600',
          className
        )}
      >
        <Heart 
          className={cn(
            'h-4 w-4 transition-transform',
            isLiked && 'fill-current',
            isAnimating && 'scale-125'
          )} 
        />
        {showCount && <span>{count}</span>}
      </Button>
    )
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleClick}
      disabled={isLoading}
      className={cn(
        'rounded-full',
        isLiked && 'border-red-500/50 text-red-500 hover:bg-red-500/10 hover:text-red-500',
        className
      )}
    >
      <Heart 
        className={cn(
          'mr-2 h-4 w-4 transition-transform',
          isLiked && 'fill-current',
          isAnimating && 'scale-125'
        )} 
      />
      {isLiked ? 'Liked' : 'Like'}
      {showCount && count > 0 && (
        <span className="ml-1.5 text-muted-foreground">({count})</span>
      )}
    </Button>
  )
}
