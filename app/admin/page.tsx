import { redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { releases, videos, posts, tracks } from '@/lib/data'
import { Disc3, Video, FileText, Music, TrendingUp, Users, Clock, Zap } from 'lucide-react'
import Link from 'next/link'
import { getAdminSession } from '@/lib/admin-auth'
import { MessagesPanel } from '@/components/admin/messages-panel'
import { FanMailPanel } from '@/components/admin/fan-mail-panel'
import { FanPostsManager } from '@/components/admin/fan-posts-manager'
import { createClient } from '@/lib/supabase/server'

const quickActions = [
  { label: 'Add Release', href: '/admin/releases', icon: Disc3 },
  { label: 'Upload Video', href: '/admin/videos', icon: Video },
  { label: 'Write Post', href: '/admin/posts', icon: FileText },
  { label: 'Site Settings', href: '/admin/settings', icon: Zap },
]

export default async function AdminDashboard() {
  const session = await getAdminSession()
  
  if (!session) {
    redirect('/admin/login')
  }

  const supabase = await createClient()

  // Helper to get content count by type from Supabase
  async function getContentCount(type: string): Promise<number> {
    try {
      const { count, error } = await supabase
        .from('content')
        .select('id', { count: 'exact', head: true })
        .eq('type', type)
      
      if (error || count === null) {
        // Fallback to static data counts
        if (type === 'music') return tracks.length
        if (type === 'video') return videos.length
        return 0
      }
      return count
    } catch {
      // Fallback to static data counts
      if (type === 'music') return tracks.length
      if (type === 'video') return videos.length
      return 0
    }
  }

  // Fetch dynamic counts
  const [musicCount, videoCount] = await Promise.all([
    getContentCount('music'),
    getContentCount('video'),
  ])

  const stats = [
    {
      title: 'Releases',
      value: releases.length.toString(),
      description: 'Total releases',
      icon: Disc3,
      href: '/admin/releases',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Tracks',
      value: musicCount.toString(),
      description: 'Total tracks',
      icon: Music,
      href: '/admin/releases',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Videos',
      value: videoCount.toString(),
      description: 'Total videos',
      icon: Video,
      href: '/admin/videos',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Posts',
      value: posts.length.toString(),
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
              {releases.slice(0, 3).map((release) => (
                <div key={release.id} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                    <Music className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{release.title}</p>
                    <p className="text-sm text-muted-foreground capitalize">{release.type}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {release.releaseDate.toLocaleDateString()}
                  </span>
                </div>
              ))}
              {releases.length === 0 && (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  No releases yet
                </p>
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
              {posts.slice(0, 3).map((post) => (
                <div key={post.id} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{post.title}</p>
                    <p className="text-sm capitalize text-muted-foreground">
                      {post.category.replace('_', ' ')}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {post.publishedAt.toLocaleDateString()}
                  </span>
                </div>
              ))}
              {posts.length === 0 && (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  No posts yet
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Messages & Fan Mail Section */}
      <div>
        <h3 className="mb-4 text-lg font-semibold">Inbox</h3>
        <div className="grid gap-6 lg:grid-cols-2">
          <MessagesPanel />
          <FanMailPanel />
        </div>
      </div>

      {/* Fan Posts Management */}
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
