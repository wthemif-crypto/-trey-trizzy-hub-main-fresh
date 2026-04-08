"use client"

import { useState, useEffect, useCallback } from "react"
import { Heart, MessageCircle, Send, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { createClient } from "@/lib/supabase/client"
import { formatDistanceToNow } from "date-fns"

interface Post {
  id: string
  title: string
  content: string
  image_url: string | null
  created_at: string
}

interface Reaction {
  post_id: string
  reaction_type: string
  count: number
  user_reacted: boolean
}

interface Comment {
  id: string
  post_id: string
  user_id: string
  content: string
  created_at: string
  user_email?: string
}

interface FanPostsProps {
  userId: string
}

const REACTION_EMOJIS = {
  like: "❤️",
  fire: "🔥",
  clap: "👏",
  star: "⭐",
  mind_blown: "🤯"
}

export function FanPosts({ userId }: FanPostsProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [reactions, setReactions] = useState<Record<string, Reaction[]>>({})
  const [comments, setComments] = useState<Record<string, Comment[]>>({})
  const [newComments, setNewComments] = useState<Record<string, string>>({})
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [submittingComment, setSubmittingComment] = useState<string | null>(null)

  const fetchPosts = useCallback(async () => {
    const supabase = createClient()
    
    const { data: postsData, error } = await supabase
      .from("fan_posts")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching posts:", error)
      return
    }

    setPosts(postsData || [])

    // Fetch reactions and comments for each post
    for (const post of postsData || []) {
      await fetchReactions(post.id)
      await fetchComments(post.id)
    }
    
    setIsLoading(false)
  }, [])

  const fetchReactions = async (postId: string) => {
    const supabase = createClient()
    
    // Get reaction counts
    const { data: reactionData } = await supabase
      .from("post_reactions")
      .select("reaction_type")
      .eq("post_id", postId)

    // Get user's reactions
    const { data: userReactions } = await supabase
      .from("post_reactions")
      .select("reaction_type")
      .eq("post_id", postId)
      .eq("user_id", userId)

    const userReactionTypes = new Set(userReactions?.map(r => r.reaction_type) || [])

    // Count reactions by type
    const counts: Record<string, number> = {}
    reactionData?.forEach(r => {
      counts[r.reaction_type] = (counts[r.reaction_type] || 0) + 1
    })

    const reactionsList: Reaction[] = Object.entries(counts).map(([type, count]) => ({
      post_id: postId,
      reaction_type: type,
      count,
      user_reacted: userReactionTypes.has(type)
    }))

    setReactions(prev => ({ ...prev, [postId]: reactionsList }))
  }

  const fetchComments = async (postId: string) => {
    const supabase = createClient()
    
    const { data: commentsData } = await supabase
      .from("post_comments")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: true })

    setComments(prev => ({ ...prev, [postId]: commentsData || [] }))
  }

  useEffect(() => {
    fetchPosts()

    // Set up real-time subscriptions
    const supabase = createClient()
    
    const postsSubscription = supabase
      .channel("fan_posts_changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "fan_posts" }, () => {
        fetchPosts()
      })
      .subscribe()

    const reactionsSubscription = supabase
      .channel("reactions_changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "post_reactions" }, (payload) => {
        if (payload.new && typeof payload.new === 'object' && 'post_id' in payload.new) {
          fetchReactions(payload.new.post_id as string)
        }
      })
      .subscribe()

    const commentsSubscription = supabase
      .channel("comments_changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "post_comments" }, (payload) => {
        if (payload.new && typeof payload.new === 'object' && 'post_id' in payload.new) {
          fetchComments(payload.new.post_id as string)
        }
      })
      .subscribe()

    return () => {
      postsSubscription.unsubscribe()
      reactionsSubscription.unsubscribe()
      commentsSubscription.unsubscribe()
    }
  }, [fetchPosts, userId])

  const toggleReaction = async (postId: string, reactionType: string) => {
    const supabase = createClient()
    
    const postReactions = reactions[postId] || []
    const existingReaction = postReactions.find(r => r.reaction_type === reactionType && r.user_reacted)

    if (existingReaction) {
      // Remove reaction
      await supabase
        .from("post_reactions")
        .delete()
        .eq("post_id", postId)
        .eq("user_id", userId)
        .eq("reaction_type", reactionType)
    } else {
      // Add reaction
      await supabase
        .from("post_reactions")
        .insert({
          post_id: postId,
          user_id: userId,
          reaction_type: reactionType
        })
    }

    await fetchReactions(postId)
  }

  const submitComment = async (postId: string) => {
    const content = newComments[postId]?.trim()
    if (!content) return

    setSubmittingComment(postId)
    const supabase = createClient()

    try {
      await supabase
        .from("post_comments")
        .insert({
          post_id: postId,
          user_id: userId,
          content
        })

      setNewComments(prev => ({ ...prev, [postId]: "" }))
      await fetchComments(postId)
    } catch (error) {
      console.error("Error submitting comment:", error)
    } finally {
      setSubmittingComment(null)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No posts yet. Check back soon!</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <div key={post.id} className="bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 overflow-hidden">
          {/* Post Header */}
          <div className="p-4 border-b border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold">TT</span>
              </div>
              <div>
                <p className="font-semibold">Trey Trizzy</p>
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                </p>
              </div>
            </div>
          </div>

          {/* Post Content */}
          <div className="p-4">
            <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{post.content}</p>
            
            {post.image_url && (
              <img 
                src={post.image_url} 
                alt={post.title}
                className="mt-4 rounded-lg w-full max-h-96 object-cover"
              />
            )}
          </div>

          {/* Reactions */}
          <div className="px-4 pb-3 flex flex-wrap gap-2">
            {Object.entries(REACTION_EMOJIS).map(([type, emoji]) => {
              const postReactions = reactions[post.id] || []
              const reaction = postReactions.find(r => r.reaction_type === type)
              const count = reaction?.count || 0
              const userReacted = reaction?.user_reacted || false

              return (
                <button
                  key={type}
                  onClick={() => toggleReaction(post.id, type)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-all ${
                    userReacted 
                      ? "bg-primary/20 border-primary border" 
                      : "bg-muted/50 border-transparent border hover:bg-muted"
                  }`}
                >
                  <span>{emoji}</span>
                  {count > 0 && <span className="text-xs">{count}</span>}
                </button>
              )
            })}
          </div>

          {/* Comments Section */}
          <div className="border-t border-border/50">
            <button
              onClick={() => setExpandedComments(prev => ({ ...prev, [post.id]: !prev[post.id] }))}
              className="w-full px-4 py-3 flex items-center gap-2 text-sm text-muted-foreground hover:bg-muted/30 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{(comments[post.id] || []).length} comments</span>
            </button>

            {expandedComments[post.id] && (
              <div className="px-4 pb-4 space-y-4">
                {/* Existing Comments */}
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {(comments[post.id] || []).map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                        <Heart className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 bg-muted/30 rounded-lg p-3">
                        <p className="text-xs text-muted-foreground mb-1">
                          Fan • {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                        </p>
                        <p className="text-sm">{comment.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* New Comment Input */}
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Write a comment..."
                    value={newComments[post.id] || ""}
                    onChange={(e) => setNewComments(prev => ({ ...prev, [post.id]: e.target.value }))}
                    className="flex-1 min-h-[80px] bg-background/50 border-border/50 resize-none"
                  />
                  <Button 
                    size="icon"
                    onClick={() => submitComment(post.id)}
                    disabled={!newComments[post.id]?.trim() || submittingComment === post.id}
                  >
                    {submittingComment === post.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
