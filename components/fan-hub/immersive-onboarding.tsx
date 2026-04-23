'use client'

import { useMemo, useState, useEffect } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Disc3,
  Headphones,
  Loader2,
  ShieldCheck,
  Sparkles,
  Star,
  Upload,
  UserRound,
  Video,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'

type ImmersiveOnboardingProps = {
  initialEmail: string
  initialDisplayName: string
  initialUsername: string
  initialAvatarUrl: string | null
  initialVibe: string
  initialPriority: string
  initialConnection: string
  initialInterests: string[]
  currentFocus: string
}

type StepId = 'entry' | 'name' | 'vibe' | 'connection' | 'interests' | 'reveal'

const stepOrder: StepId[] = ['entry', 'name', 'vibe', 'connection', 'interests', 'reveal']

// Vibe color mappings for dynamic backgrounds
const vibeColorMap: Record<string, { glow: string; accent: string; bg: string }> = {
  'late-night-cinematic': { 
    glow: 'from-violet-500/30 via-purple-500/20',
    accent: 'text-violet-400',
    bg: 'from-violet-950/20 to-purple-950/20'
  },
  'first-listen-energy': {
    glow: 'from-cyan-500/30 via-blue-500/20',
    accent: 'text-cyan-400',
    bg: 'from-cyan-950/20 to-blue-950/20'
  },
  'artist-world-access': {
    glow: 'from-amber-500/30 via-orange-500/20',
    accent: 'text-amber-400',
    bg: 'from-amber-950/20 to-orange-950/20'
  },
}

const vibeOptions = [
  {
    value: 'late-night-cinematic',
    label: 'Late-night cinematic',
    description: 'Moody, immersive, emotional center of the records.',
    icon: Sparkles,
  },
  {
    value: 'first-listen-energy',
    label: 'First-listen energy',
    description: 'Hear the move before the rest of the world does.',
    icon: Headphones,
  },
  {
    value: 'artist-world-access',
    label: 'Artist-world access',
    description: 'Get closer to Trey, not just the content.',
    icon: Star,
  },
]

const connectionOptions = [
  { value: 'Music first', label: 'Music first', description: 'Records lead the way' },
  { value: 'Visual world', label: 'Visual world', description: 'Behind-the-scenes and visuals' },
  { value: 'Members-only access', label: 'Members-only', description: 'Exclusive drops and private moments' },
  { value: 'Artist connection', label: 'Artist connection', description: 'Personal access and direct contact' },
]

const priorityOptions = [
  { value: 'Hear new music first', label: 'Hear new music first', subtitle: 'Records first, context later' },
  { value: 'Get the private drops', label: 'Get the private drops', subtitle: 'Exclusive access and early access' },
  { value: 'Stay close to the rollout story', label: 'Stay close to the story', subtitle: 'The how and why behind it' },
  { value: 'Watch visuals and artist moments', label: 'Watch visuals', subtitle: 'Visual world and artist moments' },
]

const interestOptions = [
  'Early releases',
  'Vault exclusives',
  'Behind-the-scenes notes',
  'Visual rollouts',
  'Member downloads',
  'Direct updates',
]

function normalizeUsername(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 30)
}

function isStepReady(step: StepId, state: {
  displayName: string
  username: string
  vibe: string
  priority: string
  connection: string
  interests: string[]
}) {
  if (step === 'entry') return true
  if (step === 'name') return state.displayName.trim().length > 0 && state.username.trim().length > 0
  if (step === 'vibe') return Boolean(state.vibe)
  if (step === 'connection') return Boolean(state.priority && state.connection)
  if (step === 'interests') return state.interests.length > 0
  return true
}

