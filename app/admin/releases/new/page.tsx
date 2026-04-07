import { ReleaseForm } from '@/components/admin/release-form'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function NewReleasePage() {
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
          <h2 className="text-2xl font-bold tracking-tight">Add Release</h2>
          <p className="text-muted-foreground">Create a new music release</p>
        </div>
      </div>

      <ReleaseForm />
    </div>
  )
}
