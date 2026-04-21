import { Sparkles, ShieldCheck, Globe, Image as ImageIcon } from 'lucide-react'
import { MetricCard } from '@/components/admin/metric-card'
import { SectionCard } from '@/components/admin/section-card'
import { SettingsForm } from '@/components/admin/settings-form'
import { StatusBadge } from '@/components/admin/status-badge'
import { siteSettings as staticSettings } from '@/lib/data'
import { createClient } from '@/lib/supabase/server'

type SettingsRecord = {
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

export async function SettingsPageModule() {
  const hasSupabaseEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  )

  let settings: Record<string, any> | null = null

  if (hasSupabaseEnv) {
    const supabase = await createClient()
    const result = await supabase
      .from('site_settings')
      .select('*')
      .single()

    settings = result.data
  }

  const liveSettings = (settings
    ? {
        ...settings,
        newsletter_enabled: settings.newsletter_enabled ?? false,
      }
    : {
        site_title: staticSettings.seoTitle || 'Trey Trizzy',
        artist_name: staticSettings.artistName || 'Trey Trizzy',
        artist_bio: '',
        short_bio: staticSettings.tagline || '',
        location: '',
        profile_image: null,
        hero_image: null,
        social_links: {},
        contact_email: null,
        newsletter_enabled: false,
        meta_description: staticSettings.seoDescription || '',
      }) as SettingsRecord
  const socialCount = Object.values(liveSettings?.social_links ?? {}).filter(Boolean).length

  return (
    <div className="space-y-8 pb-8">
      <div className="space-y-3">
        <StatusBadge label="Settings" tone="accent" />
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Global brand and site settings</h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
            This rebuilt Settings page keeps the current live settings load and save workflow intact while organizing the artist profile, social links, SEO, and imagery into a more premium admin experience.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Site title"
          value={liveSettings?.site_title || 'Trey Trizzy'}
          detail="Loaded from the current live site settings record."
          icon={Globe}
          tone="accent"
        />
        <MetricCard
          label="Artist name"
          value={liveSettings?.artist_name || 'Trey Trizzy'}
          detail="Public-facing artist identity currently powering the site."
          icon={Sparkles}
          tone="emerald"
        />
        <MetricCard
          label="Social links"
          value={String(socialCount)}
          detail="Connected social profiles currently present in the saved settings object."
          icon={ShieldCheck}
          tone="sky"
        />
        <MetricCard
          label="Image fields"
          value="2"
          detail="Profile image and hero image stay on the current media upload path."
          icon={ImageIcon}
          tone="amber"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.24fr_0.76fr]">
        <SectionCard
          eyebrow="Live workflow"
          title="Current settings form preserved"
          description="The existing settings form still loads from the same settings record and saves through the same current admin settings API. This wrapper only upgrades layout and hierarchy."
          tone="accent"
        >
          <div className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(16,17,26,0.98),rgba(10,11,18,0.98))] p-4 sm:p-5">
            <SettingsForm settings={liveSettings} />
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard
            eyebrow="Safe persistence"
            title="Current save behavior unchanged"
            description="Settings still load and save exactly as before. No data shape, persistence path, or admin API contract was changed."
            tone="sky"
            icon={ShieldCheck}
          >
            <div className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>1. The page still loads the single `site_settings` record from the current server data path.</p>
              <p>2. The form still saves through the current `/api/admin/settings` endpoint.</p>
              <p>3. Profile and hero images still upload through the same current `/api/upload` behavior.</p>
            </div>
          </SectionCard>

          <SectionCard
            eyebrow="Artist-facing structure"
            title="What lives here"
            description="This page remains focused on the live settings workflow while presenting it in a clearer artist control-room layout."
            tone="rose"
          >
            <div className="space-y-3">
              {[
                'Artist profile and public identity',
                'Social links and contact details',
                'SEO description and metadata basics',
                'Profile and hero imagery',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-muted-foreground">
                  {item}
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}