export function ImmersiveOnboarding({
  initialEmail,
  initialDisplayName,
  initialUsername,
  initialAvatarUrl,
  initialVibe,
  initialPriority,
  initialConnection,
  initialInterests,
  currentFocus,
}: ImmersiveOnboardingProps) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<StepId>('entry')
  const [displayName, setDisplayName] = useState(initialDisplayName)
  const [username, setUsername] = useState(initialUsername)
  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl || '')
  const [vibe, setVibe] = useState(initialVibe)
  const [priority, setPriority] = useState(initialPriority)
  const [connection, setConnection] = useState(initialConnection)
  const [interests, setInterests] = useState<string[]>(initialInterests)
  const [uploading, setUploading] = useState(false)
  const [savingIdentity, setSavingIdentity] = useState(false)
  const [completing, setCompleting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [transitionDir, setTransitionDir] = useState<'forward' | 'back'>('forward')
  const [canShowRevealCta, setCanShowRevealCta] = useState(false)
  const [isExitingToHub, setIsExitingToHub] = useState(false)

  const currentIndex = stepOrder.indexOf(currentStep)
  const progressPercent = Math.round(((currentIndex + 1) / stepOrder.length) * 100)
  const firstName = displayName.trim().split(/\s+/)[0] || 'You'
  const normalizedUsername = normalizeUsername(username)
  const selectedVibeLabel = vibeOptions.find((option) => option.value === vibe)?.label || 'Your vibe'
  const selectedPriorityLabel = priorityOptions.find((option) => option.value === priority)?.label || 'Your priority'
  
  // Get dynamic colors based on vibe selection
  const vibeColors = vibe ? (vibeColorMap[vibe] || vibeColorMap['late-night-cinematic']) : vibeColorMap['late-night-cinematic']

  const personalizedSummary = useMemo(() => {
    if (priority === 'Hear new music first') {
      return 'Your space stays centered on the records and the moment they move.'
    }
    if (priority === 'Get the private drops') {
      return 'Your lane leans into exclusives, downloads, and members-first access.'
    }
    if (priority === 'Stay close to the rollout story') {
      return 'Your experience feels editorial, contextual, and tuned to the era as it unfolds.'
    }
    if (priority === 'Watch visuals and artist moments') {
      return 'Visual world and artist moments stay closer to the front.'
    }
    return 'Your Fan Hub is getting tuned to how you want to move through Trey Trizzy\'s world.'
  }, [priority])

  useEffect(() => {
    if (currentStep !== 'reveal') {
      setCanShowRevealCta(false)
      return
    }

    const ctaTimer = window.setTimeout(() => {
      setCanShowRevealCta(true)
    }, 1900)

    return () => {
      window.clearTimeout(ctaTimer)
    }
  }, [currentStep])

  const goToStep = (step: StepId) => {
    if (stepOrder.indexOf(step) <= currentIndex) {
      setTransitionDir('back')
      setCurrentStep(step)
      setError(null)
    }
  }

  const nextStep = () => {
    if (!isStepReady(currentStep, { displayName, username: normalizedUsername, vibe, priority, connection, interests })) {
      setError('Complete this to keep moving forward.')
      return
    }

    setError(null)
    setTransitionDir('forward')
    const next = stepOrder[currentIndex + 1]
    if (next) {
      setCurrentStep(next)
    }
  }

  const previousStep = () => {
    setError(null)
    setTransitionDir('back')
    const prev = stepOrder[currentIndex - 1]
    if (prev) {
      setCurrentStep(prev)
    }
  }

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('folder', 'profile')
      formData.append('saveToMedia', 'true')

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || 'Failed to upload profile image')
      }

      const payload = await response.json()
      setAvatarUrl(payload.url)
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Failed to upload')
    } finally {
      setUploading(false)
    }
  }

  const handleNameSave = async () => {
    setSavingIdentity(true)
    setError(null)

    try {
      const response = await fetch('/api/user/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          display_name: displayName,
          username: normalizedUsername,
          avatar_url: avatarUrl || null,
        }),
      })

      const payload = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to save profile')
      }

      setDisplayName(payload?.user?.display_name ?? displayName)
      setUsername(payload?.user?.username ?? normalizedUsername)
      setTransitionDir('forward')
      setTimeout(() => nextStep(), 600)
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Failed to save')
    } finally {
      setSavingIdentity(false)
    }
  }

  const handleInterestToggle = (interest: string) => {
    setInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest].slice(0, 4),
    )
  }

  const handleComplete = async () => {
    setCompleting(true)
    setError(null)

    try {
      const response = await fetch('/api/user/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          vibe,
          priority,
          connection,
          interests,
        }),
      })

      const payload = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to arrive')
      }

      setIsExitingToHub(true)

      window.setTimeout(() => {
        router.push('/fan-hub?entry=onboarding')
        router.refresh()
      }, 950)
    } catch (completionError) {
      setError(completionError instanceof Error ? completionError.message : 'Failed to arrive')
      setCompleting(false)
    }
  }

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 overflow-hidden bg-slate-950 transition-all duration-900',
        isExitingToHub ? 'scale-[1.02] opacity-0 blur-md' : 'scale-100 opacity-100 blur-0',
      )}
    >
      {/* Dynamic animated background based on vibe */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Base dark layer */}
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Dynamic glow based on vibe selection */}
        <div className={cn(
          'absolute inset-0 opacity-0 transition-opacity duration-1000',
          vibe && 'opacity-100'
        )}>
          <div className={cn(
            'absolute inset-0 bg-gradient-to-br',
            vibeColors.bg
          )} />
        </div>

        {/* Animated orbs - primary */}
        <div className={cn(
          'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
          'h-96 w-96 rounded-full blur-[150px] opacity-40',
          'transition-all duration-1000 animate-pulse',
          vibe ? `bg-gradient-to-r ${vibeColors.glow}` : 'bg-gradient-to-r from-accent/20 to-accent/10'
        )} />

        {/* Animated orbs - secondary */}
        <div className={cn(
          'absolute right-0 top-0 h-80 w-80 rounded-full blur-[140px] opacity-30',
          'transition-all duration-1000 animate-pulse',
          vibe && `bg-gradient-to-l ${vibeColors.glow.split(' ')[0].replace('from', 'to')} ${vibeColors.glow.split(' ')[1]}`
        )} />
      </div>

      {isExitingToHub ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xl">
          <div className="space-y-4 text-center animate-in fade-in zoom-in-95 duration-700">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent/80">
              Scene change
            </p>
            <h2 className="font-serif text-4xl font-bold italic text-foreground md:text-5xl">
              Your lane is opening.
            </h2>
            <p className="text-sm leading-6 text-muted-foreground/75">
              Trey&apos;s world is shifting around your choices now.
            </p>
          </div>
        </div>
      ) : null}

      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-slate-900/50 z-40">
        <div
          className="h-full bg-gradient-to-r from-accent via-accent to-accent/60 transition-all duration-700"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main content */}
      <div className="onboarding-scroll-shell relative h-full w-full overflow-auto">
        {/* Entry screen */}
        {currentStep === 'entry' && (
          <div className="onboarding-step-shell relative flex w-full flex-col items-center justify-center overflow-hidden px-6">
            <div className={cn(
              'max-w-3xl text-center space-y-8 transition-all duration-700',
              transitionDir === 'forward' ? 'animate-in fade-in slide-in-from-bottom-8 duration-700' : 'animate-in fade-in duration-500'
            )}>
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-accent/90 backdrop-blur-sm">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Step inside
                </div>

                <h1 className="font-serif text-6xl md:text-7xl font-bold italic leading-tight text-balance">
                  You're about to become part of this.
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground/80 leading-relaxed max-w-2xl mx-auto">
                  The public artist site ends here. What comes next is shaped around you—your taste, your connection, your place inside Trey Trizzy's world.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3 max-w-4xl mx-auto mt-12">
                {[
                  {
                    icon: Disc3,
                    title: 'Your own lane',
                    description: 'Access shaped around what you care about most.',
                  },
                  {
                    icon: Sparkles,
                    title: 'Real identity',
                    description: 'You won\'t be anonymous here. Your presence matters.',
                  },
                  {
                    icon: Video,
                    title: 'Guided entry',
                    description: 'Six moments to shape how this feels from day one.',
                  },
                ].map((item) => (
                  <div key={item.title} className="group rounded-[1.5rem] border border-accent/15 bg-accent/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent/30 hover:bg-accent/10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 group-hover:bg-accent/25 transition-colors duration-300">
                      <item.icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground/80">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12 pt-8 border-t border-white/10">
                <Button
                  onClick={nextStep}
                  size="lg"
                  className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background hover:bg-foreground/90 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Step in
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Name screen - Identity creation */}
        {currentStep === 'name' && (
          <div className="onboarding-step-shell relative flex w-full flex-col items-center justify-center px-6 py-12">
            <div className={cn(
              'max-w-2xl w-full space-y-8 transition-all duration-700',
              transitionDir === 'forward' ? 'animate-in fade-in slide-in-from-right-8 duration-700' : 'animate-in fade-in slide-in-from-left-8 duration-500'
            )}>
              <div className="text-center space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/70">Step {currentIndex + 1} of {stepOrder.length}</p>
                <h2 className="font-serif text-5xl md:text-6xl font-bold italic leading-tight">
                  Claim who you are here.
                </h2>
                <p className="text-lg text-muted-foreground/70 leading-relaxed">
                  Your identity in this space. How the artist world will know you.
                </p>
              </div>

              {/* Large avatar section */}
              <div className="flex flex-col items-center justify-center pt-4">
                <div className={cn(
                  'relative mb-6 overflow-hidden transition-all duration-500 group',
                  'rounded-full border-2 border-accent/40 bg-background/80',
                  'h-32 w-32 flex items-center justify-center',
                  avatarUrl && 'ring-2 ring-accent/30'
                )}>
                  {avatarUrl ? (
                    <Image src={avatarUrl} alt={displayName || 'Profile'} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="128px" />
                  ) : (
                    <UserRound className="h-16 w-16 text-muted-foreground/30" />
                  )}
                </div>

                <Label
                  htmlFor="immersive-avatar-upload"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent hover:bg-accent/25 hover:border-accent/60 transition-all duration-300 group active:scale-95"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      Add a face
                    </>
                  )}
                </Label>
                <input
                  id="immersive-avatar-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                  disabled={uploading}
                />
              </div>

              {/* Form fields */}
              <div className="space-y-6 pt-6">
                <div className="space-y-3">
                  <Label htmlFor="immersive-display-name" className="text-sm font-semibold">Display name</Label>
                  <Input
                    id="immersive-display-name"
                    value={displayName}
                    onChange={(event) => setDisplayName(event.target.value)}
                    placeholder="How you want to be known"
                    maxLength={60}
                    className="h-12 rounded-full border-accent/20 bg-background/80 text-base transition-all duration-300 focus:ring-2 focus:ring-accent/40"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="immersive-username" className="text-sm font-semibold">Handle (@)</Label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-muted-foreground/50 font-semibold">@</span>
                    <Input
                      id="immersive-username"
                      value={username}
                      onChange={(event) => setUsername(normalizeUsername(event.target.value))}
                      placeholder="your-handle"
                      maxLength={30}
                      className="h-12 rounded-full border-accent/20 bg-background/80 text-base pl-8 transition-all duration-300 focus:ring-2 focus:ring-accent/40"
                    />
                  </div>
                </div>
              </div>

              {error && (
                <div className="rounded-2xl border border-rose-500/30 bg-rose-500/15 px-4 py-3 text-sm text-rose-200 animate-in fade-in duration-300">
                  {error}
                </div>
              )}

              {/* Navigation */}
              <div className="flex gap-4 pt-8 border-t border-white/10">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={previousStep}
                  className="h-12 rounded-full border-white/10 bg-white/[0.03] hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  type="button"
                  size="lg"
                  onClick={handleNameSave}
                  disabled={savingIdentity || uploading}
                  className="flex-1 h-12 rounded-full bg-foreground text-base font-semibold text-background hover:bg-foreground/90 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50"
                >
                  {savingIdentity ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                  {savingIdentity ? 'Saving...' : 'Lock it in'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Vibe screen */}
        {currentStep === 'vibe' && (
          <div className="onboarding-step-shell relative flex w-full flex-col items-center justify-center px-6 py-12">
            <div className={cn(
              'max-w-3xl w-full space-y-8 transition-all duration-700',
              transitionDir === 'forward' ? 'animate-in fade-in slide-in-from-right-8 duration-700' : 'animate-in fade-in slide-in-from-left-8 duration-500'
            )}>
              <div className="text-center space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/70">Step {currentIndex + 1} of {stepOrder.length}</p>
                <h2 className="font-serif text-5xl md:text-6xl font-bold italic leading-tight">
                  What's your frequency?
                </h2>
                <p className="text-lg text-muted-foreground/70 leading-relaxed">
                  Choose the energy that resonates most.
                </p>
              </div>

              <div className="space-y-4 pt-6">
                {vibeOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setVibe(option.value)
                      setError(null)
                    }}
                    className={cn(
                      'group rounded-[1.5rem] border-2 p-6 text-left transition-all duration-300',
                      'hover:scale-102 active:scale-98',
                      vibe === option.value
                        ? 'border-accent/50 bg-accent/15 shadow-lg shadow-accent/20'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]',
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        'flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-all duration-300',
                        vibe === option.value ? 'bg-accent/40 scale-110' : 'bg-white/10 group-hover:bg-white/15',
                      )}>
                        <option.icon className={cn(
                          'h-5 w-5 transition-colors duration-300',
                          vibe === option.value ? 'text-accent' : 'text-muted-foreground/70',
                        )} />
                      </div>
                      <div className="flex-1">
                        <p className="text-lg font-semibold text-foreground">{option.label}</p>
                        <p className={cn(
                          'mt-1 text-sm leading-6 transition-colors duration-300',
                          vibe === option.value ? 'text-foreground/80' : 'text-muted-foreground/60',
                        )}>{option.description}</p>
                      </div>
                      {vibe === option.value && (
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5 animate-in zoom-in duration-300" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {error && (
                <div className="rounded-2xl border border-rose-500/30 bg-rose-500/15 px-4 py-3 text-sm text-rose-200 animate-in fade-in duration-300">
                  {error}
                </div>
              )}

              <div className="flex gap-4 pt-8 border-t border-white/10">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={previousStep}
                  className="h-12 rounded-full border-white/10 bg-white/[0.03] hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  type="button"
                  size="lg"
                  onClick={nextStep}
                  className="flex-1 h-12 rounded-full bg-foreground text-base font-semibold text-background hover:bg-foreground/90 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Keep going
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Connection screen */}
        {currentStep === 'connection' && (
          <div className="onboarding-step-shell relative flex w-full flex-col items-center justify-center px-6 py-12">
            <div className={cn(
              'max-w-3xl w-full space-y-8 transition-all duration-700',
              transitionDir === 'forward' ? 'animate-in fade-in slide-in-from-right-8 duration-700' : 'animate-in fade-in slide-in-from-left-8 duration-500'
            )}>
              <div className="text-center space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/70">Step {currentIndex + 1} of {stepOrder.length}</p>
                <h2 className="font-serif text-5xl md:text-6xl font-bold italic leading-tight">
                  What pulls you forward?
                </h2>
                <p className="text-lg text-muted-foreground/70 leading-relaxed">
                  Your priority and how you want to connect.
                </p>
              </div>

              <div className="space-y-6 pt-4">
                {/* Priority */}
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent/80">Your priority</p>
                  <div className="grid gap-3">
                    {priorityOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setPriority(option.value)
                          setError(null)
                        }}
                        className={cn(
                          'group rounded-[1.2rem] border-2 px-5 py-4 text-left transition-all duration-300',
                          'hover:scale-102 active:scale-98',
                          priority === option.value
                            ? 'border-accent/50 bg-accent/15 shadow-lg shadow-accent/15'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]',
                        )}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className={cn(
                              'font-semibold transition-colors duration-300',
                              priority === option.value ? 'text-foreground' : 'text-muted-foreground/80',
                            )}>{option.label}</p>
                            <p className={cn(
                              'mt-0.5 text-xs transition-colors duration-300',
                              priority === option.value ? 'text-foreground/70' : 'text-muted-foreground/50',
                            )}>{option.subtitle}</p>
                          </div>
                          {priority === option.value && (
                            <Check className="h-5 w-5 text-accent flex-shrink-0 animate-in zoom-in duration-300" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Connection */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent/80">Connection style</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {connectionOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setConnection(option.value)
                          setError(null)
                        }}
                        className={cn(
                          'group rounded-[1.2rem] border-2 px-4 py-3 text-left transition-all duration-300',
                          'hover:scale-102 active:scale-98',
                          connection === option.value
                            ? 'border-accent/50 bg-accent/15 shadow-lg shadow-accent/15'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]',
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className={cn(
                              'font-semibold text-sm transition-colors duration-300',
                              connection === option.value ? 'text-foreground' : 'text-muted-foreground/80',
                            )}>{option.label}</p>
                            <p className={cn(
                              'mt-0.5 text-xs transition-colors duration-300',
                              connection === option.value ? 'text-foreground/70' : 'text-muted-foreground/50',
                            )}>{option.description}</p>
                          </div>
                          {connection === option.value && (
                            <Check className="h-4 w-4 text-accent flex-shrink-0 animate-in zoom-in duration-300" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {error && (
                <div className="rounded-2xl border border-rose-500/30 bg-rose-500/15 px-4 py-3 text-sm text-rose-200 animate-in fade-in duration-300">
                  {error}
                </div>
              )}

              <div className="flex gap-4 pt-8 border-t border-white/10">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={previousStep}
                  className="h-12 rounded-full border-white/10 bg-white/[0.03] hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  type="button"
                  size="lg"
                  onClick={nextStep}
                  className="flex-1 h-12 rounded-full bg-foreground text-base font-semibold text-background hover:bg-foreground/90 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Keep going
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Interests screen */}
        {currentStep === 'interests' && (
          <div className="onboarding-step-shell relative flex w-full flex-col items-center justify-center px-6 py-12">
            <div className={cn(
              'max-w-3xl w-full space-y-8 transition-all duration-700',
              transitionDir === 'forward' ? 'animate-in fade-in slide-in-from-right-8 duration-700' : 'animate-in fade-in slide-in-from-left-8 duration-500'
            )}>
              <div className="text-center space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/70">Step {currentIndex + 1} of {stepOrder.length}</p>
                <h2 className="font-serif text-5xl md:text-6xl font-bold italic leading-tight">
                  What holds your attention?
                </h2>
                <p className="text-lg text-muted-foreground/70 leading-relaxed">
                  Pick up to 4 things that shape your lane.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 pt-4">
                {interestOptions.map((interest) => {
                  const checked = interests.includes(interest)
                  return (
                    <label
                      key={interest}
                      className={cn(
                        'flex items-center gap-4 rounded-[1.3rem] border-2 p-4 cursor-pointer transition-all duration-300',
                        'group hover:scale-102 active:scale-98',
                        checked
                          ? 'border-accent/50 bg-accent/15 shadow-lg shadow-accent/15'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]',
                      )}
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={() => handleInterestToggle(interest)}
                        className="h-5 w-5 transition-all duration-300 group-hover:scale-110"
                      />
                      <span className={cn(
                        'font-semibold transition-colors duration-300',
                        checked ? 'text-foreground' : 'text-muted-foreground/80',
                      )}>{interest}</span>
                    </label>
                  )
                })}
              </div>

              <div className="text-center text-xs text-muted-foreground/60 pt-2 font-medium">
                {interests.length} of 4 claimed
              </div>

              {error && (
                <div className="rounded-2xl border border-rose-500/30 bg-rose-500/15 px-4 py-3 text-sm text-rose-200 animate-in fade-in duration-300">
                  {error}
                </div>
              )}

              <div className="flex gap-4 pt-8 border-t border-white/10">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={previousStep}
                  className="h-12 rounded-full border-white/10 bg-white/[0.03] hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  type="button"
                  size="lg"
                  onClick={nextStep}
                  className="flex-1 h-12 rounded-full bg-foreground text-base font-semibold text-background hover:bg-foreground/90 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Finish this
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Reveal screen - DRAMATIC MOMENT */}
        {currentStep === 'reveal' && (
          <div className="onboarding-step-shell relative flex w-full flex-col items-center justify-center px-6 py-12">
            <div className={cn(
              'max-w-2xl w-full space-y-8 transition-all duration-700',
              transitionDir === 'forward' ? 'animate-in fade-in slide-in-from-bottom-12 duration-1000' : 'animate-in fade-in duration-500'
            )}>
              <div className="text-center space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/70 animate-in fade-in duration-500">Arrival</p>
                <h2 className="font-serif text-5xl md:text-7xl font-bold italic leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                  You're in.
                </h2>
                <p className="text-lg text-muted-foreground/70 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                  This is your space now. Everything that follows is shaped around the person you just told us you are.
                </p>
              </div>

              {/* Dramatic profile reveal */}
              <div className={cn(
                'relative mt-12 pt-8 border-t border-white/10',
                'animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300'
              )}>
                <div className="relative rounded-[2rem] border-2 border-accent/40 bg-gradient-to-br from-accent/20 via-background/60 to-background/40 p-8 md:p-12 overflow-hidden group shadow-[0_0_80px_rgba(255,255,255,0.06)] animate-[onboardingRevealBreath_4.6s_ease-in-out_infinite]">
                  {/* Animated glow behind card */}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/15 to-transparent group-hover:from-accent/25 transition-all duration-700" />
                  <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_58%)] opacity-80" />

                  <div className="space-y-8">
                    {/* Identity - Large presence */}
                    <div className="flex items-start gap-6 animate-in fade-in slide-in-from-left-8 duration-700 delay-400">
                      <div className={cn(
                        'relative h-24 w-24 overflow-hidden rounded-full border-2 border-accent/40 flex-shrink-0',
                        'ring-2 ring-accent/20 transition-all duration-700 group-hover:ring-accent/40',
                        'animate-in zoom-in duration-700 delay-500'
                      )}>
                        {avatarUrl ? (
                          <Image src={avatarUrl} alt={displayName || 'Profile'} fill className="object-cover" sizes="96px" />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-background/80">
                            <UserRound className="h-10 w-10 text-muted-foreground/20" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className="text-3xl font-bold text-foreground">{displayName}</p>
                        <p className="text-accent font-semibold mt-1 text-lg">@{normalizedUsername}</p>
                        <p className="text-sm text-muted-foreground/70 mt-2">Member since {new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-8">
                      <div className="grid gap-6 md:grid-cols-2">
                        {/* Vibe - highlighted */}
                        <div className="animate-in fade-in slide-in-from-left-8 duration-700 delay-600 rounded-[1.2rem] border border-accent/30 bg-accent/10 p-5">
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/80">Your frequency</p>
                          <p className="mt-3 text-xl font-semibold text-foreground">{selectedVibeLabel}</p>
                        </div>

                        {/* Priority - highlighted */}
                        <div className="animate-in fade-in slide-in-from-right-8 duration-700 delay-600 rounded-[1.2rem] border border-accent/20 bg-accent/5 p-5">
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">Your priority</p>
                          <p className="mt-3 text-xl font-semibold text-foreground">{selectedPriorityLabel}</p>
                        </div>
                      </div>
                    </div>

                    {/* What happens next */}
                    <div className={cn(
                      'border-t border-white/10 pt-8 space-y-4',
                      'animate-in fade-in slide-in-from-bottom-8 duration-700 delay-700'
                    )}>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/80 mb-4">What happens next</p>
                      <p className="text-base leading-7 text-foreground/88 font-medium">
                        {personalizedSummary}
                      </p>

                      <div className="grid gap-3 pt-4">
                        {[
                          `You exist inside this world now, ${firstName}.`,
                          'Your choices shape every corner of what you see from here.',
                          'This is not just access. This is your lane.',
                        ].map((item, idx) => (
                          <div
                            key={idx}
                            className={cn(
                              'flex items-start gap-3 rounded-[1rem] border border-white/10 bg-background/50 px-4 py-3',
                              'animate-in fade-in slide-in-from-left-4 duration-700',
                              `delay-${800 + idx * 100}`
                            )}
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent/80 flex-shrink-0" />
                            <p className="text-sm leading-6 text-foreground/80 font-medium">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={cn(
                  'text-center transition-all duration-700',
                  canShowRevealCta ? 'opacity-0 pointer-events-none h-0 overflow-hidden' : 'opacity-100',
                )}
              >
                <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent/70">
                  Sit in the moment. Your access is locking in.
                </p>
              </div>

              {error && (
                <div className="rounded-2xl border border-rose-500/30 bg-rose-500/15 px-4 py-3 text-sm text-rose-200 animate-in fade-in duration-300">
                  {error}
                </div>
              )}

              {/* CTA - appears last */}
              <div
                className={cn(
                  'overflow-hidden transition-all duration-700',
                  canShowRevealCta ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0',
                )}
              >
                <div className={cn(
                  'flex gap-4 pt-8 border-t border-white/10',
                  'animate-in fade-in slide-in-from-bottom-8 duration-700'
                )}>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={previousStep}
                    disabled={completing}
                    className="h-12 rounded-full border-white/10 bg-white/[0.03] hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    onClick={handleComplete}
                    disabled={completing}
                    className="flex-1 h-12 rounded-full bg-foreground text-base font-semibold text-background hover:bg-foreground/90 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50"
                  >
                    {completing ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Crossing over...
                      </>
                    ) : (
                      <>
                        Step into your lane
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

