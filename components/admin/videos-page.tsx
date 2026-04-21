'use client'

import { useEffect, useState } from 'react'
import { Eye, Loader2, Lock, Plus, Trash2, Video, Star } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MetricCard } from '@/components/admin/metric-card'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { UploadDialog } from '@/components/admin/upload-dialog'

interface ContentItem {
  id: string
  title: string
  description: string | null
  type: string
  url: string
  thumbnail_url: string | null
  is_premium: boolean
  is_public: boolean
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
}

export function VideosPage() {
  const [videos, setVideos] = useState<ContentItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [uploadOpen, setUploadOpen] = useState(false)

  const fetchVideos = async () => {
    try {
      const response = await fetch('/api/content?type=video')
      const data = await response.json()
      setVideos(data.content || [])
    } catch (error) {
      console.error('Failed to fetch videos:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchVideos()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this video?')) return

    try {
      await fetch(`/api/content?id=${id}`, { method: 'DELETE' })
      fetchVideos()
    } catch (error) {
      console.error('Failed to delete video:', error)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (!bytes) return ''
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const publishedCount = videos.filter((video) => video.is_public).length
  const draftCount = videos.length - publishedCount
  const premiumCount = videos.filter((video) => video.is_premium).length

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <StatusBadge label="Video & Visuals" tone="accent" />
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Video release and visual content control</h2>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
              Manage video uploads, external embeds, visibility, and premium access from one rebuilt control layer. The current video upload, list, view, and delete behavior remains unchanged underneath this page.
            </p>
          </div>
        </div>
        <Button className="gap-2 rounded-full bg-accent px-5 text-accent-foreground" onClick={() => setUploadOpen(true)}>
          <Plus className="h-4 w-4" />
          Upload Video
        </Button>
      </div>

      <UploadDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        type="video"
        onSuccess={fetchVideos}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total videos"
          value={String(videos.length)}
          detail="All videos currently returned by the live content API for type=video."
          icon={Video}
          tone="accent"
        />
        <MetricCard
          label="Published"
          value={String(publishedCount)}
          detail="Videos currently visible on the public site."
          icon={Eye}
          tone="emerald"
        />
        <MetricCard
          label="Draft"
          value={String(draftCount)}
          detail="Videos staged but not publicly visible yet."
          icon={Video}
          tone="amber"
        />
        <MetricCard
          label="Premium"
          value={String(premiumCount)}
          detail="Videos currently marked as premium in the existing content records."
          icon={Lock}
          tone="sky"
        />
      </div>

      <SectionCard
        eyebrow="Live workflow"
        title="Current video workflow preserved"
        description="This rebuilt Videos page keeps the current upload dialog, list rendering, view links, and delete behavior intact while presenting them in a more premium shell."
        tone="accent"
      >
        <Card className="border-white/10 bg-white/[0.03]">
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle className="text-foreground">All Videos</CardTitle>
              <CardDescription>
                {videos.length} video{videos.length !== 1 ? 's' : ''} total
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <StatusBadge label={`${publishedCount} Published`} tone="emerald" />
              <StatusBadge label={`${draftCount} Draft`} tone="amber" />
              <StatusBadge label={`${premiumCount} Premium`} tone="sky" />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <div className="divide-y divide-border">
                {videos.map((video) => (
                  <div key={video.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                    <div className="flex h-16 w-24 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg bg-secondary">
                      {video.thumbnail_url ? (
                        // Keeping img here preserves the current behavior/path exactly.
                        <img
                          src={video.thumbnail_url}
                          alt={video.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Video className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate font-medium text-foreground">{video.title}</h3>
                        {video.is_premium ? <Lock className="h-4 w-4 text-accent" /> : null}
                        {(video.metadata?.featured as boolean | undefined) ? <Star className="h-4 w-4 fill-accent text-accent" /> : null}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <span>{formatFileSize((video.metadata?.size as number) || 0)}</span>
                        <span className="text-border">|</span>
                        <span>{new Date(video.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="hidden sm:flex sm:items-center sm:gap-2">
                      {video.is_premium ? (
                        <span className="rounded-full bg-purple-500/10 px-2 py-1 text-xs font-medium text-purple-500">
                          Premium
                        </span>
                      ) : null}
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-medium ${
                          video.is_public
                            ? 'bg-emerald-500/10 text-emerald-500'
                            : 'bg-amber-500/10 text-amber-500'
                        }`}
                      >
                        {video.is_public ? 'Published' : 'Draft'}
                      </span>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Video className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <a href={video.url} target="_blank" rel="noopener noreferrer">
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </a>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDelete(video.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}

                {videos.length === 0 && !isLoading ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Video className="mb-4 h-12 w-12 text-muted-foreground/30" />
                    <h3 className="font-medium text-foreground">No videos yet</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Upload your first video to get started
                    </p>
                    <Button className="mt-4 gap-2 rounded-full bg-accent text-accent-foreground" onClick={() => setUploadOpen(true)}>
                      <Plus className="h-4 w-4" />
                      Upload Video
                    </Button>
                  </div>
                ) : null}
              </div>
            )}
          </CardContent>
        </Card>
      </SectionCard>
    </div>
  )
}
