import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { Plus, FileText, MoreHorizontal, Pencil, Trash2, Star, ExternalLink } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DeletePostButton } from '@/components/admin/delete-post-button'

export default async function PostsAdmin() {
  const supabase = await createClient()
  
  const { data: posts } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Posts</h2>
          <p className="text-muted-foreground">Manage your blog posts</p>
        </div>
        <Link href="/admin/posts/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Write Post
          </Button>
        </Link>
      </div>

      {/* Posts List */}
      <Card>
        <CardHeader>
          <CardTitle>All Posts</CardTitle>
          <CardDescription>
            {posts?.length || 0} post{posts?.length !== 1 ? 's' : ''} total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {posts?.map((post) => (
              <div key={post.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                {/* Icon */}
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                </div>
                
                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-medium">{post.title}</h3>
                    {post.is_featured && (
                      <Star className="h-4 w-4 fill-accent text-accent" />
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="capitalize">{post.category?.replace('_', ' ') || 'Post'}</span>
                    <span className="text-border">|</span>
                    <span>
                      {post.published_at 
                        ? new Date(post.published_at).toLocaleDateString()
                        : 'Draft'
                      }
                    </span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="hidden sm:block">
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${
                    post.is_published 
                      ? 'bg-emerald-500/10 text-emerald-500' 
                      : 'bg-amber-500/10 text-amber-500'
                  }`}>
                    {post.is_published ? 'Published' : 'Draft'}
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
                      <Link href={`/admin/posts/${post.id}`}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </Link>
                    </DropdownMenuItem>
                    {post.is_published && (
                      <DropdownMenuItem asChild>
                        <Link href={`/stories/${post.slug}`} target="_blank">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View on Site
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DeletePostButton postId={post.id} postTitle={post.title} />
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
            
            {(!posts || posts.length === 0) && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <FileText className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <h3 className="font-medium">No posts yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Write your first post to get started
                </p>
                <Link href="/admin/posts/new">
                  <Button className="mt-4 gap-2">
                    <Plus className="h-4 w-4" />
                    Write Post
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
