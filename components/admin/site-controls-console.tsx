'use client'

import { useState } from 'react'
import { ShieldCheck, Sparkles, TimerReset, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'

type SiteMode = 'live' | 'maintenance' | 'update'

export function SiteControlsConsole() {
  const [mode, setMode] = useState<SiteMode>('live')
  const [maintenanceMessage, setMaintenanceMessage] = useState(
    'We are updating the experience right now. Come right back in a moment.',
  )
  const [eta, setEta] = useState('Tonight, 11:30 PM CT')
  const [showSignup, setShowSignup] = useState(true)
  const [showBanner, setShowBanner] = useState(true)
  const [adminWhitelist, setAdminWhitelist] = useState(true)

  return (
    <div className="space-y-6">
      <SectionCard
        eyebrow="Operational State"
        title="Site Mode Control"
        description="Switch between live, maintenance, and update posture without moving away from the current artist-world brand language."
        icon={Wrench}
        tone="rose"
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { key: 'live' as const, label: 'Live', detail: 'Normal public experience', tone: 'emerald' as const },
            { key: 'update' as const, label: 'Update', detail: 'Controlled update messaging', tone: 'amber' as const },
            { key: 'maintenance' as const, label: 'Maintenance', detail: 'Temporary downtime state', tone: 'rose' as const },
          ].map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => setMode(option.key)}
              className={`rounded-3xl border px-4 py-4 text-left transition-all ${
                mode === option.key
                  ? 'border-accent/30 bg-accent/12 shadow-[0_10px_24px_rgba(0,0,0,0.18)]'
                  : 'border-white/8 bg-background/55 hover:border-accent/14'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-base font-semibold text-foreground">{option.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{option.detail}</p>
                </div>
                <StatusBadge label={mode === option.key ? 'Active' : 'Standby'} tone={option.tone} />
              </div>
            </button>
          ))}
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard
          eyebrow="Downtime Messaging"
          title="Maintenance Message & Access Rules"
          description="Shape the public message, ETA, and who still gets through during update windows."
          icon={TimerReset}
          tone="amber"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="maintenance-message">Maintenance message</Label>
              <Textarea
                id="maintenance-message"
                rows={5}
                value={maintenanceMessage}
                onChange={(event) => setMaintenanceMessage(event.target.value)}
                className="border-white/10 bg-background/60"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="eta">Estimated return</Label>
              <Input
                id="eta"
                value={eta}
                onChange={(event) => setEta(event.target.value)}
                className="border-white/10 bg-background/60"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/8 bg-background/55 px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor="show-signup" className="text-sm">
                    Show signup
                  </Label>
                  <Switch id="show-signup" checked={showSignup} onCheckedChange={setShowSignup} />
                </div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-background/55 px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor="show-banner" className="text-sm">
                    Temporary banner
                  </Label>
                  <Switch id="show-banner" checked={showBanner} onCheckedChange={setShowBanner} />
                </div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-background/55 px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor="admin-whitelist" className="text-sm">
                    Admin whitelist
                  </Label>
                  <Switch id="admin-whitelist" checked={adminWhitelist} onCheckedChange={setAdminWhitelist} />
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Status Snapshot"
          title="What the Public Will See"
          description="Preview the operational posture before saving any live site state."
          icon={ShieldCheck}
          tone="accent"
        >
          <div className="space-y-4 rounded-3xl border border-white/8 bg-background/60 p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-foreground">Site mode</p>
              <StatusBadge
                label={mode === 'live' ? 'Live' : mode === 'update' ? 'Update mode' : 'Maintenance'}
                tone={mode === 'live' ? 'emerald' : mode === 'update' ? 'amber' : 'rose'}
              />
            </div>
            <p className="text-sm leading-6 text-muted-foreground">{maintenanceMessage}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">ETA</p>
                <p className="mt-2 text-sm font-medium text-foreground">{eta}</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-background/55 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Signup visibility</p>
                <p className="mt-2 text-sm font-medium text-foreground">{showSignup ? 'Visible during downtime' : 'Hidden during downtime'}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button className="rounded-full bg-accent px-5 text-accent-foreground">Save controls</Button>
            <Button variant="outline" className="rounded-full border-white/10 bg-white/5">
              Preview downtime page
            </Button>
          </div>
        </SectionCard>
      </div>

      <SectionCard
        eyebrow="Change Tracking"
        title="Revision-Aware Control History"
        description="High-impact site controls should always leave a clear paper trail."
        icon={Sparkles}
        tone="emerald"
      >
        <div className="space-y-3">
          {[
            'Live mode re-enabled after release window review',
            'Homepage banner updated for current campaign notice',
            'Admin whitelist confirmed for internal access during downtime',
          ].map((entry) => (
            <div key={entry} className="rounded-2xl border border-white/8 bg-background/55 px-4 py-3 text-sm text-muted-foreground">
              {entry}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}
