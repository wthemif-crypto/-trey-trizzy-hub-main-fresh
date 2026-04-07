import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { videos, formatDuration } from '@/lib/data'
import { Plus, Video, MoreHorizontal, Pencil, Trash2, Star, Eye, EyeOff } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function VideosAdmin() {
  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Videos</h2>
          <p className="text-muted-foreground">Manage your video content</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Upload Video
        </Button>
      </div>

      {/* Videos List */}
      <Card>
        <CardHeader>
          <CardTitle>All Videos</CardTitle>
          <CardDescription>
            {videos.length} video{videos.length !== 1 ? 's' : ''} total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {videos.map((video) => (
              <div key={video.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                {/* Thumbnail Placeholder */}
                <div className="flex h-16 w-24 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
                  <Video className="h-6 w-6 text-muted-foreground" />
                </div>
                
                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-medium">{video.title}</h3>
                    {video.isFeatured && (
                      <Star className="h-4 w-4 fill-accent text-accent" />
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="capitalize">{video.type.replace('_', ' ')}</span>
                    <span className="text-border">|</span>
                    <span>{formatDuration(video.duration)}</span>
                    <span className="text-border">|</span>
                    <span>{video.releaseDate.toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Visibility Badge */}
                <div className="hidden sm:flex sm:items-center sm:gap-2">
                  {video.isMembersOnly && (
                    <span className="rounded-full bg-purple-500/10 px-2 py-1 text-xs font-medium text-purple-500">
                      Members Only
                    </span>
                  )}
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${
                    video.isPublic 
                      ? 'bg-emerald-500/10 text-emerald-500' 
                      : 'bg-amber-500/10 text-amber-500'
                  }`}>
                    {video.isPublic ? 'Published' : 'Draft'}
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
                    <DropdownMenuItem>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Star className="mr-2 h-4 w-4" />
                      {video.isFeatured ? 'Unfeature' : 'Feature'}
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      {video.isPublic ? (
                        <>
                          <EyeOff className="mr-2 h-4 w-4" />
                          Unpublish
                        </>
                      ) : (
                        <>
                          <Eye className="mr-2 h-4 w-4" />
                          Publish
                        </>
                      )}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
            
            {videos.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Video className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <h3 className="font-medium">No videos yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Upload your first video to get started
                </p>
                <Button className="mt-4 gap-2">
                  <Plus className="h-4 w-4" />
                  Upload Video
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
