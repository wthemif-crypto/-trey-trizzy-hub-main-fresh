'use client'

import { useEffect, useState } from 'react'
import { Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type ShareButtonProps = {
  label?: string
  className?: string
  text?: string
  title?: string
  url?: string
}

export function ShareButton({
  label = 'Share',
  className,
  text = 'Check out Trey Trizzy',
  title = 'Trey Trizzy',
  url,
}: ShareButtonProps) {
  const [href, setHref] = useState<string>('')
  const [status, setStatus] = useState<string>('')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setHref(url ?? window.location.href)
    }
  }, [url])

  const handleShare = async () => {
    if (!href) return

    try {
      if (navigator.share) {
        await navigator.share({
          title,
          text,
          url: href,
        })
        setStatus('shared')
        return
      }

      await navigator.clipboard.writeText(href)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <Button
      onClick={handleShare}
      variant="outline"
      size="sm"
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full border-accent/35 bg-accent/5 px-4 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-accent/10 hover:shadow-md-dark',
        className,
      )}
    >
      <Share2 className="h-4 w-4" />
      <span>{label}</span>
    </Button>
  )
}
