"use client"

import { useState, useEffect } from "react"
import { Plus, Trash2, Loader2, RefreshCw, MessageSquare, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createClient, hasPublicSupabaseEnv } from "@/lib/supabase/client"
import { formatDistanceToNow } from "date-fns"

interface FanPost {
  id: string
  title: string
  content: string
  image_url: string | null
  created_at: string
}

export function FanPostsManager() {
  const [posts, setPosts] = useState<FanPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    image_url: ""
  })

  const fetchPosts = async () => {
    setIsLoading(true)

    if (!hasPublicSupabaseEnv()) {
      setPosts([])
      setIsLoading(false)
      return
    }

    const supabase = createClient()
    
    const { data, error } = await supabase
      .from("fan_posts")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching posts:", error)
    } else {
      setPosts(data || [])
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  const createPost = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsCreating(true)

    if (!hasPublicSupabaseEnv()) {
      setIsCreating(false)
      return
    }
    
    const supabase = createClient()
    
    const { error } = await supabase
      .from("fan_posts")
      .insert({
        title: formData.title,
        content: formData.content,
        image_url: formData.image_url || null
      })

    if (error) {
      console.error("Error creating post:", error)
    } else {
      setFormData({ title: "", content: "", image_url: "" })
      setShowForm(false)
      fetchPosts()
    }
    setIsCreating(false)
  }

  const deletePost = async (id: string) => {
    if (!hasPublicSupabaseEnv()) {
      return
    }

    const supabase = createClient()
    await supabase
      .from("fan_posts")
      .delete()
      .eq("id", id)
    
    setPosts(posts.filter(p => p.id !== id))
  }

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MessageSquare className="w-5 h-5 text-accent" />
          <h3 className="font-semibold">Fan Posts</h3>
          <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded-full">
            {posts.length} posts
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={fetchPosts}>
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button size="sm" onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </Button>
        </div>
      </div>

      {/* Create Post Form */}
      {showForm && (
        <form onSubmit={createPost} className="p-4 border-b border-border bg-muted/30 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="post-title">Title</Label>
            <Input
              id="post-title"
              placeholder="Post title..."
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="post-content">Content</Label>
            <Textarea
              id="post-content"
              placeholder="What do you want to share with your fans?"
              rows={4}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="post-image">Image URL (optional)</Label>
            <Input
              id="post-image"
              placeholder="https://..."
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={isCreating}>
              {isCreating ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <Send className="w-4 h-4 mr-2" />
              )}
              Post to Fans
            </Button>
            <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Posts List */}
      <div className="max-h-96 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : posts.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No posts yet</p>
            <p className="text-sm mt-2">Create a post to engage with your fans</p>
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="p-4 border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h4 className="font-medium">{post.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{post.content}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                  </p>
                </div>
                {post.image_url && (
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deletePost(post.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
