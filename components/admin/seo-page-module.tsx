import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ExternalLink, Globe2, Lock, SearchCheck, Sparkles, WandSparkles } from 'lucide-react'
import { ChartPlaceholder } from '@/components/admin/chart-placeholder'
import { MetricCard } from '@/components/admin/metric-card'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { getAdminSession } from '@/lib/admin-auth'
import { getAdminSeoPageInventory, getAdminSeoSummary } from '@/lib/admin-seo-pages'
import { getSiteSettings } from '@/lib/data-service'

const toneByStatus = {
  Live: 'emerald',
  Dynamic: 'sky',
  Protected: 'amber',
} as const

export async function SeoPageModule() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  const inventory = getAdminSeoPageInventory()
  const summary = getAdminSeoSummary()
  const siteSettings = await getSiteSettings()
  const groupedPages = {
    core: inventory.filter((entry) => entry.group === 'Core pages'),
    dynamic: inventory.filter((entry) => entry.group === 'Dynamic templates'),
    protected: inventory.filter((entry) => entry.group === 'Protected pages'),
    utility: inventory.filter((entry) => entry.group === 'Utility pages'),
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="space-y-3">
        <StatusBadge label="SEO & Search" tone="sky" />
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Search visibility and metadata control</h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
            The page optimizer is now wired to the real public site map. Every core route, dynamic template, protected member page, and utility route below points to an actual Trey Trizzy page already living in the app.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Tracked routes"
          value={String(summary.totalRoutes)}
          detail="Real public-facing routes currently represented inside the optimizer."
          icon={Globe2}
          tone="sky"
        />
        <MetricCard
          label="Dynamic templates"
          value={String(summary.dynamicTemplates)}
          detail="Templates using record-specific metadata for releases, videos, and stories."
          icon={WandSparkles}
          tone="accent"
        />
        <MetricCard
          label="Protected routes"
          value={String(summary.protectedRoutes)}
          detail="Member-only routes still tracked for metadata posture and indexing awareness."
          icon={Lock}
          tone="amber"
        />
        <MetricCard
          label="Content-backed routes"
          value={String(summary.contentBackedRoutes)}
          detail="Entries directly tied to the current release, video, or post collections."
          icon={SearchCheck}
          tone="emerald"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard
          eyebrow="Page optimizer"
          title="Real route inventory"
          description="Each card below is wired to a live page or dynamic template already mounted in the site. Preview opens the actual route so Trey can see what fans or members see."
          tone="sky"
          icon={SearchCheck}
        >
          <div className="grid gap-6">
            {[
              { title: 'Core pages', entries: groupedPages.core },
              { title: 'Dynamic templates', entries: groupedPages.dynamic },
              { title: 'Protected pages', entries: groupedPages.protected },
              { title: 'Utility pages', entries: groupedPages.utility },
            ].map((group) => (
              <div key={group.title} className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {group.title}
                  </h3>
                  <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground/70">
                    {group.entries.length} routes
                  </span>
                </div>

                <div className="grid gap-3">
                  {group.entries.map((entry) => (
                    <div
                      key={`${entry.route}-${entry.label}`}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-semibold text-foreground">{entry.label}</p>
                            <StatusBadge label={entry.status} tone={toneByStatus[entry.status]} />
                            <StatusBadge label={entry.metadataMode} tone="slate" />
                            {typeof entry.contentCount === 'number' ? (
                              <StatusBadge label={`${entry.contentCount} linked records`} tone="slate" />
                            ) : null}
                          </div>
                          <p className="font-mono text-xs text-muted-foreground">{entry.route}</p>
                          <p className="text-sm leading-6 text-muted-foreground">{entry.note}</p>
                        </div>

                        <Link
                          href={entry.previewHref}
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-foreground transition hover:border-accent/30 hover:bg-accent/10 hover:text-accent"
                        >
                          Preview
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard
            eyebrow="Default SEO"
            title="Current site-level search copy"
            description="These defaults come from the existing site settings source and act as the baseline for pages that inherit shared brand metadata."
            tone="accent"
            icon={Sparkles}
          >
            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Default title</p>
              <p className="text-lg font-semibold text-foreground">{siteSettings.seoTitle}</p>
            </div>
            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Default description</p>
              <p className="text-sm leading-6 text-muted-foreground">{siteSettings.seoDescription}</p>
            </div>
          </SectionCard>

          <ChartPlaceholder
            eyebrow="Search performance"
            title="Impressions, clicks, and CTR"
            description="The visual shell remains ready for Search Console or analytics wiring, while the page optimizer itself is now connected to the real route map."
            labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
            footer="No API changes were needed for this pass."
          />
        </div>
      </div>
    </div>
  )
}
