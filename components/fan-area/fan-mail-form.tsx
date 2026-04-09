"use client"

import { useState } from "react"
import { Mail, Send, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"

interface FanMailFormProps {
  userId: string
}

export function FanMailForm({ userId }: FanMailFormProps) {
  const [formData, setFormData] = useState({
    subject: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const supabase = createClient()
      
      const { error } = await supabase
        .from("fan_mail")
        .insert({
          user_id: userId,
          subject: formData.subject,
          message: formData.message
        })

      if (error) throw error

      setSubmitStatus("success")
      setFormData({ subject: "", message: "" })
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000)
    } catch (error) {
      console.error("Error sending fan mail:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
          <Mail className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-lg">Send Fan Mail</h3>
          <p className="text-sm text-muted-foreground">Your message goes directly to Trey Trizzy</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="fan-subject">Subject</Label>
          <Input
            id="fan-subject"
            placeholder="What&apos;s on your mind?"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            required
            className="bg-background/50 border-border/50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="fan-message">Your Message</Label>
          <Textarea
            id="fan-message"
            placeholder="Write your fan mail here..."
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
            className="bg-background/50 border-border/50 resize-none"
          />
        </div>

        {submitStatus === "success" && (
          <div className="flex items-center gap-2 text-green-500 bg-green-500/10 p-3 rounded-lg">
            <CheckCircle className="w-5 h-5" />
            <span>Fan mail sent successfully!</span>
          </div>
        )}

        {submitStatus === "error" && (
          <div className="flex items-center gap-2 text-red-500 bg-red-500/10 p-3 rounded-lg">
            <AlertCircle className="w-5 h-5" />
            <span>Failed to send. Please try again.</span>
          </div>
        )}

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Send Fan Mail
            </>
          )}
        </Button>
      </form>
    </div>
  )
}
