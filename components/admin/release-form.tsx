'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Upload, X, Plus, GripVertical, Trash2, Music } from 'lucide-react'

interface Track {
  id?: string
  title: string
  duration: number
  is_explicit: boolean
  preview_url?: string
}

interface ReleaseFormProps {
  release?: {
    id: string
    title: string
    type: string
    description: string
    release_date: string
    cover_art_url: string | null
    is_public: boolean
    is_featured: boolean
    mood: string[]
    streaming_links: Record<string, string>
    tracks?: Track[]
  }
}

const MOODS = ['Late Night', 'Smooth Vibes', 'Memphis Energy', 'Raw Confessions', 'Chill', 'Hype']
const PLATFORMS = [
  { key: 'spotify', label: 'Spotify' },
  { key: 'apple_music', label: 'Apple Music' },
  { key: 'amazon_music', label: 'Amazon Music' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'soundcloud', label: 'SoundCloud' },
  { key: 'tidal', label: 'Tidal' },
]

export function ReleaseForm({ release }: ReleaseFormProps) {
  const router = useRouter()
  const isEditing = !!release

  // Form state
  const [title, setTitle] = useState(release?.title || '')
  const [type, setType] = useState(release?.type || 'single')
  const [description, setDescription] = useState(release?.description || '')
  const [releaseDate, setReleaseDate] = useState(
    release?.release_date ? release.release_date.split('T')[0] : new Date().toISOString().split('T')[0]
  )
  const [coverArtUrl, setCoverArtUrl] = useState(release?.cover_art_url || '')
  const [isPublic, setIsPublic] = useState(release?.is_public ?? true)
  const [isFeatured, setIsFeatured] = useState(release?.is_featured ?? false)
  const [mood, setMood] = useState<string[]>(release?.mood || [])
  const [streamingLinks, setStreamingLinks] = useState<Record<string, string>>(
    release?.streaming_links || {}
  )
  const [tracks, setTracks] = useState<Track[]>(
    release?.tracks || [{ title: '', duration: 0, is_explicit: false }]
  )

  // UI state
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImageUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('folder', 'covers')
      formData.append('saveToMedia', 'true')

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const data = await response.json()
      setCoverArtUrl(data.url)
    } catch (err) {
      setError('Failed to upload image')
    } finally {
      setUploading(false)
    }
  }, [])

  const handleMoodToggle = (moodName: string) => {
    setMood(prev =>
      prev.includes(moodName)
        ? prev.filter(m => m !== moodName)
        : [...prev, moodName]
    )
  }

  const handleStreamingLinkChange = (platform: string, url: string) => {
    setStreamingLinks(prev => ({
      ...prev,
      [platform]: url,
    }))
  }

  const addTrack = () => {
    setTracks(prev => [...prev, { title: '', duration: 0, is_explicit: false }])
  }

  const removeTrack = (index: number) => {
    setTracks(prev => prev.filter((_, i) => i !== index))
  }

  const updateTrack = (index: number, field: keyof Track, value: any) => {
    setTracks(prev => prev.map((track, i) =>
      i === index ? { ...track, [field]: value } : track
    ))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)

    try {
      const payload = {
        title,
        type,
        description,
        release_date: releaseDate,
        cover_art_url: coverArtUrl || null,
        is_public: isPublic,
        is_featured: isFeatured,
        mood,
        streaming_links: streamingLinks,
        tracks: tracks.filter(t => t.title.trim()),
      }

      const url = isEditing
        ? `/api/admin/releases/${release.id}`
        : '/api/admin/releases'

      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to save release')
      }

      router.push('/admin/releases')
      router.refresh()
    } catch (err: any) {
      setError(err.message || 'Failed to save release')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 pb-20 md:pb-8">
      {error && (
        <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>Release Details</CardTitle>
              <CardDescription>Basic information about your release</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter release title"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="type">Type *</Label>
                  <Select value={type} onValueChange={setType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="ep">EP</SelectItem>
                      <SelectItem value="album">Album</SelectItem>
                      <SelectItem value="mixtape">Mixtape</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="release_date">Release Date *</Label>
                  <Input
                    id="release_date"
                    type="date"
                    value={releaseDate}
                    onChange={(e) => setReleaseDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell the story behind this release..."
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* Tracks */}
          <Card>
            <CardHeader>
              <CardTitle>Tracks</CardTitle>
              <CardDescription>Add tracks to your release</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tracks.map((track, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-lg border border-border p-4"
                  >
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded bg-secondary text-sm font-medium">
                      {index + 1}
                    </div>
                    <div className="flex-1 space-y-3">
                      <Input
                        placeholder="Track title"
                        value={track.title}
                        onChange={(e) => updateTrack(index, 'title', e.target.value)}
                      />
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Label htmlFor={`duration-${index}`} className="text-sm text-muted-foreground">
                            Duration (sec)
                          </Label>
                          <Input
                            id={`duration-${index}`}
                            type="number"
                            className="w-24"
                            value={track.duration || ''}
                            onChange={(e) => updateTrack(index, 'duration', parseInt(e.target.value) || 0)}
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`explicit-${index}`}
                            checked={track.is_explicit}
                            onCheckedChange={(checked) => updateTrack(index, 'is_explicit', checked)}
                          />
                          <Label htmlFor={`explicit-${index}`} className="text-sm text-muted-foreground">
                            Explicit
                          </Label>
                        </div>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeTrack(index)}
                      disabled={tracks.length === 1}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button type="button" variant="outline" onClick={addTrack} className="w-full gap-2">
                  <Plus className="h-4 w-4" />
                  Add Track
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Streaming Links */}
          <Card>
            <CardHeader>
              <CardTitle>Streaming Links</CardTitle>
              <CardDescription>Add links to streaming platforms</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {PLATFORMS.map((platform) => (
                  <div key={platform.key} className="space-y-2">
                    <Label htmlFor={platform.key}>{platform.label}</Label>
                    <Input
                      id={platform.key}
                      type="url"
                      placeholder={`https://${platform.key}.com/...`}
                      value={streamingLinks[platform.key] || ''}
                      onChange={(e) => handleStreamingLinkChange(platform.key, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Cover Art */}
          <Card>
            <CardHeader>
              <CardTitle>Cover Art</CardTitle>
              <CardDescription>Upload album artwork</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {coverArtUrl ? (
                  <div className="relative aspect-square overflow-hidden rounded-lg">
                    <Image
                      src={coverArtUrl}
                      alt="Cover art"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                    <button
                      type="button"
                      onClick={() => setCoverArtUrl('')}
                      className="absolute right-2 top-2 rounded-full bg-background/80 p-1.5 text-foreground backdrop-blur-sm transition-colors hover:bg-background"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border transition-colors hover:border-accent hover:bg-accent/5">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="sr-only"
                      disabled={uploading}
                    />
                    {uploading ? (
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    ) : (
                      <>
                        <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Upload Image</span>
                      </>
                    )}
                  </label>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Mood Tags */}
          <Card>
            <CardHeader>
              <CardTitle>Mood / Vibe</CardTitle>
              <CardDescription>Categorize your release</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {MOODS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleMoodToggle(m)}
                    className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                      mood.includes(m)
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Publishing */}
          <Card>
            <CardHeader>
              <CardTitle>Publishing</CardTitle>
              <CardDescription>Visibility settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="is_public">Published</Label>
                  <p className="text-sm text-muted-foreground">Visible on site</p>
                </div>
                <Switch
                  id="is_public"
                  checked={isPublic}
                  onCheckedChange={setIsPublic}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="is_featured">Featured</Label>
                  <p className="text-sm text-muted-foreground">Show on homepage</p>
                </div>
                <Switch
                  id="is_featured"
                  checked={isFeatured}
                  onCheckedChange={setIsFeatured}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 border-t border-border pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={saving}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={saving || !title.trim()}>
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            isEditing ? 'Update Release' : 'Create Release'
          )}
        </Button>
      </div>
    </form>
  )
}
