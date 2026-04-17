'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ShoppingBag, ArrowRight, Check, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

// Lifestyle/fashion photos for merch preview
const merchPreviewImages = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9316-yKeMOHzZYixYHOGEVuEWQRcwT2QkO1.jpeg',
    alt: 'Trey Trizzy fashion - desert style',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_9244.png-exErsXyvGUMv9bn2JKPPTnDjAiZmfE.jpeg',
    alt: 'Trey Trizzy fashion - spring collection',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_19-02-2026-01-38-34-uMslUibsgbVR8BbwBOgA4Hfr7kYGJm.jpeg',
    alt: 'Trey Trizzy fashion - performance style',
  },
]

export function MerchComingSoon() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')
    
    // TODO: Connect to notification service
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setStatus('success')
    setEmail('')
    
    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-20">
      <div className="mx-auto max-w-2xl text-center">
        {/* Icon */}
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-secondary">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </div>

        {/* Heading */}
        <h1 className="font-serif text-4xl font-bold italic sm:text-5xl md:text-6xl">
          Merch Capsule Loading
        </h1>
        
        <p className="mx-auto mt-6 max-w-md text-lg text-muted-foreground">
          Premium apparel and accessories are being lined up with the same care as the music. Be first in line when the drop opens.
        </p>

        {/* Notification signup */}
        <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-md">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'loading' || status === 'success'}
              className="h-12 flex-1 rounded-full border-border/50 bg-secondary pl-5"
              required
            />
            <Button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              className="h-12 rounded-full bg-foreground px-8 text-background hover:bg-foreground/90"
            >
              {status === 'loading' ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : status === 'success' ? (
                <>
                  <Check className="mr-2 h-5 w-5" />
                  Subscribed
                </>
              ) : (
                <>
                  Notify Me
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Lifestyle preview images */}
        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {merchPreviewImages.map((image, i) => (
            <div 
              key={i}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-secondary/30"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                <span className="rounded-full bg-background/80 px-4 py-2 text-sm font-medium backdrop-blur-sm">
                  Next Drop
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          Exclusive designs. Limited runs. Quality first.
        </p>
      </div>
    </div>
  )
}
