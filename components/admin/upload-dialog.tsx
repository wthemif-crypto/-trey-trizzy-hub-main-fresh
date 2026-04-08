'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface UploadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  type: 'video' | 'photo' | 'music'
  onSuccess?: () => void
}

type UploadStatus = 'idle' | 'uploading' | 'processing' | 'success' | 'error'

export function UploadDialog({ open, onOpenChange, type, onSuccess }: UploadDialogProps) {
  const [file, setFile] = useState<File | null>(null)
  const [thumbnail, setThumbnail] = useState<File | null>(null)
  const [status, setStatus] = useState<UploadStatus>('idle')
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    isPremium: false,
    isPublic: true,
  })

  const acceptedTypes = {
    video: { 'video/*': ['.mp4', '.mov', '.webm', '.avi'] },
    photo: { 'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.webp'] },
    music: { 'audio/*': ['.mp3', '.wav', '.flac', '.aac', '.m4a'] },
  }

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0])
      // Auto-fill title from filename
      const filename = acceptedFiles[0].name.replace(/\.[^/.]+$/, '')
      setFormData(prev => ({ ...prev, title: filename }))
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedTypes[type],
    maxFiles: 1,
    multiple: false,
  })

  const handleThumbnailDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setThumbnail(acceptedFiles[0])
    }
  }, [])

  const thumbnailDropzone = useDropzone({
    onDrop: handleThumbnailDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
    multiple: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return

    setStatus('uploading')
    setError(null)
    setProgress(0)

    try {
      // Upload main file
      const fileFormData = new FormData()
      fileFormData.append('file', file)
      fileFormData.append('folder', type + 's')

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: fileFormData,
      })

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload file')
      }

      const uploadData = await uploadResponse.json()
      setProgress(50)

      // Upload thumbnail if provided
      let thumbnailUrl = null
      if (thumbnail) {
        const thumbFormData = new FormData()
        thumbFormData.append('file', thumbnail)
        thumbFormData.append('folder', 'thumbnails')

        const thumbResponse = await fetch('/api/upload', {
          method: 'POST',
          body: thumbFormData,
        })

        if (thumbResponse.ok) {
          const thumbData = await thumbResponse.json()
          thumbnailUrl = thumbData.url
        }
      }
      setProgress(75)

      setStatus('processing')

      // Create content record
      const contentResponse = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          type,
          url: uploadData.url,
          thumbnail_url: thumbnailUrl,
          is_premium: formData.isPremium,
          is_public: formData.isPublic,
          metadata: {
            originalFilename: file.name,
            size: file.size,
            contentType: file.type,
          },
        }),
      })

      if (!contentResponse.ok) {
        throw new Error('Failed to create content record')
      }

      setProgress(100)
      setStatus('success')

      // Reset form after short delay
      setTimeout(() => {
        resetForm()
        onOpenChange(false)
        onSuccess?.()
      }, 1500)
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Upload failed')
    }
  }

  const resetForm = () => {
    setFile(null)
    setThumbnail(null)
    setStatus('idle')
    setProgress(0)
    setError(null)
    setFormData({
      title: '',
      description: '',
      isPremium: false,
      isPublic: true,
    })
  }

  const typeLabels = {
    video: 'Video',
    photo: 'Photo',
    music: 'Music',
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Upload {typeLabels[type]}</DialogTitle>
          <DialogDescription>
            Add a new {type} to your content library
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* File Upload Zone */}
          {!file ? (
            <div
              {...getRootProps()}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors ${
                isDragActive
                  ? 'border-accent bg-accent/5'
                  : 'border-border hover:border-accent/50'
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="mb-4 h-10 w-10 text-muted-foreground" />
              <p className="text-center text-sm text-muted-foreground">
                {isDragActive
                  ? `Drop your ${type} here...`
                  : `Drag and drop your ${type}, or click to browse`}
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-4 rounded-lg border border-border p-4">
              <div className="flex-1 min-w-0">
                <p className="truncate font-medium">{file.name}</p>
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(file.size)}
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setFile(null)}
                disabled={status !== 'idle'}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          )}

          {/* Thumbnail Upload (for videos and music) */}
          {(type === 'video' || type === 'music') && file && (
            <div className="space-y-2">
              <Label>Thumbnail (optional)</Label>
              {!thumbnail ? (
                <div
                  {...thumbnailDropzone.getRootProps()}
                  className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-border p-4 transition-colors hover:border-accent/50"
                >
                  <input {...thumbnailDropzone.getInputProps()} />
                  <p className="text-sm text-muted-foreground">
                    Add a thumbnail image
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-4 rounded-lg border border-border p-3">
                  <p className="flex-1 truncate text-sm">{thumbnail.name}</p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setThumbnail(null)}
                    disabled={status !== 'idle'}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder={`Enter ${type} title`}
              required
              disabled={status !== 'idle'}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description (optional)</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder={`Describe this ${type}...`}
              rows={3}
              disabled={status !== 'idle'}
            />
          </div>

          {/* Options */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Switch
                id="premium"
                checked={formData.isPremium}
                onCheckedChange={(checked) => setFormData({ ...formData, isPremium: checked })}
                disabled={status !== 'idle'}
              />
              <Label htmlFor="premium" className="cursor-pointer">
                Premium content (members only)
              </Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                id="public"
                checked={formData.isPublic}
                onCheckedChange={(checked) => setFormData({ ...formData, isPublic: checked })}
                disabled={status !== 'idle'}
              />
              <Label htmlFor="public" className="cursor-pointer">
                Publish immediately
              </Label>
            </div>
          </div>

          {/* Progress/Status */}
          {status !== 'idle' && (
            <div className="rounded-lg border border-border p-4">
              {status === 'uploading' && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">Uploading...</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full bg-accent transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
              {status === 'processing' && (
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Processing...</span>
                </div>
              )}
              {status === 'success' && (
                <div className="flex items-center gap-2 text-emerald-500">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Upload complete!</span>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm">{error}</span>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={status === 'uploading' || status === 'processing'}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!file || !formData.title || status !== 'idle'}
            >
              Upload {typeLabels[type]}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
