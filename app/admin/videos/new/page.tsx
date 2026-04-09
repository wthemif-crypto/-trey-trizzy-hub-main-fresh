import { VideoForm } from '@/components/admin/video-form'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function NewVideoPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/admin/videos"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border transition-colors hover:bg-secondary"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Add Video</h2>
          <p className="text-muted-foreground">Upload a new video</p>
        </div>
      </div>

      <VideoForm />
    </div>
  )
}
