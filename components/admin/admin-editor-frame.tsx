import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft, FilePenLine } from 'lucide-react'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'

type EditorTone = 'accent' | 'sky'

export function AdminEditorFrame({
  backHref,
  eyebrow,
  title,
  description,
  status,
  tone = 'accent',
  children,
}: {
  backHref: string
  eyebrow: string
  title: string
  description: string
  status: string
  tone?: EditorTone
  children: ReactNode
}) {
  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <StatusBadge label={eyebrow} tone={tone} />
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">{title}</h2>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground">{description}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/20 hover:bg-white/[0.06]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <StatusBadge label={status} tone="sky" />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.22fr_0.78fr]">
        <SectionCard
          eyebrow="Editor"
          title="Current form workflow retained"
          description="The existing create and update logic stays intact here. This wrapper only aligns the presentation with the rebuilt admin shell."
          tone={tone}
        >
          <div className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(16,17,26,0.98),rgba(10,11,18,0.98))] p-4 sm:p-5">
            {children}
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard
            eyebrow="Workflow"
            title="Safe continuity"
            description="Route entry points, save behavior, and navigation stay exactly where the current admin expects them."
            tone="sky"
            icon={FilePenLine}
          >
            <div className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>1. The existing form component is unchanged.</p>
              <p>2. Save and update actions still use the current admin API routes.</p>
              <p>3. Back navigation still returns to the current list page.</p>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}
