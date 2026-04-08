"use client"

import { useState } from "react"
import { Mail, MessageSquare, Star, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FanMailForm } from "./fan-mail-form"
import { FanPosts } from "./fan-posts"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface FanAreaProps {
  user: {
    id: string
    email: string
  }
}

export function FanArea({ user }: FanAreaProps) {
  const [activeTab, setActiveTab] = useState<"feed" | "fanmail">("feed")
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-background pt-20 md:pt-24">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/30 backdrop-blur-sm sticky top-16 md:top-20 z-30">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Star className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h1 className="font-bold text-lg">Fan Area</h1>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setActiveTab("feed")}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === "feed"
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Feed
            </button>
            <button
              onClick={() => setActiveTab("fanmail")}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === "fanmail"
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted"
              }`}
            >
              <Mail className="w-4 h-4" />
              Fan Mail
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {activeTab === "feed" ? (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Welcome to the Inner Circle</h2>
              <p className="text-muted-foreground">
                React to posts, leave comments, and connect with the community.
              </p>
            </div>
            <FanPosts userId={user.id} />
          </div>
        ) : (
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Send Fan Mail</h2>
              <p className="text-muted-foreground">
                Your messages go directly to Trey Trizzy. Share your thoughts, feedback, or just say what&apos;s up!
              </p>
            </div>
            <FanMailForm userId={user.id} />
          </div>
        )}
      </div>
    </div>
  )
}
