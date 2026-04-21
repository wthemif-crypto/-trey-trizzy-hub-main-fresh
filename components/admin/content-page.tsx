import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ExternalLink, FileText, Pencil, Plus, Star } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DeletePostButton } from '@/components/admin/delete-post-button'
import { LivePreviewCard } from '@/components/admin/live-preview-card'
import { LockedFieldCard } from '@/components/admin/locked-field-card'
import { SectionCard } from '@/components/admin/section-card'
import { StatusBadge } from '@/components/admin/status-badge'
import { getAdminSession } from '@/lib/admin-auth'
import { createClient } from '@/lib/supabase/server'

type PostRecord = {
  id: string
  title: string
  slug: string
  category: string | null
  published_at: string | null
  is_published: boolean | null
  is_featured: boolean | null
}

export async function ContentPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  const supabase = await createClient()

  const { data: posts } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })

  const postList = (posts ?? []) as PostRecord[]
  const publishedCount = postList.filter((post) => post.is_published).length
  const draftCount = postList.length - publishedCount

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <StatusBadge label="Site Content" tone="accent" />
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">Safe editing for public-facing copy</h2>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
              Trey can review what is live, what is still draft, and which content zones are safe to update. The current posts list, create flow, edit flow, and delete behavior remain intact inside this rebuilt Content shell.
            </p>
          </div>
        </div>
        <Link href="/admin/posts/new">
          <Button className="gap-2 rounded-full bg-accent px-5 text-accent-foreground">
            <Plus className="h-4 w-4" />
            Write Post
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <SectionCard eyebrow="Editable content" title="Safe update zones" description="These are the areas that can be updated over time without risking the site structure." tone="accent">
          <div className="grid gap-3">
            {['Homepage welcome text', 'Featured release description', 'Promo campaign copy', 'Selected homepage messaging'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm font-semibold text-foreground">{item}</p>
                <p className="mt-2 text-sm text-muted-foreground">Draft/live indicators and revision history can layer into this zone later without disturbing the current posts flow.</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard eyebrow="Protected content" title="Locked structural fields" description="These remain intentionally protected so Trey can change messaging safely without breaking fragile site behavior." tone="rose">
          <div className="grid gap-3">
            <LockedFieldCard label="Login button text" value="Protected system copy" reason="This text is tied to the existing authentication flow and should stay stable." />
            <LockedFieldCard label="Navigation tab names" value="Protected structure labels" reason="These labels are structural and should not be casually edited from a content panel." />
            <LockedFieldCard label="Pulled platform data" value="Apple Music / streaming data" reason="This content comes from integrations or release records instead of freeform text editing." />
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.28fr_0.72fr]">
        <SectionCard
          eyebrow="Posts"
          title="Live posts workflow"
          description="This is the current working posts list, preserved inside the rebuilt Content UI. Create, edit, view, and delete paths still route through the existing posts workflows."
          tone="accent"
        >
          <Card className="border-white/10 bg-white/[0.03]">
            <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <CardTitle className="text-foreground">All Posts</CardTitle>
                <CardDescription>
                  {postList.length} post{postList.length !== 1 ? 's' : ''} total
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <StatusBadge label={`${publishedCount} Published`} tone="emerald" />
                <StatusBadge label={`${draftCount} Draft`} tone="amber" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-border">
                {postList.map((post) => (
                  <div key={post.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate font-medium text-foreground">{post.title}</h3>
                        {post.is_featured ? <Star className="h-4 w-4 fill-accent text-accent" /> : null}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <span className="capitalize">{post.category?.replace('_', ' ') || 'Post'}</span>
                        <span className="text-border">|</span>
                        <span>{post.published_at ? new Date(post.published_at).toLocaleDateString() : 'Draft'}</span>
                      </div>
                    </div>

                    <div className="hidden sm:block">
                      <StatusBadge label={post.is_published ? 'Published' : 'Draft'} tone={post.is_published ? 'emerald' : 'amber'} />
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Pencil className="h-4 w-4" />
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
                        {post.is_published ? (
                          <DropdownMenuItem asChild>
                            <Link href={`/stories/${post.slug}`} target="_blank">
                              <ExternalLink className="mr-2 h-4 w-4" />
                              View on Site
                            </Link>
                          </DropdownMenuItem>
                        ) : null}
                        <DeletePostButton postId={post.id} postTitle={post.title} />
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}

                {postList.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <FileText className="mb-4 h-12 w-12 text-muted-foreground/30" />
                    <h3 className="font-medium text-foreground">No posts yet</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Write your first post to get started
                    </p>
                    <Link href="/admin/posts/new">
                      <Button className="mt-4 gap-2 rounded-full bg-accent text-accent-foreground">
                        <Plus className="h-4 w-4" />
                        Write Post
                      </Button>
                    </Link>
                  </div>
                ) : null}
              </div>
            </CardContent>
          </Card>
        </SectionCard>

        <div className="space-y-6">
          <LivePreviewCard title="What fans are seeing live" description="Use this area to review homepage-facing copy blocks before they are wired to live previews." status="Preview">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Homepage live preview shell</p>
              <p className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">Hero messaging preview</p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">This section updates your homepage messaging. Changes go live after you save and apply in a later connected phase.</p>
            </div>
          </LivePreviewCard>

          <SectionCard eyebrow="Workflow retained" title="Current post actions preserved" description="The rebuilt Content page is only wrapping the live posts workflow, not changing how it works." tone="sky">
            <div className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>1. New post creation still begins at `/admin/posts/new`.</p>
              <p>2. Existing post editing still uses `/admin/posts/[id]`.</p>
              <p>3. Delete actions still use the current admin API route and refresh behavior.</p>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}
