'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { siteSettings, artist } from '@/lib/data'
import { useState } from 'react'
import { Globe, Palette, Bell, Shield, Database, Save } from 'lucide-react'

export default function SettingsAdmin() {
  const [settings, setSettings] = useState(siteSettings)

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
          <p className="text-muted-foreground">Configure your artist hub</p>
        </div>
        <Button className="gap-2">
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>

      {/* Settings Sections */}
      <div className="grid gap-6">
        {/* General */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>General</CardTitle>
                <CardDescription>Basic site information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="artistName">Artist Name</Label>
                <Input 
                  id="artistName" 
                  value={settings.artistName}
                  onChange={(e) => setSettings({ ...settings, artistName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tagline">Tagline</Label>
                <Input 
                  id="tagline" 
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="heroHeadline">Hero Headline</Label>
              <Input 
                id="heroHeadline" 
                value={settings.heroHeadline}
                onChange={(e) => setSettings({ ...settings, heroHeadline: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="heroSubheadline">Hero Subheadline</Label>
              <Input 
                id="heroSubheadline" 
                value={settings.heroSubheadline || ''}
                onChange={(e) => setSettings({ ...settings, heroSubheadline: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* SEO */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>SEO</CardTitle>
                <CardDescription>Search engine optimization</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="seoTitle">SEO Title</Label>
              <Input 
                id="seoTitle" 
                value={settings.seoTitle}
                onChange={(e) => setSettings({ ...settings, seoTitle: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seoDescription">SEO Description</Label>
              <Textarea 
                id="seoDescription" 
                value={settings.seoDescription}
                onChange={(e) => setSettings({ ...settings, seoDescription: e.target.value })}
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Newsletter */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Newsletter</CardTitle>
                <CardDescription>Email signup configuration</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="newsletterHeadline">Newsletter Headline</Label>
              <Input 
                id="newsletterHeadline" 
                value={settings.newsletterHeadline}
                onChange={(e) => setSettings({ ...settings, newsletterHeadline: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newsletterDescription">Newsletter Description</Label>
              <Textarea 
                id="newsletterDescription" 
                value={settings.newsletterDescription}
                onChange={(e) => setSettings({ ...settings, newsletterDescription: e.target.value })}
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Maintenance */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Maintenance</CardTitle>
                <CardDescription>Site availability settings</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Maintenance Mode</p>
                <p className="text-sm text-muted-foreground">
                  Hide the site from public visitors
                </p>
              </div>
              <Switch 
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Integrations */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Integrations</CardTitle>
                <CardDescription>Connected services</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-dashed border-border p-4">
                <h4 className="font-medium">Database</h4>
                <p className="mt-1 text-sm text-muted-foreground">Connect Supabase or Neon</p>
                <Button variant="outline" size="sm" className="mt-3">
                  Connect
                </Button>
              </div>
              <div className="rounded-lg border border-dashed border-border p-4">
                <h4 className="font-medium">Payments</h4>
                <p className="mt-1 text-sm text-muted-foreground">Connect Stripe</p>
                <Button variant="outline" size="sm" className="mt-3">
                  Connect
                </Button>
              </div>
              <div className="rounded-lg border border-dashed border-border p-4">
                <h4 className="font-medium">Video Hosting</h4>
                <p className="mt-1 text-sm text-muted-foreground">Connect Mux</p>
                <Button variant="outline" size="sm" className="mt-3">
                  Connect
                </Button>
              </div>
              <div className="rounded-lg border border-dashed border-border p-4">
                <h4 className="font-medium">File Storage</h4>
                <p className="mt-1 text-sm text-muted-foreground">Connect Vercel Blob</p>
                <Button variant="outline" size="sm" className="mt-3">
                  Connect
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
