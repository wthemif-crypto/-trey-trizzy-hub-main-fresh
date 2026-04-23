'use client'

import { useState } from 'react'
import { AlertCircle, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import type { EmailDraftOutput } from '@/lib/email-ai'

interface EmailAiDraftAssistantProps {
  onApplyDraft: (draft: {
    subject: string
    previewText: string
    content: {
      heading: string
      body: string
      ctaLabel: string
      ctaUrl: string
    }
  }) => void
}

export function EmailAiDraftAssistant({ onApplyDraft }: EmailAiDraftAssistantProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [description, setDescription] = useState('')
  const [releaseTitle, setReleaseTitle] = useState('')
  const [releaseType, setReleaseType] = useState<'single' | 'album' | 'update' | 'reminder' | 'announcement' | ''>('')
  const [releaseDate, setReleaseDate] = useState('')
  const [ctaUrl, setCtaUrl] = useState('')
  const [ctaLabel, setCtaLabel] = useState('')
  const [tone, setTone] = useState<'luxury' | 'personal' | 'direct' | 'hype' | ''>('')

  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedDraft, setGeneratedDraft] = useState<EmailDraftOutput | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const handleGenerateDraft = async () => {
    if (!description.trim()) {
      setError('Please describe the email you want to create')
      return
    }

    setIsGenerating(true)
    setError(null)
    setGeneratedDraft(null)

    try {
      const response = await fetch('/api/admin/email-ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: description.trim(),
          ...(releaseTitle && { releaseTitle }),
          ...(releaseType && { releaseType }),
          ...(releaseDate && { releaseDate }),
          ...(ctaUrl && { ctaUrl }),
          ...(ctaLabel && { ctaLabel }),
          ...(tone && { tone }),
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate email draft')
      }

      setGeneratedDraft(result.draft)
      setShowPreview(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate email draft')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleApplyDraft = () => {
    if (!generatedDraft) return

    // Map AI output to campaign draft input format
    const mappedDraft = {
      subject: generatedDraft.subject,
      previewText: generatedDraft.previewText,
      content: {
        heading: generatedDraft.headline,
        body: generatedDraft.body,
        ctaLabel: generatedDraft.ctaLabel,
        ctaUrl: generatedDraft.ctaUrl,
      },
    }

    onApplyDraft(mappedDraft)
    setShowPreview(false)
    setIsOpen(false)
    setDescription('')
    setReleaseTitle('')
    setReleaseType('')
    setReleaseDate('')
    setCtaUrl('')
    setCtaLabel('')
    setTone('')
    setGeneratedDraft(null)
  }

  const handleRegenerate = () => {
    setGeneratedDraft(null)
    setShowPreview(false)
    handleGenerateDraft()
  }

  return (
    <>
      <Card className="relative block w-full min-w-0 max-w-full overflow-hidden border-2 border-accent/60 bg-gradient-to-br from-accent/20 via-accent/8 to-secondary/50 shadow-[0_0_0_1px_hsl(var(--accent)/0.25),0_0_40px_hsl(var(--accent)/0.15),0_20px_60px_rgba(0,0,0,0.28)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/90 to-transparent" />
        <CardHeader className="pb-4 sm:pb-5">
          <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-accent/50 bg-accent/18 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-accent shadow-[0_4px_16px_hsl(var(--accent)/0.12)] sm:w-fit sm:gap-2.5 sm:px-4 sm:tracking-[0.3em]">
            <Sparkles className="h-4 w-4" />
            AI-Powered Drafting
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20 shadow-[0_4px_12px_hsl(var(--accent)/0.2)]">
                  <Sparkles className="h-5 w-5 text-accent" />
                </div>
                <CardTitle className="text-xl leading-tight font-bold text-foreground sm:text-2xl">AI Email Draft Assistant</CardTitle>
              </div>
              <CardDescription className="max-w-3xl text-sm leading-6 text-foreground/85">
                Describe the email you want to send, and AI will generate a premium draft for your review.
              </CardDescription>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full border-accent/40 bg-accent/8 text-foreground hover:bg-accent/15 hover:border-accent/60 sm:w-auto"
              onClick={() => {
                setIsOpen(!isOpen)
                setError(null)
              }}
            >
              {isOpen ? 'Close' : 'Open'}
            </Button>
          </div>
        </CardHeader>

        {isOpen && (
          <CardContent className="block min-w-0 max-w-full space-y-5 overflow-x-hidden border-t border-accent/25 pt-5 sm:space-y-6 sm:pt-6">
            {/* Main Description */}
            <div className="space-y-3 rounded-2xl border-2 border-accent/35 bg-gradient-to-br from-background/95 to-secondary/40 p-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05),0_4px_12px_hsl(var(--accent)/0.08)] sm:p-5">
              <Label htmlFor="ai-description" className="text-sm font-bold text-foreground">
                Describe Your Email
              </Label>
              <Textarea
                id="ai-description"
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value)
                  setError(null)
                }}
                placeholder="e.g., Announce my new single and make it sound premium but personal. Push Spotify link."
                rows={3}
                className="min-h-[132px] resize-none border-accent/30 bg-secondary/50 text-foreground placeholder:text-muted-foreground/70 focus-visible:border-accent/60 focus-visible:ring-accent/40 focus-visible:ring-2"
              />
              <p className="text-xs text-muted-foreground/80">
                Be specific about the message, tone, and call-to-action you want.
              </p>
            </div>

            {/* Optional Metadata Fields */}
            <div className="grid min-w-0 gap-3 rounded-2xl border border-accent/20 bg-secondary/30 p-4 md:grid-cols-2 sm:p-5 [&>*]:min-w-0">
              <div className="space-y-1.5 md:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/90">Optional Metadata</p>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="release-title" className="text-xs font-medium">
                  Release Title
                </Label>
                <Input
                  id="release-title"
                  value={releaseTitle}
                  onChange={(e) => setReleaseTitle(e.target.value)}
                  placeholder="e.g., Grandma's"
                  className="w-full min-w-0 max-w-full text-sm border-accent/20 focus-visible:border-accent/50 focus-visible:ring-accent/30"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="release-type" className="text-xs font-medium">
                  Release Type
                </Label>
                <Select
                  value={releaseType}
                  onValueChange={(value) =>
                    setReleaseType(value as 'single' | 'album' | 'update' | 'reminder' | 'announcement' | '')
                  }
                >
                  <SelectTrigger id="release-type" className="w-full min-w-0 max-w-full text-sm border-accent/20 focus-visible:border-accent/50">
                    <SelectValue placeholder="Choose type..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Single</SelectItem>
                    <SelectItem value="album">Album</SelectItem>
                    <SelectItem value="update">Update</SelectItem>
                    <SelectItem value="reminder">Reminder</SelectItem>
                    <SelectItem value="announcement">Announcement</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="release-date" className="text-xs font-medium">
                  Release Date
                </Label>
                <Input
                  id="release-date"
                  value={releaseDate}
                  onChange={(e) => setReleaseDate(e.target.value)}
                  placeholder="e.g., Friday, April 25"
                  className="w-full min-w-0 max-w-full text-sm border-accent/20 focus-visible:border-accent/50 focus-visible:ring-accent/30"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="tone" className="text-xs font-medium">
                  Tone
                </Label>
                <Select
                  value={tone}
                  onValueChange={(value) => setTone(value as 'luxury' | 'personal' | 'direct' | 'hype' | '')}
                >
                  <SelectTrigger id="tone" className="w-full min-w-0 max-w-full text-sm border-accent/20 focus-visible:border-accent/50">
                    <SelectValue placeholder="Choose tone..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="luxury">Luxury / Premium</SelectItem>
                    <SelectItem value="personal">Personal / Intimate</SelectItem>
                    <SelectItem value="direct">Direct / Straightforward</SelectItem>
                    <SelectItem value="hype">Hype / Energetic</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cta-label-ai" className="text-xs font-medium">
                  CTA Label
                </Label>
                <Input
                  id="cta-label-ai"
                  value={ctaLabel}
                  onChange={(e) => setCtaLabel(e.target.value)}
                  placeholder="e.g., Stream Now"
                  className="w-full min-w-0 max-w-full text-sm border-accent/20 focus-visible:border-accent/50 focus-visible:ring-accent/30"
                />
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <Label htmlFor="cta-url-ai" className="text-xs font-medium">
                  CTA URL
                </Label>
                <Input
                  id="cta-url-ai"
                  type="url"
                  value={ctaUrl}
                  onChange={(e) => setCtaUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full min-w-0 max-w-full text-sm border-accent/20 focus-visible:border-accent/50 focus-visible:ring-accent/30"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex gap-3 rounded-2xl border-2 border-destructive/30 bg-destructive/12 p-4 text-sm text-destructive shadow-[0_4px_12px_hsl(var(--destructive)/0.12)]">
                <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
                <p className="font-medium">{error}</p>
              </div>
            )}

            {/* Generate Button */}
            <div className="flex flex-col gap-3 pt-3 sm:flex-row">
              <Button
                onClick={handleGenerateDraft}
                disabled={isGenerating || !description.trim()}
                className="h-14 w-full flex-1 border-2 border-accent/40 bg-accent px-4 text-base font-semibold text-accent-foreground shadow-[0_8px_24px_hsl(var(--accent)/0.28),0_0_1px_hsl(var(--accent)/0.5)] hover:bg-accent/95 hover:shadow-[0_12px_32px_hsl(var(--accent)/0.35)] disabled:opacity-50"
              >
                {isGenerating && <RefreshCw className="mr-3 h-5 w-5 animate-spin" />}
                {isGenerating ? 'Generating...' : 'Generate Draft'}
              </Button>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Generated Draft Preview Dialog */}
      {showPreview && generatedDraft && (
        <AlertDialog open={showPreview} onOpenChange={setShowPreview}>
          <AlertDialogContent className="max-h-[90vh] w-[calc(100vw-1.5rem)] max-w-[calc(100vw-1.5rem)] overflow-y-auto overflow-x-hidden border-2 border-accent/40 bg-gradient-to-br from-background via-background to-accent/8 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:w-full sm:max-w-lg sm:p-6">
            <AlertDialogHeader className="space-y-4">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-accent shadow-[0_4px_12px_hsl(var(--accent)/0.12)] sm:w-fit sm:gap-2.5 sm:px-4 sm:tracking-[0.3em]">
                <Sparkles className="h-4 w-4" />
                AI Draft Preview
              </div>
              <div className="space-y-2">
                <AlertDialogTitle className="text-xl font-bold text-foreground sm:text-2xl">AI-Generated Email Draft</AlertDialogTitle>
                <AlertDialogDescription className="text-base text-foreground/80">
                  Review the generated content. You can edit these fields directly in the Email Blast form after applying, or regenerate for a different version.
                </AlertDialogDescription>
              </div>
            </AlertDialogHeader>

            <div className="space-y-4 py-4 sm:py-6">
              <div className="space-y-3 rounded-2xl border-2 border-border/40 bg-gradient-to-br from-background/95 to-secondary/30 p-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)] sm:p-5">
                <Label className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Subject Line</Label>
                <div className="rounded-xl bg-secondary/60 p-4 font-bold text-foreground">
                  {generatedDraft.subject}
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border-2 border-border/40 bg-gradient-to-br from-background/95 to-secondary/30 p-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)] sm:p-5">
                <Label className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Preview Text</Label>
                <div className="rounded-xl bg-secondary/60 p-4 text-sm text-foreground">
                  {generatedDraft.previewText}
                </div>
              </div>

              {generatedDraft.eyebrow && (
                <div className="space-y-3 rounded-2xl border-2 border-border/40 bg-gradient-to-br from-background/95 to-secondary/30 p-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)] sm:p-5">
                  <Label className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Eyebrow</Label>
                  <div className="rounded-xl bg-secondary/60 p-4 text-xs font-semibold text-accent">
                    {generatedDraft.eyebrow}
                  </div>
                </div>
              )}

              <div className="space-y-3 rounded-2xl border-2 border-border/40 bg-gradient-to-br from-background/95 to-secondary/30 p-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)] sm:p-5">
                <Label className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Headline</Label>
                <div className="rounded-xl bg-secondary/60 p-4 text-xl font-bold text-foreground">
                  {generatedDraft.headline}
                </div>
              </div>

              {generatedDraft.subheadline && (
                <div className="space-y-3 rounded-2xl border-2 border-border/40 bg-gradient-to-br from-background/95 to-secondary/30 p-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)] sm:p-5">
                  <Label className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Subheadline</Label>
                  <div className="rounded-xl bg-secondary/60 p-4 text-sm font-semibold text-foreground/90">
                    {generatedDraft.subheadline}
                  </div>
                </div>
              )}

              <div className="space-y-3 rounded-2xl border-2 border-border/40 bg-gradient-to-br from-background/95 to-secondary/30 p-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)] sm:p-5">
                <Label className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Body Copy</Label>
                <div className="max-h-[240px] overflow-y-auto rounded-xl bg-secondary/60 p-4 text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                  {generatedDraft.body}
                </div>
              </div>

              <div className="grid min-w-0 gap-4 md:grid-cols-2">
                <div className="space-y-3 rounded-2xl border-2 border-border/40 bg-gradient-to-br from-background/95 to-secondary/30 p-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)] sm:p-5">
                  <Label className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">CTA Label</Label>
                  <Badge variant="outline" className="w-fit border-accent/40 bg-accent/10 text-accent font-semibold">
                    {generatedDraft.ctaLabel}
                  </Badge>
                </div>
                <div className="space-y-3 rounded-2xl border-2 border-border/40 bg-gradient-to-br from-background/95 to-secondary/30 p-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)] sm:p-5">
                  <Label className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">CTA URL</Label>
                  <div className="truncate rounded-xl bg-secondary/60 p-3 text-xs font-mono text-accent">
                    {generatedDraft.ctaUrl}
                  </div>
                </div>
              </div>
            </div>

            <AlertDialogFooter className="gap-3 border-t border-accent/20 pt-6">
              <AlertDialogCancel className="w-full border-border/60 hover:bg-secondary/30 sm:w-auto">Cancel</AlertDialogCancel>
              <Button variant="outline" onClick={handleRegenerate} disabled={isGenerating} className="w-full border-accent/40 hover:bg-accent/10 sm:w-auto">
                {isGenerating ? <RefreshCw className="mr-2.5 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2.5 h-4 w-4" />}
                Regenerate
              </Button>
              <AlertDialogAction onClick={handleApplyDraft} className="h-11 w-full border-2 border-accent/40 bg-accent text-accent-foreground font-semibold shadow-[0_8px_20px_hsl(var(--accent)/0.25)] hover:bg-accent/95 sm:w-auto">
                <CheckCircle2 className="mr-2.5 h-4 w-4" />
                Apply to Email Blast
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </>
  )
}
