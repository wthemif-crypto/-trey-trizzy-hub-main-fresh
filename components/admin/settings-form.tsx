'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Loader2, Upload, User, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import {
  ADMIN_SOCIAL_PLATFORMS,
  DEFAULT_ADMIN_SITE_SETTINGS,
  type AdminSiteSettingsRecord,
} from '@/lib/site-settings-defaults'

interface SettingsFormProps {
  settings?: AdminSiteSettingsRecord | null
}

export function SettingsForm({ settings }: SettingsFormProps) {
  const router = useRouter()
  const seededSettings = settings ?? DEFAULT_ADMIN_SITE_SETTINGS

  const [siteTitle, setSiteTitle] = useState(seededSettings.site_title)
  const [artistName, setArtistName] = useState(seededSettings.artist_name)
  const [artistBio, setArtistBio] = useState(seededSettings.artist_bio)
  const [shortBio, setShortBio] = useState(seededSettings.short_bio)
  const [location, setLocation] = useState(seededSettings.location)
  const [profileImage, setProfileImage] = useState(seededSettings.profile_image || '')
  const [heroImage, setHeroImage] = useState(seededSettings.hero_image || '')
  const [socialLinks, setSocialLinks] = useState<Record<string, string>>(seededSettings.social_links)
  const [contactEmail, setContactEmail] = useState(seededSettings.contact_email || '')
  const [metaDescription, setMetaDescription] = useState(seededSettings.meta_description)
  const [heroHeadline, setHeroHeadline] = useState(seededSettings.hero_headline)
  const [heroSubheadline, setHeroSubheadline] = useState(seededSettings.hero_subheadline)
  const [newsletterHeadline, setNewsletterHeadline] = useState(seededSettings.newsletter_headline)
  const [newsletterDescription, setNewsletterDescription] = useState(seededSettings.newsletter_description)
  const [footerText, setFooterText] = useState(seededSettings.footer_text)
  const [featuredReleaseId, setFeaturedReleaseId] = useState(seededSettings.featured_release_id || '1')
  const [newsletterEnabled, setNewsletterEnabled] = useState(seededSettings.newsletter_enabled)
  const [maintenanceMode, setMaintenanceMode] = useState(seededSettings.maintenance_mode)

  const [uploading, setUploading] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleImageUpload = useCallback(async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'profile' | 'hero',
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

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Upload failed')
      }

      const data = await response.json()
      if (type === 'profile') {
        setProfileImage(data.url)
      } else {
        setHeroImage(data.url)
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setError(`Failed to upload ${type} image: ${message}`)
    } finally {
      setUploading(null)
    }
  }, [])

  const handleSocialLinkChange = (platform: string, url: string) => {
    setSocialLinks((prev) => ({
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
        newsletter_enabled: newsletterEnabled,
        meta_description: metaDescription,
        hero_headline: heroHeadline,
        hero_subheadline: heroSubheadline,
        newsletter_headline: newsletterHeadline,
        newsletter_description: newsletterDescription,
        footer_text: footerText,
        featured_release_id: featuredReleaseId || null,
        maintenance_mode: maintenanceMode,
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
      {error ? (
        <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      ) : null}
      {success ? (
        <div className="rounded-lg bg-emerald-500/10 p-4 text-sm text-emerald-500">
          Settings saved successfully!
        </div>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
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
                  rows={8}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Social Links</CardTitle>
              <CardDescription>Official public profiles and platform destinations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {ADMIN_SOCIAL_PLATFORMS.map((platform) => (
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

          <Card>
            <CardHeader>
              <CardTitle>SEO Settings</CardTitle>
              <CardDescription>Search-facing identity and public contact</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="meta_description">Meta Description</Label>
                <Textarea
                  id="meta_description"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="A brief description for search results..."
                  rows={4}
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

          <Card>
            <CardHeader>
              <CardTitle>Homepage & Messaging</CardTitle>
              <CardDescription>Hero copy, newsletter language, footer sign-off, and featured release wiring</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hero_headline">Hero Headline</Label>
                <Input
                  id="hero_headline"
                  value={heroHeadline}
                  onChange={(e) => setHeroHeadline(e.target.value)}
                  placeholder="Main homepage hero headline"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hero_subheadline">Hero Subheadline</Label>
                <Textarea
                  id="hero_subheadline"
                  value={heroSubheadline}
                  onChange={(e) => setHeroSubheadline(e.target.value)}
                  placeholder="Supporting homepage hero copy"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="featured_release_id">Featured Release ID</Label>
                <Input
                  id="featured_release_id"
                  value={featuredReleaseId}
                  onChange={(e) => setFeaturedReleaseId(e.target.value)}
                  placeholder="Release id to prioritize on the homepage"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="newsletter_headline">Newsletter Headline</Label>
                <Input
                  id="newsletter_headline"
                  value={newsletterHeadline}
                  onChange={(e) => setNewsletterHeadline(e.target.value)}
                  placeholder="Stay close to the next move"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="newsletter_description">Newsletter Description</Label>
                <Textarea
                  id="newsletter_description"
                  value={newsletterDescription}
                  onChange={(e) => setNewsletterDescription(e.target.value)}
                  placeholder="Explain what people get when they subscribe"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="footer_text">Footer Text</Label>
                <Textarea
                  id="footer_text"
                  value={footerText}
                  onChange={(e) => setFooterText(e.target.value)}
                  placeholder="Footer sign-off"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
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

          <Card>
            <CardHeader>
              <CardTitle>Live Toggles</CardTitle>
              <CardDescription>Controls that affect homepage visibility and admin status readouts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-border/60 px-4 py-3">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Newsletter module</p>
                  <p className="text-xs text-muted-foreground">Show or hide the homepage signup section.</p>
                </div>
                <Switch checked={newsletterEnabled} onCheckedChange={setNewsletterEnabled} />
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-border/60 px-4 py-3">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Maintenance mode</p>
                  <p className="text-xs text-muted-foreground">Expose maintenance state anywhere the admin shell checks site mode.</p>
                </div>
                <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} />
              </div>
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
