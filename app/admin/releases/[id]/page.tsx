import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ReleaseForm } from '@/components/admin/release-form'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default async function EditReleasePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: release, error } = await supabase
    .from('releases')
    .select('*, tracks(*)')
    .eq('id', id)
    .single()

  if (error || !release) {
    notFound()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/releases"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border transition-colors hover:bg-secondary"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Edit Release</h2>
          <p className="text-muted-foreground">{release.title}</p>
        </div>
      </div>

      <ReleaseForm release={release} />
    </div>
  )
}
