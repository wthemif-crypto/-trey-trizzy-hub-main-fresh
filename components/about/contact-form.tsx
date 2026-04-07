'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SectionHeader } from '@/components/ui/section-header'
import { Send, Loader2, Check } from 'lucide-react'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    // TODO: Connect to form handler (Vercel Edge Function, Formspree, etc.)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setStatus('success')
    setFormData({ name: '', email: '', subject: '', message: '' })
    
    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <section id="contact" className="px-6 py-16 md:py-24 bg-secondary/20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Info */}
          <div>
            <SectionHeader
              title="Get in Touch"
              subtitle="Contact"
            />
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              For booking inquiries, press requests, collaborations, or general questions—reach out below.
            </p>
            
            <div className="mt-8 space-y-6">
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Booking
                </h3>
                <p className="mt-2 text-foreground">booking@treytrizzy.com</p>
              </div>
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Press
                </h3>
                <p className="mt-2 text-foreground">press@treytrizzy.com</p>
              </div>
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Management
                </h3>
                <p className="mt-2 text-foreground">management@treytrizzy.com</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="h-12 rounded-lg border-border/50 bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="h-12 rounded-lg border-border/50 bg-background"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  type="text"
                  placeholder="What is this regarding?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  className="h-12 rounded-lg border-border/50 bg-background"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="rounded-lg border-border/50 bg-background resize-none"
                />
              </div>
              
              <Button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="h-12 w-full rounded-full bg-foreground text-background hover:bg-foreground/90 sm:w-auto sm:px-8"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : status === 'success' ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Message Sent
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
