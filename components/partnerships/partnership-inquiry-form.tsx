'use client'

import { useState } from 'react'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { createClient } from '@/lib/supabase/client'

export function PartnershipInquiryForm() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    partnershipType: '',
    budgetRange: '',
    timeline: '',
    details: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      const supabase = createClient()

      // Insert into the messages table with partnership prefix
      const { error } = await supabase.from('messages').insert({
        name: formData.name,
        email: formData.email,
        subject: `Partnership Inquiry: ${formData.company} - ${formData.partnershipType}`,
        message: `
Company: ${formData.company}
Partnership Type: ${formData.partnershipType}
Budget Range: ${formData.budgetRange || 'Not specified'}
Timeline: ${formData.timeline || 'Not specified'}

Details:
${formData.details}
        `.trim(),
      })

      if (error) throw error

      setSubmitStatus('success')
      setFormData({
        name: '',
        company: '',
        email: '',
        partnershipType: '',
        budgetRange: '',
        timeline: '',
        details: '',
      })

      // Auto-hide success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } catch (error) {
      console.error('Error sending partnership inquiry:', error)
      setSubmitStatus('error')
      setErrorMessage('Failed to send inquiry. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="bg-background/50 border-border/50 focus:border-primary"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Brand / Company *</Label>
          <Input
            id="company"
            placeholder="Brand or company name"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            required
            className="bg-background/50 border-border/50 focus:border-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="bg-background/50 border-border/50 focus:border-primary"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="partnershipType">Partnership Type *</Label>
          <Select value={formData.partnershipType} onValueChange={(value) => setFormData({ ...formData, partnershipType: value })}>
            <SelectTrigger id="partnershipType" className="bg-background/50 border-border/50 focus:border-primary">
              <SelectValue placeholder="Select partnership type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Sponsored Social Content">Sponsored Social Content</SelectItem>
              <SelectItem value="Platform Campaign">Platform Campaign</SelectItem>
              <SelectItem value="Music-Driven Brand Content">Music-Driven Brand Content</SelectItem>
              <SelectItem value="Product Feature">Product Feature</SelectItem>
              <SelectItem value="Visual Storytelling">Visual Storytelling Campaign</SelectItem>
              <SelectItem value="Performance / Appearance">Performance / Appearance</SelectItem>
              <SelectItem value="Custom Creative Concept">Custom Creative Concept</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="budgetRange">Budget Range</Label>
          <Select value={formData.budgetRange} onValueChange={(value) => setFormData({ ...formData, budgetRange: value })}>
            <SelectTrigger id="budgetRange" className="bg-background/50 border-border/50 focus:border-primary">
              <SelectValue placeholder="Select budget range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="$5K - $10K">$5K - $10K</SelectItem>
              <SelectItem value="$10K - $25K">$10K - $25K</SelectItem>
              <SelectItem value="$25K - $50K">$25K - $50K</SelectItem>
              <SelectItem value="$50K+">$50K+</SelectItem>
              <SelectItem value="To be discussed">To be discussed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="timeline">Timeline</Label>
          <Select value={formData.timeline} onValueChange={(value) => setFormData({ ...formData, timeline: value })}>
            <SelectTrigger id="timeline" className="bg-background/50 border-border/50 focus:border-primary">
              <SelectValue placeholder="Select timeline" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ASAP">ASAP (0-30 days)</SelectItem>
              <SelectItem value="1-2 months">1-2 months</SelectItem>
              <SelectItem value="2-4 months">2-4 months</SelectItem>
              <SelectItem value="4+ months">4+ months</SelectItem>
              <SelectItem value="Flexible">Flexible</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="details">Project Details *</Label>
        <Textarea
          id="details"
          placeholder="Tell us about your partnership vision, campaign goals, and what you're looking to create..."
          rows={6}
          value={formData.details}
          onChange={(e) => setFormData({ ...formData, details: e.target.value })}
          required
          className="bg-background/50 border-border/50 focus:border-primary resize-none"
        />
      </div>

      {submitStatus === 'success' && (
        <div className="flex items-start gap-3 rounded-lg border border-green-500/20 bg-green-500/10 p-4">
          <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-500 mt-0.5" />
          <div>
            <p className="font-semibold text-green-500">Inquiry sent successfully!</p>
            <p className="text-sm text-green-500/90 mt-1">We&apos;ll review your partnership proposal and get back to you within 2-3 business days.</p>
          </div>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-500 mt-0.5" />
          <div>
            <p className="font-semibold text-red-500">Submission failed</p>
            <p className="text-sm text-red-500/90 mt-1">{errorMessage}</p>
          </div>
        </div>
      )}

      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full md:w-auto">
        {isSubmitting ? (
          <>
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Send Partnership Inquiry
          </>
        )}
      </Button>

      <p className="text-xs text-muted-foreground/60 italic">
        Rates available upon request. We prioritize serious inquiries aligned with Trey Trizzy&apos;s creative vision.
      </p>
    </form>
  )
}
