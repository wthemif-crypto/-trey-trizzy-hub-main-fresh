'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Image as ImageIcon, MoreHorizontal, Trash2, Eye, Lock, Loader2 } from 'lucide-react'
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

export default function GalleryAdmin() {
  const [photos, setPhotos] = useState<ContentItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [uploadOpen, setUploadOpen] = useState(false)

  const fetchPhotos = async () => {
    try {
      const response = await fetch('/api/content?type=photo')
      const data = await response.json()
      setPhotos(data.content || [])
    } catch (error) {
      console.error('Failed to fetch photos:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchPhotos()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this photo?')) return

    try {
      await fetch(`/api/content?id=${id}`, { method: 'DELETE' })
      fetchPhotos()
    } catch (error) {
      console.error('Failed to delete photo:', error)
    }
  }

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Gallery</h2>
          <p className="text-muted-foreground">Manage your photo gallery</p>
        </div>
        <Button className="gap-2" onClick={() => setUploadOpen(true)}>
          <Plus className="h-4 w-4" />
          Upload Photo
        </Button>
      </div>

      {/* Upload Dialog */}
      <UploadDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        type="photo"
        onSuccess={fetchPhotos}
      />

      {/* Photos Grid */}
      <Card>
        <CardHeader>
          <CardTitle>All Photos</CardTitle>
          <CardDescription>
            {photos.length} photo{photos.length !== 1 ? 's' : ''} total
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : photos.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="group relative aspect-square overflow-hidden rounded-lg bg-secondary"
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  
                  {/* Badges */}
                  <div className="absolute right-2 top-2 flex gap-1">
                    {photo.is_premium && (
                      <span className="rounded-full bg-purple-500/90 p-1.5">
                        <Lock className="h-3 w-3 text-white" />
                      </span>
                    )}
                    {!photo.is_public && (
                      <span className="rounded-full bg-amber-500/90 px-2 py-0.5 text-xs font-medium text-white">
                        Draft
                      </span>
                    )}
                  </div>
                  
                  {/* Info & Actions */}
                  <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="flex items-end justify-between">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">
                          {photo.title}
                        </p>
                        <p className="text-xs text-white/70">
                          {new Date(photo.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-white">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <a href={photo.url} target="_blank" rel="noopener noreferrer">
                              <Eye className="mr-2 h-4 w-4" />
                              View Full Size
                            </a>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(photo.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <ImageIcon className="mb-4 h-12 w-12 text-muted-foreground/30" />
              <h3 className="font-medium">No photos yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Upload your first photo to get started
              </p>
              <Button className="mt-4 gap-2" onClick={() => setUploadOpen(true)}>
                <Plus className="h-4 w-4" />
                Upload Photo
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
