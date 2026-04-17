import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import {
  Disc3,
  Video,
  FileText,
  Music,
  TrendingUp,
  Users,
  Clock,
  Calendar,
  Plus,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MessagesPanel } from '@/components/admin/messages-panel'
import { FanMailPanel } from '@/components/admin/fan-mail-panel'
import { FanPostsManager } from '@/components/admin/fan-posts-manager'
import { getAdminSession } from '@/lib/admin-auth'
import { createClient } from '@/lib/supabase/server'
import { posts as staticPosts, releases as staticReleases, tracks as staticTracks, videos as staticVideos, RELEASE_COVER_ART } from '@/lib/data'

const quickActions = [
  { label: 'Add Release', href: '/admin/releases/new', icon: Disc3 },
  { label: 'Upload Video', href: '/admin/videos/new', icon: Video },
  { label: 'Write Post', href: '/admin/posts/new', icon: FileText },
  { label: 'Add Show', href: '/admin/shows/new', icon: Calendar },
]

type RecentRelease = {
  id: string
  title: string
  type: string
  release_date: string
  cover_art_url: string | null
}

type RecentPost = {
  id: string
  title: string
  category: string | null
  published_at: string | null
}

export default async function AdminDashboard() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  const supabase = await createClient()

  const [
    releaseCountResult,
    postCountResult,
    musicCountResult,
    videoCountResult,
    recentReleasesResult,
    recentPostsResult,
  ] = await Promise.all([
    supabase.from('releases').select('id', { count: 'exact', head: true }),
    supabase.from('posts').select('id', { count: 'exact', head: true }),
    supabase.from('content').select('id', { count: 'exact', head: true }).eq('type', 'music'),
    supabase.from('content').select('id', { count: 'exact', head: true }).eq('type', 'video'),
    supabase
      .from('releases')
      .select('id, title, type, release_date, cover_art_url')
      .order('release_date', { ascending: false })
      .limit(4),
    supabase
      .from('posts')
      .select('id, title, category, published_at')
      .order('created_at', { ascending: false })
      .limit(4),
  ])

  const recentReleases: RecentRelease[] =
    recentReleasesResult.data ??
    staticReleases.slice(0, 4).map((release) => ({
      id: release.id,
      title: release.title,
      type: release.type,
      release_date: release.releaseDate.toISOString(),
      cover_art_url: release.coverArtUrl ?? null,
    }))

  const recentPosts: RecentPost[] =
    recentPostsResult.data ??
    staticPosts.slice(0, 4).map((post) => ({
      id: post.id,
      title: post.title,
      category: post.category,
      published_at: post.publishedAt.toISOString(),
    }))

  const stats = [
    {
      title: 'Releases',
      value: String(releaseCountResult.count ?? staticReleases.length),
      description: 'Total releases',
      icon: Disc3,
      href: '/admin/releases',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Tracks',
      value: String(musicCountResult.count ?? staticTracks.length),
      description: 'Total tracks',
      icon: Music,
      href: '/admin/releases',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Videos',
      value: String(videoCountResult.count ?? staticVideos.length),
      description: 'Total videos',
      icon: Video,
      href: '/admin/videos',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Posts',
      value: String(postCountResult.count ?? staticPosts.length),
      description: 'Blog posts',
      icon: FileText,
      href: '/admin/posts',
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
    },
  ]

  return (
    <div className="space-y-8 pb-20 md:pb-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Welcome back, {session.username}</h2>
        <p className="text-muted-foreground">
          Here is an overview of your artist hub.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link key={stat.title} href={stat.href}>
              <Card className="transition-all hover:border-border hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      <div>
        <h3 className="mb-4 text-lg font-semibold">Quick Actions</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-all hover:border-accent hover:bg-secondary"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <span className="font-medium">{action.label}</span>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Disc3 className="h-5 w-5" />
              Recent Releases
            </CardTitle>
            <CardDescription>Your latest music releases</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReleases.map((release) => {
                const coverArt = release.cover_art_url || RELEASE_COVER_ART[release.id]

                return (
                  <Link
                    key={release.id}
                    href={`/admin/releases/${release.id}`}
                    className="flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-secondary"
                  >
                    <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-secondary">
                      {coverArt ? (
                        <Image src={coverArt} alt={release.title} fill className="object-cover" sizes="48px" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Music className="h-5 w-5 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{release.title}</p>
                      <p className="text-sm text-muted-foreground capitalize">{release.type}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(release.release_date).toLocaleDateString()}
                    </span>
                  </Link>
                )
              })}
              {recentReleases.length === 0 && (
                <Link
                  href="/admin/releases/new"
                  className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-6 text-center transition-colors hover:bg-secondary"
                >
                  <Plus className="mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Add your first release</p>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Recent Posts
            </CardTitle>
            <CardDescription>Your latest blog posts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/admin/posts/${post.id}`}
                  className="flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-secondary"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{post.title}</p>
                    <p className="text-sm capitalize text-muted-foreground">
                      {post.category?.replace('_', ' ') || 'Post'}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {post.published_at ? new Date(post.published_at).toLocaleDateString() : 'Draft'}
                  </span>
                </Link>
              ))}
              {recentPosts.length === 0 && (
                <Link
                  href="/admin/posts/new"
                  className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-6 text-center transition-colors hover:bg-secondary"
                >
                  <Plus className="mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Write your first post</p>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h3 className="mb-4 text-lg font-semibold">Inbox</h3>
        <div className="grid gap-6 lg:grid-cols-2">
          <MessagesPanel />
          <FanMailPanel />
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-lg font-semibold">Fan Engagement</h3>
        <FanPostsManager />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-dashed">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
            <div>
              <CardTitle className="text-base">Connect Analytics</CardTitle>
              <CardDescription>Track your performance</CardDescription>
            </div>
          </CardHeader>
        </Card>

        <Card className="border-dashed">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <Users className="h-6 w-6 text-accent" />
            </div>
            <div>
              <CardTitle className="text-base">Fan Access</CardTitle>
              <CardDescription>Manage memberships</CardDescription>
            </div>
          </CardHeader>
        </Card>

        <Card className="border-dashed">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
              <Clock className="h-6 w-6 text-accent" />
            </div>
            <div>
              <CardTitle className="text-base">Schedule Content</CardTitle>
              <CardDescription>Plan your releases</CardDescription>
            </div>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}
