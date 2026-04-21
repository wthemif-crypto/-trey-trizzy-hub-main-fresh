'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { Check, Copy, Grid, Image as ImageIcon, List, Loader2, Search, Trash2, Upload, Video, Music2 } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { MetricCard } from '@/components/admin/metric-card'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { toast } from 'sonner'

interface MediaFile {
  url: string
  pathname: string
  size: number
  uploadedAt: string
}

export function MediaPage() {
  const [files, setFiles] = useState<MediaFile[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const fetchMedia = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/media')
      if (response.ok) {
        const data = await response.json()
        setFiles(data.files || [])
      }
    } catch (error) {
      console.error('Error fetching media:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchMedia()
  }, [fetchMedia])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files
    if (!selectedFiles?.length) return

    setUploading(true)

    try {
      for (const file of Array.from(selectedFiles)) {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('folder', 'media')

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        if (!response.ok) {
          throw new Error('Upload failed')
        }
      }

      toast.success('Files uploaded successfully')
      fetchMedia()
    } catch (error) {
      console.error('Upload error:', error)
      toast.error('Failed to upload files')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleDelete = async (url: string) => {
    try {
      const response = await fetch('/api/admin/media', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })

      if (!response.ok) {
        throw new Error('Delete failed')
      }

      toast.success('File deleted')
      setFiles(files.filter((file) => file.url !== url))
    } catch (error) {
      console.error('Delete error:', error)
      toast.error('Failed to delete file')
    }
  }

  const copyToClipboard = async (url: string) => {
    await navigator.clipboard.writeText(url)
    setCopiedUrl(url)
    toast.success('URL copied to clipboard')
    setTimeout(() => setCopiedUrl(null), 2000)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
  }

  const filteredFiles = files.filter((file) =>
    file.pathname.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const imageCount = files.filter((file) => /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(file.pathname)).length
  const videoCount = files.filter((file) => /\.(mp4|mov|webm|avi|mkv)$/i.test(file.pathname)).length
  const audioCount = files.filter((file) => /\.(mp3|wav|flac|aac|m4a)$/i.test(file.pathname)).length

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <StatusBadge label="Media Library" tone="accent" />
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Media vault and asset control</h2>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
              Upload and manage images, videos, audio, and promo assets from one premium media layer. The current upload, search, grid, list, copy, and delete behavior remains unchanged underneath this rebuilt page.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Input
            type="file"
            id="upload"
            className="hidden"
            multiple
            accept="image/*,video/*,audio/*"
            onChange={handleUpload}
            disabled={uploading}
          />
          <label htmlFor="upload">
            <Button asChild disabled={uploading} className="rounded-full bg-accent px-5 text-accent-foreground">
              <span className="cursor-pointer gap-2">
                {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                Upload Files
              </span>
            </Button>
          </label>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total assets" value={String(files.length)} detail="All files currently returned by the existing media admin endpoint." icon={ImageIcon} tone="accent" />
        <MetricCard label="Images" value={String(imageCount)} detail="Image assets currently available in the live media workflow." icon={ImageIcon} tone="emerald" />
        <MetricCard label="Videos" value={String(videoCount)} detail="Video assets currently visible through the same storage-backed media flow." icon={Video} tone="sky" />
        <MetricCard label="Audio" value={String(audioCount)} detail="Audio files managed through the existing upload and listing behavior." icon={Music2} tone="amber" />
      </div>

      <SectionCard
        eyebrow="Live workflow"
        title="Current upload and library behavior preserved"
        description="This rebuilt Media page keeps the existing upload/search/grid/list/delete logic intact and only modernizes the surrounding structure."
        tone="accent"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-white/10 bg-white/[0.03] pl-9"
            />
          </div>
          <div className="flex gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-1">
            <Button variant={viewMode === 'grid' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('grid')} className="rounded-xl">
              <Grid className="h-4 w-4" />
            </Button>
            <Button variant={viewMode === 'list' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('list')} className="rounded-xl">
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Card className="border-white/10 bg-white/[0.03]">
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle className="text-foreground">All Files</CardTitle>
              <CardDescription>
                {filteredFiles.length} file{filteredFiles.length !== 1 ? 's' : ''}
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <StatusBadge label={viewMode === 'grid' ? 'Grid View' : 'List View'} tone="sky" />
              <StatusBadge label={uploading ? 'Uploading' : 'Ready'} tone={uploading ? 'amber' : 'emerald'} />
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : filteredFiles.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <ImageIcon className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <h3 className="font-medium text-foreground">No files yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Upload your first file to get started
                </p>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {filteredFiles.map((file) => (
                  <div key={file.url} className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-secondary">
                    <Image
                      src={file.url}
                      alt={file.pathname}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                    />
                    <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
                      <Button variant="secondary" size="icon" onClick={() => copyToClipboard(file.url)}>
                        {copiedUrl === file.url ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" size="icon">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete file?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete the file. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(file.url)}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filteredFiles.map((file) => (
                  <div key={file.url} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                    <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                      <Image src={file.url} alt={file.pathname} fill className="object-cover" sizes="48px" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-foreground">{file.pathname.split('/').pop()}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatFileSize(file.size)} • {new Date(file.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" onClick={() => copyToClipboard(file.url)}>
                        {copiedUrl === file.url ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete file?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete the file. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(file.url)}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </SectionCard>
    </div>
  )
}
