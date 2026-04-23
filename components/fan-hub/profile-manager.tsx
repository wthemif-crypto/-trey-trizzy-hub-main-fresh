'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Loader2, Save, Upload, UserRound, AtSign, Sparkles, ShieldCheck, Disc3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type ProfileManagerProps = {
  initialEmail: string
  initialDisplayName: string
  initialUsername: string
  initialAvatarUrl: string | null
}

export function ProfileManager({
  initialEmail,
  initialDisplayName,
  initialUsername,
  initialAvatarUrl,
}: ProfileManagerProps) {
  const [displayName, setDisplayName] = useState(initialDisplayName)
  const [username, setUsername] = useState(initialUsername)
  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl || '')
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const normalizedDisplayName = displayName.trim()
  const normalizedUsername = username.trim().replace(/^@+/, '')
  const profileSteps = [
    {
      label: 'Display name',
      complete: normalizedDisplayName.length > 0,
    },
    {
      label: 'Handle',
      complete: normalizedUsername.length > 0,
    },
    {
      label: 'Avatar',
      complete: avatarUrl.trim().length > 0,
    },
  ]
  const completedSteps = profileSteps.filter((step) => step.complete).length
  const profileCompletion = Math.round((completedSteps / profileSteps.length) * 100)
  const memberInitial = (normalizedDisplayName || initialEmail || 'F').slice(0, 1).toUpperCase()

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError(null)
    setStatus(null)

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

      const data = await response.json()
      setAvatarUrl(data.url)
      setStatus('Profile image uploaded. Save your profile to make the new look live across Fan Hub.')
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Failed to upload profile image')
    } finally {
      setUploading(false)
    }
  }

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault()
    setSaving(true)
    setError(null)
    setStatus(null)

    try {
      const response = await fetch('/api/user/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          display_name: displayName,
          username,
          avatar_url: avatarUrl || null,
        }),
      })

      const payload = await response.json()

      if (!response.ok) {
        throw new Error(payload.error || 'Failed to save profile')
      }

      setDisplayName(payload.user?.display_name ?? displayName)
      setUsername(payload.user?.username ?? username)
      setAvatarUrl(payload.user?.avatar_url ?? avatarUrl)
      setStatus('Profile updated. Your Fan Hub identity is ready to show up across the member experience.')
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[1.6rem] border border-accent/20 bg-accent/8 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15">
              <Sparkles className="h-4 w-4 text-accent" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">
                Member identity
              </p>
              <p className="mt-1 text-sm text-foreground/90">
                This is the version of you that lives inside Trey&apos;s members world.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-[1.4rem] border border-white/10 bg-background/65 p-4">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border border-white/10 bg-background/80">
                {avatarUrl ? (
                  <Image
                    src={avatarUrl}
                    alt={normalizedDisplayName || 'Profile image'}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-accent">
                    {memberInitial}
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <p className="truncate text-lg font-semibold text-foreground">
                  {normalizedDisplayName || 'Your display name'}
                </p>
                <p className="truncate text-sm text-muted-foreground">
                  @{normalizedUsername || 'your-handle'}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <span>Profile completion</span>
                <span>{profileCompletion}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-300"
                  style={{ width: `${profileCompletion}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[1.6rem] border border-white/10 bg-background/45 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent/90">
            Why it matters
          </p>
          <div className="mt-4 grid gap-3">
            {[
              {
                icon: ShieldCheck,
                title: 'More personal than a normal account',
                body: 'Your profile turns the site from a public artist hub into a space that feels like it recognizes you.',
              },
              {
                icon: Disc3,
                title: 'Shows up across Fan Hub',
                body: 'Your name, handle, and avatar help your comments, activity, and member presence feel intentional instead of anonymous.',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3 rounded-[1.2rem] border border-white/10 bg-white/[0.03] p-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10">
                  <item.icon className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-[1.2rem] border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Quick checklist
            </p>
            <div className="mt-3 space-y-2">
              {profileSteps.map((step) => (
                <div key={step.label} className="flex items-center justify-between rounded-full border border-white/8 bg-background/40 px-3 py-2">
                  <span className="text-sm text-foreground/90">{step.label}</span>
                  <span className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${step.complete ? 'text-emerald-300' : 'text-muted-foreground'}`}>
                    {step.complete ? 'Ready' : 'Next'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative h-24 w-24 overflow-hidden rounded-full border border-border/20 bg-background/80">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={displayName || 'Profile image'}
              fill
              className="object-cover"
              sizes="96px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <UserRound className="h-10 w-10 text-muted-foreground" />
            </div>
          )}
        </div>

        <div className="space-y-3">
          <Label
            htmlFor="profile-avatar"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent"
          >
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            Upload avatar
          </Label>
          <input
            id="profile-avatar"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="sr-only"
            disabled={uploading}
          />
          <p className="text-xs leading-5 text-muted-foreground">
            This image appears anywhere your member identity is shown on the site.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="display_name">Display name</Label>
          <Input
            id="display_name"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            placeholder="How Trey and other members should see your name"
            maxLength={60}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <div className="relative">
            <AtSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="your-fan-hub-handle"
              className="pl-9"
              maxLength={30}
              required
            />
          </div>
        </div>
      </div>

      <div className="rounded-[1.4rem] border border-border/20 bg-background/55 px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Account email</p>
        <p className="mt-2 text-sm text-foreground">{initialEmail}</p>
      </div>

      {error ? (
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      ) : null}

      {status ? (
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          {status}
        </div>
      ) : null}

      <Button
        type="submit"
        disabled={saving || uploading}
        className="rounded-full bg-foreground px-6 text-background hover:bg-foreground/90"
      >
        {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
        Save profile
      </Button>
    </form>
  )
}
