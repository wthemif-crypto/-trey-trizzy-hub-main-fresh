import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ReleaseForm } from '@/components/admin/release-form'
import { AdminEditorFrame } from '@/components/admin/admin-editor-frame'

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
    <AdminEditorFrame
      backHref="/admin/releases"
      eyebrow="Releases"
      title="Edit Release"
      description={`Update "${release.title}" inside the rebuilt admin shell while preserving the current release edit and save workflow.`}
      status={release.is_public ? 'Published' : 'Draft'}
    >
      <ReleaseForm release={release} />
    </AdminEditorFrame>
  )
}
