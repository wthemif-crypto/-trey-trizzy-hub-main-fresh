'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  Check,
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

type FirstTimeOnboardingProps = {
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

type StepId = 'welcome' | 'identity' | 'preferences' | 'arrival'

const stepOrder: StepId[] = ['welcome', 'identity', 'preferences', 'arrival']

const vibeOptions = [
  {
    value: 'late-night-cinematic',
    label: 'Late-night cinematic',
    description: 'Moody, immersive, and close to the emotional center of the records.',
    icon: Sparkles,
  },
  {
    value: 'first-listen-energy',
    label: 'First-listen energy',
    description: 'You want the feeling of hearing the move before the rest of the world does.',
    icon: Headphones,
  },
  {
    value: 'artist-world-access',
    label: 'Artist-world access',
    description: 'You care about getting closer to Trey, not just consuming the content.',
    icon: Star,
  },
]

const priorityOptions = [
  'Hear new music first',
  'Get the private drops',
  'Stay close to the rollout story',
  'Watch visuals and artist moments',
]

const connectionOptions = [
  'Music first',
  'Visual world',
  'Members-only access',
  'Artist connection',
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
  if (step === 'welcome') return true
  if (step === 'identity') return state.displayName.trim().length > 0 && state.username.trim().length > 0
  if (step === 'preferences') return Boolean(state.vibe && state.priority && state.connection && state.interests.length > 0)
  return true
}

export function FirstTimeOnboarding({
  initialEmail,
  initialDisplayName,
  initialUsername,
  initialAvatarUrl,
  initialVibe,
  initialPriority,
  initialConnection,
  initialInterests,
  currentFocus,
}: FirstTimeOnboardingProps) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<StepId>('welcome')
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

  const currentIndex = stepOrder.indexOf(currentStep)
  const completionPercent = Math.round(((currentIndex + 1) / stepOrder.length) * 100)
  const firstName = displayName.trim().split(/\s+/)[0] || 'You'
  const normalizedUsername = normalizeUsername(username)
  const selectedVibeLabel = vibeOptions.find((option) => option.value === vibe)?.label || 'Your lane'

  const personalizedSummary = useMemo(() => {
    if (priority === 'Hear new music first') {
      return 'Your space will stay centered on the records and the moment they move.'
    }
    if (priority === 'Get the private drops') {
      return 'Your lane will lean into exclusives, downloads, and members-first access.'
    }
    if (priority === 'Stay close to the rollout story') {
      return 'Your experience will feel more editorial, contextual, and tuned to the era as it unfolds.'
    }
    if (priority === 'Watch visuals and artist moments') {
      return 'Your first steps will keep the visual world and artist moments closer to the front.'
    }
    return 'Your Fan Hub is getting tuned to how you want to move through Trey Trizzy’s world.'
  }, [priority])

  const goToStep = (step: StepId) => {
    if (stepOrder.indexOf(step) <= currentIndex) {
      setCurrentStep(step)
    }
  }

  const nextStep = () => {
    if (!isStepReady(currentStep, { displayName, username: normalizedUsername, vibe, priority, connection, interests })) {
      setError('Finish this step so the experience can keep moving with you.')
      return
    }

    setError(null)
    const next = stepOrder[currentIndex + 1]
    if (next) {
      setCurrentStep(next)
    }
  }

  const previousStep = () => {
    setError(null)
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
      setError(uploadError instanceof Error ? uploadError.message : 'Failed to upload profile image')
    } finally {
      setUploading(false)
    }
  }

  const handleIdentitySave = async () => {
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
        throw new Error(payload?.error || 'Failed to save your profile')
      }

      setDisplayName(payload?.user?.display_name ?? displayName)
      setUsername(payload?.user?.username ?? normalizedUsername)
      nextStep()
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Failed to save your profile')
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
        throw new Error(payload?.error || 'Failed to finish onboarding')
      }

      router.push('/fan-hub')
      router.refresh()
    } catch (completionError) {
      setError(completionError instanceof Error ? completionError.message : 'Failed to finish onboarding')
      setCompleting(false)
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-6">
        <div className="rounded-[2rem] border border-accent/20 bg-accent/8 p-6 shadow-xl-dark">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/90">
                First-time entry
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold italic text-foreground">
                Trey&apos;s world, tuned to you.
              </h2>
            </div>
            <div className="rounded-full border border-accent/20 bg-background/55 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {completionPercent}% in
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-accent transition-all duration-500"
              style={{ width: `${completionPercent}%` }}
            />
          </div>

          <div className="mt-6 grid gap-3">
            {stepOrder.map((step, index) => {
              const isActive = step === currentStep
              const isCompleted = index < currentIndex
              const labelMap: Record<StepId, string> = {
                welcome: 'Welcome',
                identity: 'Your profile',
                preferences: 'Your lane',
                arrival: 'Arrival',
              }

              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => goToStep(step)}
                  className={cn(
                    'flex items-center justify-between rounded-[1.2rem] border px-4 py-4 text-left transition-all',
                    isActive
                      ? 'border-accent/35 bg-background/65'
                      : 'border-white/10 bg-white/[0.03]',
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold',
                        isCompleted || isActive ? 'bg-accent text-background' : 'bg-white/10 text-muted-foreground',
                      )}
                    >
                      {isCompleted ? <Check className="h-4 w-4" /> : `0${index + 1}`}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{labelMap[step]}</p>
                      <p className="text-xs text-muted-foreground">
                        {step === 'welcome'
                          ? 'Know what you just unlocked'
                          : step === 'identity'
                            ? 'Build your visible presence'
                            : step === 'preferences'
                              ? 'Choose how this should feel'
                              : 'Step into your private hub'}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-background/55 shadow-xl-dark">
          <div className="border-b border-white/10 px-5 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent/90">
              Your access preview
            </p>
          </div>
          <div className="space-y-4 px-5 py-5">
            <div className="rounded-[1.2rem] border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full border border-white/10 bg-background/80">
                  {avatarUrl ? (
                    <Image src={avatarUrl} alt={displayName || 'Profile image'} fill className="object-cover" sizes="56px" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-accent">
                      {(displayName.trim() || initialEmail || 'F').slice(0, 1).toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-foreground">{displayName.trim() || 'Your display name'}</p>
                  <p className="truncate text-sm text-muted-foreground">@{normalizedUsername || 'your-handle'}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.2rem] border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Current focus</p>
                <p className="mt-2 text-sm font-semibold text-foreground">{currentFocus}</p>
              </div>
              <div className="rounded-[1.2rem] border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Your vibe</p>
                <p className="mt-2 text-sm font-semibold text-foreground">{selectedVibeLabel}</p>
              </div>
            </div>

            <div className="rounded-[1.2rem] border border-white/10 bg-white/[0.03] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent/90">
                What this changes
              </p>
              <p className="mt-2 text-sm leading-6 text-foreground/88">
                {personalizedSummary}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(18,19,28,0.98),rgba(10,10,16,0.98))] p-6 shadow-xl-dark sm:p-8">
        {error ? (
          <div className="mb-5 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        ) : null}

        {currentStep === 'welcome' ? (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/90">Welcome inside</p>
              <h3 className="mt-3 font-serif text-4xl font-bold italic leading-tight text-balance text-foreground">
                {firstName}, you just stepped past the public site.
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground/82">
                This is the handoff into a more personal Trey Trizzy experience. The music is closer here, the rollout feels more direct, and your identity inside the app starts to matter from this point forward.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: Disc3,
                  title: 'You unlocked a private lane',
                  body: 'More than browsing. This is access shaped around closeness to the artist world.',
                },
                {
                  icon: Sparkles,
                  title: 'Your profile becomes part of the experience',
                  body: 'How you show up here will shape how the members side of the app feels.',
                },
                {
                  icon: Video,
                  title: 'What happens next is guided',
                  body: 'We will tune your identity and point you toward the part of Trey’s world you care about most.',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-[1.3rem] border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                    <item.icon className="h-4 w-4 text-accent" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                type="button"
                size="lg"
                onClick={nextStep}
                className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background hover:bg-foreground/90"
              >
                Start shaping my access
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 rounded-full border-accent/35 bg-accent/5 px-8 text-base font-semibold">
                <a href="/listen">Let me feel the music first</a>
              </Button>
            </div>
          </div>
        ) : null}

        {currentStep === 'identity' ? (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/90">Your profile</p>
              <h3 className="mt-3 font-serif text-4xl font-bold italic leading-tight text-balance text-foreground">
                Give this space a version of you to recognize.
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground/82">
                This is not admin setup. It is the identity that moves with you through Fan Hub, exclusive drops, comments, and the members-only side of Trey&apos;s world.
              </p>
            </div>

            <div className="flex flex-col gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border border-white/10 bg-background/80">
                {avatarUrl ? (
                  <Image src={avatarUrl} alt={displayName || 'Profile image'} fill className="object-cover" sizes="96px" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <UserRound className="h-10 w-10 text-muted-foreground" />
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <Label
                  htmlFor="welcome-profile-avatar"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent"
                >
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  Upload avatar
                </Label>
                <input
                  id="welcome-profile-avatar"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                  disabled={uploading}
                />
                <p className="text-xs leading-5 text-muted-foreground">
                  Add a face to your presence so this side of the app feels more personal immediately.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="onboarding-display-name">Display name</Label>
                <Input
                  id="onboarding-display-name"
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                  placeholder="How Trey should know you here"
                  maxLength={60}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="onboarding-username">Handle</Label>
                <Input
                  id="onboarding-username"
                  value={username}
                  onChange={(event) => setUsername(normalizeUsername(event.target.value))}
                  placeholder="your-fan-hub-handle"
                  maxLength={30}
                />
              </div>
            </div>

            <div className="rounded-[1.3rem] border border-accent/20 bg-accent/8 p-4 text-sm leading-6 text-foreground/88">
              Your display name and handle help the app stop feeling anonymous. This is where Trey&apos;s world starts recognizing who it is speaking to.
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button type="button" variant="outline" size="lg" onClick={previousStep} className="h-14 rounded-full border-white/10 bg-white/[0.03] px-8">
                Back
              </Button>
              <Button type="button" size="lg" onClick={handleIdentitySave} disabled={savingIdentity || uploading} className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background hover:bg-foreground/90">
                {savingIdentity ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                Save my profile and continue
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        ) : null}

        {currentStep === 'preferences' ? (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/90">Your lane</p>
              <h3 className="mt-3 font-serif text-4xl font-bold italic leading-tight text-balance text-foreground">
                Tell the app how you want this to feel.
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground/82">
                Choose the kind of access you care about most so the members side feels less like a site map and more like a personal route into Trey Trizzy&apos;s world.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">Choose a vibe</p>
                <div className="mt-3 grid gap-3">
                  {vibeOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setVibe(option.value)}
                      className={cn(
                        'rounded-[1.3rem] border p-4 text-left transition-all',
                        vibe === option.value
                          ? 'border-accent/35 bg-accent/10'
                          : 'border-white/10 bg-white/[0.03]',
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background/55">
                          <option.icon className="h-4 w-4 text-accent" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{option.label}</p>
                          <p className="mt-1 text-sm leading-6 text-muted-foreground">{option.description}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">What do you want first?</p>
                  <div className="grid gap-2">
                    {priorityOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPriority(option)}
                        className={cn(
                          'rounded-full border px-4 py-3 text-left text-sm transition-all',
                          priority === option ? 'border-accent/35 bg-accent/10 text-foreground' : 'border-white/10 bg-white/[0.03] text-muted-foreground',
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">What kind of connection feels right?</p>
                  <div className="grid gap-2">
                    {connectionOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setConnection(option)}
                        className={cn(
                          'rounded-full border px-4 py-3 text-left text-sm transition-all',
                          connection === option ? 'border-accent/35 bg-accent/10 text-foreground' : 'border-white/10 bg-white/[0.03] text-muted-foreground',
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">Choose up to four things you want closer</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {interestOptions.map((interest) => {
                    const checked = interests.includes(interest)
                    return (
                      <label
                        key={interest}
                        className={cn(
                          'flex items-start gap-3 rounded-[1.2rem] border p-4 transition-all',
                          checked ? 'border-accent/35 bg-accent/10' : 'border-white/10 bg-white/[0.03]',
                        )}
                      >
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => handleInterestToggle(interest)}
                          className="mt-1"
                        />
                        <span className="text-sm leading-6 text-foreground/90">{interest}</span>
                      </label>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button type="button" variant="outline" size="lg" onClick={previousStep} className="h-14 rounded-full border-white/10 bg-white/[0.03] px-8">
                Back
              </Button>
              <Button type="button" size="lg" onClick={nextStep} className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background hover:bg-foreground/90">
                Lock in my lane
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        ) : null}

        {currentStep === 'arrival' ? (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent/90">Arrival</p>
              <h3 className="mt-3 font-serif text-4xl font-bold italic leading-tight text-balance text-foreground">
                You&apos;re not just following Trey Trizzy now. You&apos;re inside the lane.
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground/82">
                The public artist site is still there. But your signed-in experience is shifting into something closer, smoother, and more personal from here forward.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.3rem] border border-accent/20 bg-accent/8 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">Your identity</p>
                <p className="mt-3 text-lg font-semibold text-foreground">{displayName.trim() || 'Your profile is ready'}</p>
                <p className="mt-1 text-sm text-muted-foreground">@{normalizedUsername || 'your-handle'}</p>
              </div>
              <div className="rounded-[1.3rem] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">Your lane</p>
                <p className="mt-3 text-lg font-semibold text-foreground">{selectedVibeLabel}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{personalizedSummary}</p>
              </div>
            </div>

            <div className="rounded-[1.3rem] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">What happens next</p>
              <div className="mt-4 grid gap-3">
                {[
                  `Fan Hub will greet you more directly as ${displayName.trim() || 'a member'}.`,
                  `Your preferences will influence which parts of Trey’s world feel most immediate once you land.`,
                  'You can still move anywhere, but the experience now has a center that feels like yours.',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-[1.1rem] border border-white/8 bg-background/40 px-4 py-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    <p className="text-sm leading-6 text-foreground/88">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button type="button" variant="outline" size="lg" onClick={previousStep} className="h-14 rounded-full border-white/10 bg-white/[0.03] px-8">
                Back
              </Button>
              <Button type="button" size="lg" onClick={handleComplete} disabled={completing} className="h-14 rounded-full bg-foreground px-8 text-base font-semibold text-background hover:bg-foreground/90">
                {completing ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                Enter my private hub
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
