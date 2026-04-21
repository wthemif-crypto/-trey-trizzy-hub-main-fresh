'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Loader2, Save, Upload, UserRound, AtSign } from 'lucide-react'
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
        throw new Error('Failed to upload profile image')
      }

      const data = await response.json()
      setAvatarUrl(data.url)
      setStatus('Profile image uploaded. Save profile to apply it.')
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
      setStatus('Profile updated successfully.')
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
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
            placeholder="How fans should see your name"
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
              placeholder="your-handle"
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
