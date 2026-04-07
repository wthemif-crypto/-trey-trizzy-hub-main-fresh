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
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary/70 to-secondary/30 px-8 py-20 md:px-20 md:py-28 shadow-xl-dark ring-1 ring-border/20">
          {/* Background decoration - subtle glow */}
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-accent/8 blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
          <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-accent/6 blur-3xl animate-pulse-glow" />
          
          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent/25 to-accent/10 ring-1 ring-accent/30">
              <Mail className="h-7 w-7 text-accent/90 glow-text" />
            </div>
            
            <h2 className="font-serif text-4xl font-bold italic leading-tight text-balance sm:text-5xl md:text-6xl">
              {siteSettings.newsletterHeadline}
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground/80">
              {siteSettings.newsletterDescription}
            </p>

            <form onSubmit={handleSubmit} className="mt-10" suppressHydrationWarning>
              <div className="flex flex-col gap-3 sm:gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'loading' || status === 'success'}
                    className="h-14 rounded-full border border-border/30 bg-background/70 backdrop-blur-sm pl-6 pr-6 text-base font-medium placeholder:text-muted-foreground/50 transition-all duration-300 hover:border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                    required
                    suppressHydrationWarning
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  className="group h-14 min-w-[160px] rounded-full bg-foreground px-8 text-base font-semibold text-background transition-all duration-300 hover:shadow-lg-dark hover:scale-105 active:scale-95"
                >
                  {status === 'loading' ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : status === 'success' ? (
                    <>
                      <Check className="mr-2 h-5 w-5 transition-transform" />
                      Joined!
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="ml-2 h-5 w-5 transition-all group-hover:translate-x-1 group-hover:scale-110" />
                    </>
                  )}
                </Button>
              </div>
              
              <p className="mt-5 text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">
                No spam. Unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
