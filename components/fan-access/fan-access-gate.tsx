'use client'

import { useState } from 'react'
import Image from 'next/image'
import { 
  Lock, 
  Star, 
  Music, 
  Video, 
  Gift, 
  Ticket,
  ArrowRight,
  Eye,
  EyeOff 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

const perks = [
  {
    icon: Music,
    title: 'Early Access',
    description: 'Hear new music before anyone else',
  },
  {
    icon: Video,
    title: 'Exclusive Content',
    description: 'Behind the scenes and unreleased visuals',
  },
  {
    icon: Gift,
    title: 'Limited Drops',
    description: 'First access to merch and special releases',
  },
  {
    icon: Ticket,
    title: 'Priority Tickets',
    description: 'First in line for shows and events',
  },
]

type AuthMode = 'signin' | 'signup'

export function FanAccessGate() {
  const [mode, setMode] = useState<AuthMode>('signin')
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // TODO: Connect to authentication system
    // - Supabase Auth
    // - NextAuth
    // - Custom auth with database
    console.log('Auth submit:', mode, formData)
  }

  return (
    <div className="relative min-h-[80vh] pt-20 md:pt-24">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Facetune_02-04-2026-10-47-19-2LVM57VIqnUKlJrzXt9okVc0cpbSTI.jpeg"
          alt="Trey Trizzy exclusive members area"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Info side */}
          <div className="flex flex-col justify-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 backdrop-blur-sm lg:mx-0">
              <Lock className="h-7 w-7 text-accent" />
            </div>
            
            <h1 className="text-center font-serif text-4xl font-bold italic sm:text-5xl lg:text-left">
              Fan Access
            </h1>
            
            <p className="mt-4 text-center text-lg text-muted-foreground lg:text-left">
              Join the inner circle. Get exclusive content, early releases, and direct access to the world of Trey Trizzy.
            </p>

            {/* Perks */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {perks.map((perk) => (
                <div
                  key={perk.title}
                  className="flex items-start gap-4 rounded-xl bg-secondary/30 p-4"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
                    <perk.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium">{perk.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {perk.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Day Ones badge */}
            <div className="mt-10 flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/5 p-4">
              <Star className="h-6 w-6 text-accent" />
              <div>
                <p className="font-medium">Day Ones get special perks</p>
                <p className="text-sm text-muted-foreground">
                  Early supporters receive exclusive lifetime benefits
                </p>
              </div>
            </div>
          </div>

          {/* Auth form */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md">
              {/* Mode toggle */}
              <div className="mb-8 flex rounded-full bg-secondary p-1">
                <button
                  onClick={() => setMode('signin')}
                  className={cn(
                    'flex-1 rounded-full py-2.5 text-sm font-medium transition-all',
                    mode === 'signin'
                      ? 'bg-foreground text-background'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setMode('signup')}
                  className={cn(
                    'flex-1 rounded-full py-2.5 text-sm font-medium transition-all',
                    mode === 'signup'
                      ? 'bg-foreground text-background'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {mode === 'signup' && (
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="h-12 rounded-lg border-border/50 bg-secondary"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="h-12 rounded-lg border-border/50 bg-secondary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                      className="h-12 rounded-lg border-border/50 bg-secondary pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="h-12 w-full rounded-full bg-foreground text-background hover:bg-foreground/90"
                >
                  {mode === 'signin' ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>

              {mode === 'signin' && (
                <p className="mt-4 text-center text-sm text-muted-foreground">
                  <button className="text-foreground underline-offset-4 hover:underline">
                    Forgot password?
                  </button>
                </p>
              )}

              <p className="mt-6 text-center text-xs text-muted-foreground">
                By continuing, you agree to our Terms and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
