import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { Plus, Video, MoreHorizontal, Pencil, Trash2, Star, ExternalLink } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DeleteVideoButton } from '@/components/admin/delete-video-button'

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export default async function VideosAdmin() {
  const supabase = await createClient()
  
  const { data: videos } = await supabase
    .from('videos')
    .select('*')
    .order('release_date', { ascending: false })

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Videos</h2>
          <p className="text-muted-foreground">Manage your video content</p>
        </div>
        <Link href="/admin/videos/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Video
          </Button>
        </Link>
      </div>

      {/* Videos List */}
      <Card>
        <CardHeader>
          <CardTitle>All Videos</CardTitle>
          <CardDescription>
            {videos?.length || 0} video{videos?.length !== 1 ? 's' : ''} total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {videos?.map((video) => (
              <div key={video.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                {/* Thumbnail */}
                <div className="relative h-16 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                  {video.thumbnail_url ? (
                    <Image
                      src={video.thumbnail_url}
                      alt={video.title}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Video className="h-6 w-6 text-muted-foreground" />
                    </div>
                  )}
                </div>
                
                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-medium">{video.title}</h3>
                    {video.is_featured && (
                      <Star className="h-4 w-4 fill-accent text-accent" />
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="capitalize">{video.type?.replace('_', ' ') || 'Video'}</span>
                    {video.duration > 0 && (
                      <>
                        <span className="text-border">|</span>
                        <span>{formatDuration(video.duration)}</span>
                      </>
                    )}
                    <span className="text-border">|</span>
                    <span>{new Date(video.release_date).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Visibility Badge */}
                <div className="hidden sm:flex sm:items-center sm:gap-2">
                  {video.is_members_only && (
                    <span className="rounded-full bg-purple-500/10 px-2 py-1 text-xs font-medium text-purple-500">
                      Members Only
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
                      <Link href={`/admin/videos/${video.id}`}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </Link>
                    </DropdownMenuItem>
                    {video.youtube_url && (
                      <DropdownMenuItem asChild>
                        <a href={video.youtube_url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View on YouTube
                        </a>
                      </DropdownMenuItem>
                    )}
                    <DeleteVideoButton videoId={video.id} videoTitle={video.title} />
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
            
            {(!videos || videos.length === 0) && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Video className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <h3 className="font-medium">No videos yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add your first video to get started
                </p>
                <Link href="/admin/videos/new">
                  <Button className="mt-4 gap-2">
                    <Plus className="h-4 w-4" />
                    Add Video
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
