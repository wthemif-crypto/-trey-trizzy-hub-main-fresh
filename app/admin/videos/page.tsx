'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Video, MoreHorizontal, Pencil, Trash2, Star, Eye, EyeOff, Loader2, Lock } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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

export default function VideosAdmin() {
  const router = useRouter()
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

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Videos</h2>
          <p className="text-muted-foreground">Manage your video content</p>
        </div>
        <Button className="gap-2" onClick={() => setUploadOpen(true)}>
          <Plus className="h-4 w-4" />
          Upload Video
        </Button>
      </div>

      {/* Upload Dialog */}
      <UploadDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        type="video"
        onSuccess={fetchVideos}
      />

      {/* Videos List */}
      <Card>
        <CardHeader>
          <CardTitle>All Videos</CardTitle>
          <CardDescription>
            {videos?.length || 0} video{videos?.length !== 1 ? 's' : ''} total
          </CardDescription>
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
                  {/* Thumbnail */}
                  <div className="flex h-16 w-24 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg bg-secondary">
                    {video.thumbnail_url ? (
                      <img
                        src={video.thumbnail_url}
                        alt={video.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Video className="h-6 w-6 text-muted-foreground" />
                    )}
                  </div>
                  
                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate font-medium">{video.title}</h3>
                      {video.is_premium && (
                        <Lock className="h-4 w-4 text-accent" />
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <span>{formatFileSize((video.metadata?.size as number) || 0)}</span>
                      <span className="text-border">|</span>
                      <span>{new Date(video.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Visibility Badge */}
                  <div className="hidden sm:flex sm:items-center sm:gap-2">
                    {video.is_premium && (
                      <span className="rounded-full bg-purple-500/10 px-2 py-1 text-xs font-medium text-purple-500">
                        Premium
                      </span>
                    )}
                    <span className={`rounded-full px-2 py-1 text-xs font-medium ${
                      video.is_public 
                        ? 'bg-emerald-500/10 text-emerald-500' 
                        : 'bg-amber-500/10 text-amber-500'
                    }`}>
                      {video.is_public ? 'Published' : 'Draft'}
                    </span>
                  </div>

                  {/* Actions */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-5 w-5" />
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
              
              {videos.length === 0 && !isLoading && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Video className="mb-4 h-12 w-12 text-muted-foreground/30" />
                  <h3 className="font-medium">No videos yet</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Upload your first video to get started
                  </p>
                  <Button className="mt-4 gap-2" onClick={() => setUploadOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Upload Video
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
