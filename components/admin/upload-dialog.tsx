'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, Loader2, CheckCircle, AlertCircle, Link2, Youtube, Music2 } from 'lucide-react'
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'

interface UploadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  type: 'video' | 'photo' | 'music'
  onSuccess?: () => void
}

type UploadStatus = 'idle' | 'uploading' | 'processing' | 'success' | 'error'
type SourceType = 'upload' | 'youtube' | 'soundcloud' | 'spotify' | 'link'

export function UploadDialog({ open, onOpenChange, type, onSuccess }: UploadDialogProps) {
  const [sourceType, setSourceType] = useState<SourceType>('upload')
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
    externalUrl: '',
    accessLevel: 'public' as 'public' | 'members' | 'premium',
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

  // Detect platform from URL
  const detectPlatform = (url: string): SourceType => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube'
    if (url.includes('soundcloud.com')) return 'soundcloud'
    if (url.includes('spotify.com')) return 'spotify'
    return 'link'
  }

  // Extract video/track ID for embeds
  const getEmbedInfo = (url: string) => {
    // YouTube
    const youtubeMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
    if (youtubeMatch) {
      return { platform: 'youtube', id: youtubeMatch[1] }
    }
    // SoundCloud - just return the URL
    if (url.includes('soundcloud.com')) {
      return { platform: 'soundcloud', id: url }
    }
    // Spotify
    const spotifyMatch = url.match(/spotify\.com\/(track|album|playlist)\/([a-zA-Z0-9]+)/)
    if (spotifyMatch) {
      return { platform: 'spotify', type: spotifyMatch[1], id: spotifyMatch[2] }
    }
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate based on source type
    if (sourceType === 'upload' && !file) {
      setError('Please select a file to upload')
      return
    }
    if (sourceType !== 'upload' && !formData.externalUrl) {
      setError('Please enter a valid URL')
      return
    }

    setStatus('uploading')
    setError(null)
    setProgress(0)

    try {
      let mediaUrl = formData.externalUrl
      let fileUrl = null
      let finalSourceType = sourceType

      // Handle file upload
      if (sourceType === 'upload' && file) {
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
        mediaUrl = uploadData.url
        fileUrl = uploadData.url
        setProgress(50)
      } else {
        // Detect platform from URL
        finalSourceType = detectPlatform(formData.externalUrl)
        setProgress(25)
      }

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
          url: mediaUrl,
          thumbnail_url: thumbnailUrl,
          is_premium: formData.accessLevel === 'premium',
          is_public: formData.isPublic,
          metadata: sourceType === 'upload' && file ? {
            originalFilename: file.name,
            size: file.size,
            contentType: file.type,
          } : {
            embedInfo: getEmbedInfo(formData.externalUrl),
          },
          media_source_type: finalSourceType,
          media_url: mediaUrl,
          access_level: formData.accessLevel,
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
    setSourceType('upload')
    setStatus('idle')
    setProgress(0)
    setError(null)
    setFormData({
      title: '',
      description: '',
      isPremium: false,
      isPublic: true,
      externalUrl: '',
      accessLevel: 'public',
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

  // Get available source options based on content type
  const getSourceOptions = () => {
    if (type === 'video') {
      return [
        { value: 'upload', label: 'Upload File', icon: Upload },
        { value: 'youtube', label: 'YouTube Link', icon: Youtube },
        { value: 'link', label: 'External Link', icon: Link2 },
      ]
    }
    if (type === 'music') {
      return [
        { value: 'upload', label: 'Upload File', icon: Upload },
        { value: 'soundcloud', label: 'SoundCloud', icon: Music2 },
        { value: 'spotify', label: 'Spotify', icon: Music2 },
        { value: 'link', label: 'External Link', icon: Link2 },
      ]
    }
    return [
      { value: 'upload', label: 'Upload File', icon: Upload },
      { value: 'link', label: 'External Link', icon: Link2 },
    ]
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add {typeLabels[type]}</DialogTitle>
          <DialogDescription>
            Upload a file or add a link to external content
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Source Type Tabs */}
          <Tabs value={sourceType} onValueChange={(v) => setSourceType(v as SourceType)} className="w-full">
            <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${getSourceOptions().length}, 1fr)` }}>
              {getSourceOptions().map((option) => (
                <TabsTrigger key={option.value} value={option.value} className="gap-2">
                  <option.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{option.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Upload Tab */}
            <TabsContent value="upload" className="mt-4">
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
            </TabsContent>

            {/* YouTube Tab */}
            <TabsContent value="youtube" className="mt-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="youtube-url">YouTube URL</Label>
                <Input
                  id="youtube-url"
                  value={formData.externalUrl}
                  onChange={(e) => setFormData({ ...formData, externalUrl: e.target.value })}
                  placeholder="https://youtube.com/watch?v=..."
                  disabled={status !== 'idle'}
                />
                <p className="text-xs text-muted-foreground">
                  Paste a YouTube video URL to embed
                </p>
              </div>
            </TabsContent>

            {/* SoundCloud Tab */}
            <TabsContent value="soundcloud" className="mt-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="soundcloud-url">SoundCloud URL</Label>
                <Input
                  id="soundcloud-url"
                  value={formData.externalUrl}
                  onChange={(e) => setFormData({ ...formData, externalUrl: e.target.value })}
                  placeholder="https://soundcloud.com/artist/track"
                  disabled={status !== 'idle'}
                />
                <p className="text-xs text-muted-foreground">
                  Paste a SoundCloud track or playlist URL
                </p>
              </div>
            </TabsContent>

            {/* Spotify Tab */}
            <TabsContent value="spotify" className="mt-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="spotify-url">Spotify URL</Label>
                <Input
                  id="spotify-url"
                  value={formData.externalUrl}
                  onChange={(e) => setFormData({ ...formData, externalUrl: e.target.value })}
                  placeholder="https://open.spotify.com/track/..."
                  disabled={status !== 'idle'}
                />
                <p className="text-xs text-muted-foreground">
                  Paste a Spotify track, album, or playlist URL
                </p>
              </div>
            </TabsContent>

            {/* Generic Link Tab */}
            <TabsContent value="link" className="mt-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="external-url">External URL</Label>
                <Input
                  id="external-url"
                  value={formData.externalUrl}
                  onChange={(e) => setFormData({ ...formData, externalUrl: e.target.value })}
                  placeholder="https://..."
                  disabled={status !== 'idle'}
                />
                <p className="text-xs text-muted-foreground">
                  Link to any external {type} content
                </p>
              </div>
            </TabsContent>
          </Tabs>

          {/* Thumbnail Upload (for videos and music) */}
          {(type === 'video' || type === 'music') && (sourceType === 'upload' ? file : formData.externalUrl) && (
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

          {/* Access Level */}
          <div className="space-y-2">
            <Label>Access Level</Label>
            <Select
              value={formData.accessLevel}
              onValueChange={(value: 'public' | 'members' | 'premium') => setFormData({ ...formData, accessLevel: value })}
              disabled={status !== 'idle'}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public - Anyone can view</SelectItem>
                <SelectItem value="members">Members Only - Logged in users</SelectItem>
                <SelectItem value="premium">Premium - Premium members only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Publish Toggle */}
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

          {/* Progress/Status */}
          {status !== 'idle' && (
            <div className="rounded-lg border border-border p-4">
              {status === 'uploading' && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">{sourceType === 'upload' ? 'Uploading...' : 'Processing...'}</span>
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
                  <span className="text-sm">Saving...</span>
                </div>
              )}
              {status === 'success' && (
                <div className="flex items-center gap-2 text-emerald-500">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Content added successfully!</span>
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
              disabled={
                (!file && sourceType === 'upload') || 
                (!formData.externalUrl && sourceType !== 'upload') ||
                !formData.title || 
                status !== 'idle'
              }
            >
              Add {typeLabels[type]}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
