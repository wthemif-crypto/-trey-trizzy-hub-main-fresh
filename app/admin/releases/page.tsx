import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { Plus, Music, MoreHorizontal, Pencil, Trash2, Star, ExternalLink } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DeleteReleaseButton } from '@/components/admin/delete-release-button'

export default async function ReleasesAdmin() {
  const supabase = await createClient()
  
  const { data: releases } = await supabase
    .from('releases')
    .select('*, tracks(*)')
    .order('release_date', { ascending: false })

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Releases</h2>
          <p className="text-muted-foreground">Manage your music releases</p>
        </div>
        <Link href="/admin/releases/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Release
          </Button>
        </Link>
      </div>

      {/* Releases List */}
      <Card>
        <CardHeader>
          <CardTitle>All Releases</CardTitle>
          <CardDescription>
            {releases?.length || 0} release{releases?.length !== 1 ? 's' : ''} total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {releases?.map((release) => (
              <div key={release.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                {/* Cover Art */}
                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                  {release.cover_art_url ? (
                    <Image
                      src={release.cover_art_url}
                      alt={release.title}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Music className="h-6 w-6 text-muted-foreground" />
                    </div>
                  )}
                </div>
                
                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-medium">{release.title}</h3>
                    {release.is_featured && (
                      <Star className="h-4 w-4 fill-accent text-accent" />
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="capitalize">{release.type}</span>
                    <span className="text-border">|</span>
                    <span>{release.tracks?.length || 0} track{release.tracks?.length !== 1 ? 's' : ''}</span>
                    <span className="text-border">|</span>
                    <span>{new Date(release.release_date).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="hidden sm:block">
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${
                    release.is_public 
                      ? 'bg-emerald-500/10 text-emerald-500' 
                      : 'bg-amber-500/10 text-amber-500'
                  }`}>
                    {release.is_public ? 'Published' : 'Draft'}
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
                      <Link href={`/admin/releases/${release.id}`}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/listen/${release.id}`} target="_blank">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View on Site
                      </Link>
                    </DropdownMenuItem>
                    <DeleteReleaseButton releaseId={release.id} releaseTitle={release.title} />
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
            
            {(!releases || releases.length === 0) && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Music className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <h3 className="font-medium">No releases yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add your first release to get started
                </p>
                <Link href="/admin/releases/new">
                  <Button className="mt-4 gap-2">
                    <Plus className="h-4 w-4" />
                    Add Release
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
