import { Globe, Image as ImageIcon, ShieldCheck, Sparkles } from 'lucide-react'
import { MetricCard } from '@/components/admin/metric-card'
import { SectionCard } from '@/components/admin/section-card'
import { SettingsForm } from '@/components/admin/settings-form'
import { StatusBadge } from '@/components/admin/status-badge'
import {
  mergeAdminSiteSettings,
  type AdminSiteSettingsRecord,
} from '@/lib/site-settings-defaults'
import { createClient } from '@/lib/supabase/server'

export async function SettingsPageModule() {
  const hasSupabaseEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  )

  let settings: Record<string, unknown> | null = null

  if (hasSupabaseEnv) {
    const supabase = await createClient()
    const result = await supabase
      .from('site_settings')
      .select('*')
      .single()

    settings = result.data
  }

  const liveSettings = mergeAdminSiteSettings(settings as Partial<AdminSiteSettingsRecord> | null)
  const socialCount = Object.values(liveSettings.social_links).filter(Boolean).length

  return (
    <div className="space-y-8 pb-8">
      <div className="space-y-3">
        <StatusBadge label="Settings" tone="accent" />
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Global brand and site settings</h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
            This page loads the current live settings row, fills any missing known Trey Trizzy brand values from the project itself, and preserves the existing save workflow.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Site title"
          value={liveSettings.site_title}
          detail="Loaded from the current site settings source with brand-safe fallback values."
          icon={Globe}
          tone="accent"
        />
        <MetricCard
          label="Artist name"
          value={liveSettings.artist_name}
          detail="Public-facing artist identity currently powering the site."
          icon={Sparkles}
          tone="emerald"
        />
        <MetricCard
          label="Social links"
          value={String(socialCount)}
          detail="Confirmed official Trey Trizzy links currently available in the settings object."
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
            title="Live settings row now powers the real site"
            description="The same admin settings row still loads and saves through the existing settings API, but the public site and admin dashboard now read from the same normalized brand values."
            tone="sky"
            icon={ShieldCheck}
          >
            <div className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>1. The page loads the single live `site_settings` record from the current server data path.</p>
              <p>2. Missing known Trey Trizzy values are filled from official link, profile, and campaign sources already in the repo.</p>
              <p>3. Homepage, about, footer, newsletter, and admin status surfaces now read from the same normalized settings source.</p>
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
                'Homepage hero, newsletter, and featured-release messaging',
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
