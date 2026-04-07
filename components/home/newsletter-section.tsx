'use client'

import { useState } from 'react'
import { siteSettings } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail, ArrowRight, Check, Loader2 } from 'lucide-react'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')
    
    // TODO: Connect to newsletter service (Mailchimp, ConvertKit, etc.)
    // Simulating API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setStatus('success')
    setEmail('')
    
    // Reset after 3 seconds
    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary/80 to-secondary/40 px-6 py-16 md:px-16 md:py-20">
          {/* Background decoration */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-accent/5 blur-3xl" />
          
          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent/20">
              <Mail className="h-6 w-6 text-accent" />
            </div>
            
            <h2 className="font-serif text-3xl font-bold italic sm:text-4xl md:text-5xl">
              {siteSettings.newsletterHeadline}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted-foreground">
              {siteSettings.newsletterDescription}
            </p>

            <form onSubmit={handleSubmit} className="mt-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
                <div className="relative flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'loading' || status === 'success'}
                    className="h-14 rounded-full border-border/50 bg-background/50 pl-5 pr-5 text-base backdrop-blur-sm placeholder:text-muted-foreground/60"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  className="h-14 min-w-[140px] rounded-full bg-foreground px-8 text-base font-semibold text-background hover:bg-foreground/90"
                >
                  {status === 'loading' ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : status === 'success' ? (
                    <>
                      <Check className="mr-2 h-5 w-5" />
                      Joined
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </div>
              
              <p className="mt-4 text-xs text-muted-foreground/60">
                No spam. Unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
