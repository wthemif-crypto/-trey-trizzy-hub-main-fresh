import { ReleaseForm } from '@/components/admin/release-form'
import { AdminEditorFrame } from '@/components/admin/admin-editor-frame'

export default function NewReleasePage() {
  return (
    <AdminEditorFrame
      backHref="/admin/releases"
      eyebrow="Releases"
      title="Add Release"
      description="Create a new music release inside the rebuilt admin shell without changing the current release creation workflow."
      status="New Draft"
    >
      <ReleaseForm />
    </AdminEditorFrame>
  )
}
