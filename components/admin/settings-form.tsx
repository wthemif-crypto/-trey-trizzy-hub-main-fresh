'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Upload, X, User } from 'lucide-react'

interface SettingsFormProps {
  settings?: {
    id?: string
    site_title: string
    artist_name: string
    artist_bio: string
    short_bio: string
    location: string
    profile_image: string | null
    hero_image: string | null
    social_links: Record<string, string>
    contact_email: string | null
    newsletter_enabled: boolean
    meta_description: string
  } | null
}

const SOCIAL_PLATFORMS = [
  { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/...' },
  { key: 'twitter', label: 'Twitter / X', placeholder: 'https://twitter.com/...' },
  { key: 'tiktok', label: 'TikTok', placeholder: 'https://tiktok.com/@...' },
  { key: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/@...' },
  { key: 'spotify', label: 'Spotify', placeholder: 'https://open.spotify.com/artist/...' },
  { key: 'apple_music', label: 'Apple Music', placeholder: 'https://music.apple.com/...' },
]

export function SettingsForm({ settings }: SettingsFormProps) {
  const router = useRouter()

  const [siteTitle, setSiteTitle] = useState(settings?.site_title || 'Trey Trizzy')
  const [artistName, setArtistName] = useState(settings?.artist_name || 'Trey Trizzy')
  const [artistBio, setArtistBio] = useState(settings?.artist_bio || '')
  const [shortBio, setShortBio] = useState(settings?.short_bio || '')
  const [location, setLocation] = useState(settings?.location || '')
  const [profileImage, setProfileImage] = useState(settings?.profile_image || '')
  const [heroImage, setHeroImage] = useState(settings?.hero_image || '')
  const [socialLinks, setSocialLinks] = useState<Record<string, string>>(
    settings?.social_links || {}
  )
  const [contactEmail, setContactEmail] = useState(settings?.contact_email || '')
  const [metaDescription, setMetaDescription] = useState(settings?.meta_description || '')

  const [uploading, setUploading] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleImageUpload = useCallback(async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'profile' | 'hero'
  ) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(type)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('folder', type === 'profile' ? 'profile' : 'hero')
      formData.append('saveToMedia', 'true')

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) throw new Error('Upload failed')

      const data = await response.json()
      if (type === 'profile') {
        setProfileImage(data.url)
      } else {
        setHeroImage(data.url)
      }
    } catch (err) {
      setError(`Failed to upload ${type} image`)
    } finally {
      setUploading(null)
    }
  }, [])

  const handleSocialLinkChange = (platform: string, url: string) => {
    setSocialLinks(prev => ({
      ...prev,
      [platform]: url,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    try {
      const payload = {
        site_title: siteTitle,
        artist_name: artistName,
        artist_bio: artistBio,
        short_bio: shortBio,
        location,
        profile_image: profileImage || null,
        hero_image: heroImage || null,
        social_links: socialLinks,
        contact_email: contactEmail || null,
        meta_description: metaDescription,
      }

      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to save settings')
      }

      setSuccess(true)
      router.refresh()
      setTimeout(() => setSuccess(false), 3000)
    } catch (err: any) {
      setError(err.message || 'Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-lg bg-emerald-500/10 p-4 text-sm text-emerald-500">
          Settings saved successfully!
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>Artist Profile</CardTitle>
              <CardDescription>Your public artist information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="site_title">Site Title</Label>
                  <Input
                    id="site_title"
                    value={siteTitle}
                    onChange={(e) => setSiteTitle(e.target.value)}
                    placeholder="Site title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="artist_name">Artist Name</Label>
                  <Input
                    id="artist_name"
                    value={artistName}
                    onChange={(e) => setArtistName(e.target.value)}
                    placeholder="Your stage name"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="short_bio">Short Bio</Label>
                <Input
                  id="short_bio"
                  value={shortBio}
                  onChange={(e) => setShortBio(e.target.value)}
                  placeholder="A brief tagline"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Memphis, TN"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="artist_bio">Full Bio</Label>
                <Textarea
                  id="artist_bio"
                  value={artistBio}
                  onChange={(e) => setArtistBio(e.target.value)}
                  placeholder="Tell your story..."
                  rows={6}
                />
              </div>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card>
            <CardHeader>
              <CardTitle>Social Links</CardTitle>
              <CardDescription>Connect your social media profiles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {SOCIAL_PLATFORMS.map((platform) => (
                  <div key={platform.key} className="space-y-2">
                    <Label htmlFor={platform.key}>{platform.label}</Label>
                    <Input
                      id={platform.key}
                      type="url"
                      value={socialLinks[platform.key] || ''}
                      onChange={(e) => handleSocialLinkChange(platform.key, e.target.value)}
                      placeholder={platform.placeholder}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* SEO */}
          <Card>
            <CardHeader>
              <CardTitle>SEO Settings</CardTitle>
              <CardDescription>Optimize for search engines</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="meta_description">Meta Description</Label>
                <Textarea
                  id="meta_description"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="A brief description for search results..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_email">Contact Email</Label>
                <Input
                  id="contact_email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="contact@example.com"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Profile Image */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Image</CardTitle>
              <CardDescription>Your main artist photo</CardDescription>
            </CardHeader>
            <CardContent>
              {profileImage ? (
                <div className="relative aspect-square overflow-hidden rounded-lg">
                  <Image
                    src={profileImage}
                    alt="Profile"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                  <button
                    type="button"
                    onClick={() => setProfileImage('')}
                    className="absolute right-2 top-2 rounded-full bg-background/80 p-1.5 backdrop-blur-sm transition-colors hover:bg-background"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border transition-colors hover:border-accent hover:bg-accent/5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'profile')}
                    className="sr-only"
                    disabled={uploading === 'profile'}
                  />
                  {uploading === 'profile' ? (
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  ) : (
                    <>
                      <User className="mb-2 h-8 w-8 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Upload Photo</span>
                    </>
                  )}
                </label>
              )}
            </CardContent>
          </Card>

          {/* Hero Image */}
          <Card>
            <CardHeader>
              <CardTitle>Hero Image</CardTitle>
              <CardDescription>Homepage background image</CardDescription>
            </CardHeader>
            <CardContent>
              {heroImage ? (
                <div className="relative aspect-video overflow-hidden rounded-lg">
                  <Image
                    src={heroImage}
                    alt="Hero"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                  <button
                    type="button"
                    onClick={() => setHeroImage('')}
                    className="absolute right-2 top-2 rounded-full bg-background/80 p-1.5 backdrop-blur-sm transition-colors hover:bg-background"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label className="flex aspect-video cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border transition-colors hover:border-accent hover:bg-accent/5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'hero')}
                    className="sr-only"
                    disabled={uploading === 'hero'}
                  />
                  {uploading === 'hero' ? (
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  ) : (
                    <>
                      <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Upload Image</span>
                    </>
                  )}
                </label>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex items-center justify-end border-t border-border pt-6">
        <Button type="submit" disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            'Save Settings'
          )}
        </Button>
      </div>
    </form>
  )
}
