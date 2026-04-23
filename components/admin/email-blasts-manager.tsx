'use client'

import { useMemo, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Mail,
  RefreshCw,
  Send,
  Sparkles,
  Users,
} from 'lucide-react'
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { EmailAiDraftAssistant } from '@/components/admin/email-ai-draft-assistant'
import {
  EMAIL_TEMPLATE_OPTIONS,
  buildCampaignEmailHtml,
  getTemplateDefaults,
  type AudienceKind,
  type CampaignDraftInput,
  type EmailTemplateKey,
} from '@/lib/email-marketing'
import { cn } from '@/lib/utils'

type CampaignRecord = {
  id: string
  subject: string
  preview_text: string | null
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed'
  audience_filter: {
    kind: AudienceKind
    value?: string
  } | null
  sent_count: number
  failed_count: number
  template_key: string
  cta_label: string | null
  cta_url: string | null
  content_json: {
    heading?: string
    body?: string
    ctaLabel?: string
    ctaUrl?: string
    physicalAddress?: string
  } | null
  created_at: string
  updated_at: string
  sent_at: string | null
}

type EmailBlastsManagerProps = {
  initialCampaigns: CampaignRecord[]
  subscribedCount: number
  availableSources: string[]
  availableTags: string[]
  defaultPhysicalAddress: string
  setupIssues: string[]
}

function toDraft(campaign?: CampaignRecord, defaultPhysicalAddress = ''): CampaignDraftInput {
  if (!campaign) {
    const draft = getTemplateDefaults('exclusive_fan_update')
    return {
      ...draft,
      content: {
        ...draft.content,
        physicalAddress: defaultPhysicalAddress,
      },
    }
  }

  return {
    subject: campaign.subject,
    previewText: campaign.preview_text || '',
    audienceFilter: campaign.audience_filter || { kind: 'all' },
    content: {
      templateKey: (campaign.template_key as EmailTemplateKey) || 'exclusive_fan_update',
      heading: campaign.content_json?.heading || campaign.subject,
      body: campaign.content_json?.body || '',
      ctaLabel: campaign.cta_label || campaign.content_json?.ctaLabel || '',
      ctaUrl: campaign.cta_url || campaign.content_json?.ctaUrl || '',
      physicalAddress:
        campaign.content_json?.physicalAddress || defaultPhysicalAddress,
    },
  }
}

function statusTone(status: CampaignRecord['status']) {
  switch (status) {
    case 'sent':
      return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
    case 'sending':
      return 'bg-amber-500/10 text-amber-500 border-amber-500/20'
    case 'failed':
      return 'bg-destructive/10 text-destructive border-destructive/20'
    default:
      return 'bg-secondary text-muted-foreground border-border/40'
  }
}

export function EmailBlastsManager({
  initialCampaigns,
  subscribedCount,
  availableSources,
  availableTags,
  defaultPhysicalAddress,
  setupIssues,
}: EmailBlastsManagerProps) {
  const [campaigns, setCampaigns] = useState(initialCampaigns)
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(initialCampaigns[0]?.id ?? null)
  const [draft, setDraft] = useState<CampaignDraftInput>(
    toDraft(initialCampaigns[0], defaultPhysicalAddress),
  )
  const [busyAction, setBusyAction] = useState<'save' | 'test' | 'send' | null>(null)
  const [flash, setFlash] = useState<{ tone: 'success' | 'error'; text: string } | null>(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const hasSetupIssues = setupIssues.length > 0
  const hasSchemaIssues = setupIssues.some((issue) => issue.includes('Supabase'))

  const previewHtml = useMemo(
    () =>
      buildCampaignEmailHtml({
        ...draft,
        unsubscribeUrl: 'https://www.treytrizzy.com/unsubscribe?token=preview-token',
      }),
    [draft],
  )

  const estimatedAudience = useMemo(() => {
    if (draft.audienceFilter.kind === 'test') return 1
    if (draft.audienceFilter.kind === 'all') return subscribedCount
    if (draft.audienceFilter.kind === 'source') return undefined
    if (draft.audienceFilter.kind === 'tag') return undefined
    return undefined
  }, [draft.audienceFilter.kind, subscribedCount])

  const setTemplateKey = (value: EmailTemplateKey) => {
    const template = getTemplateDefaults(value)

    setDraft((current) => ({
      ...current,
      subject: template.subject,
      previewText: template.previewText,
      content: {
        ...current.content,
        templateKey: value,
        heading: template.content.heading,
        body: template.content.body,
        ctaLabel: template.content.ctaLabel,
      },
    }))
  }

  const updateDraft = <K extends keyof CampaignDraftInput>(key: K, value: CampaignDraftInput[K]) => {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  const applyAiDraft = (aiDraft: {
    subject: string
    previewText: string
    content: {
      heading: string
      body: string
      ctaLabel: string
      ctaUrl: string
    }
  }) => {
    setDraft((current) => ({
      ...current,
      subject: aiDraft.subject,
      previewText: aiDraft.previewText,
      content: {
        ...current.content,
        heading: aiDraft.content.heading,
        body: aiDraft.content.body,
        ctaLabel: aiDraft.content.ctaLabel,
        ctaUrl: aiDraft.content.ctaUrl,
      },
    }))
    setFlash({ tone: 'success', text: 'AI draft applied! Review and adjust as needed, then save.' })
  }

  const saveDraft = async () => {
    setBusyAction('save')
    setFlash(null)

    try {
      const response = await fetch(
        selectedCampaignId ? `/api/admin/email-campaigns/${selectedCampaignId}` : '/api/admin/email-campaigns',
        {
          method: selectedCampaignId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(draft),
        },
      )

      const payload = await response.json()
      if (!response.ok) {
        throw new Error(payload.error || 'Failed to save draft.')
      }

      const nextCampaign = payload.campaign as CampaignRecord
      setCampaigns((current) => {
        const others = current.filter((campaign) => campaign.id !== nextCampaign.id)
        return [nextCampaign, ...others].sort(
          (a, b) => +new Date(b.updated_at) - +new Date(a.updated_at),
        )
      })
      setSelectedCampaignId(nextCampaign.id)
      setFlash({ tone: 'success', text: 'Draft saved.' })
      return nextCampaign
    } catch (error) {
      setFlash({
        tone: 'error',
        text: error instanceof Error ? error.message : 'Failed to save draft.',
      })
      return null
    } finally {
      setBusyAction(null)
    }
  }

  const sendTest = async () => {
    let campaignId = selectedCampaignId

    if (!campaignId) {
      const savedCampaign = await saveDraft()
      campaignId = savedCampaign?.id || null
    }

    if (!campaignId) {
      setFlash({ tone: 'error', text: 'Save the draft before sending a test email.' })
      return
    }

    setBusyAction('test')
    setFlash(null)

    try {
      const response = await fetch(`/api/admin/email-campaigns/${campaignId}/test`, {
        method: 'POST',
      })
      const payload = await response.json()
      if (!response.ok) {
        throw new Error(payload.error || 'Failed to send test email.')
      }

      setFlash({ tone: 'success', text: payload.message || 'Test email sent.' })
    } catch (error) {
      setFlash({
        tone: 'error',
        text: error instanceof Error ? error.message : 'Failed to send test email.',
      })
    } finally {
      setBusyAction(null)
    }
  }

  const confirmSend = async () => {
    if (hasSetupIssues) {
      setFlash({ tone: 'error', text: 'Finish the email marketing setup before sending campaigns.' })
      setConfirmOpen(false)
      return
    }

    let campaignId = selectedCampaignId

    if (!campaignId) {
      const savedCampaign = await saveDraft()
      campaignId = savedCampaign?.id || null
    }

    if (!campaignId) {
      setFlash({ tone: 'error', text: 'Save the campaign before sending it.' })
      setConfirmOpen(false)
      return
    }

    setBusyAction('send')
    setFlash(null)

    try {
      const response = await fetch(`/api/admin/email-campaigns/${campaignId}/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ confirmSend: true }),
      })
      const payload = await response.json()
      if (!response.ok) {
        throw new Error(payload.error || 'Failed to send campaign.')
      }

      setFlash({ tone: payload.ok ? 'success' : 'error', text: payload.message })
    } catch (error) {
      setFlash({
        tone: 'error',
        text: error instanceof Error ? error.message : 'Failed to send campaign.',
      })
    } finally {
      setBusyAction(null)
      setConfirmOpen(false)
    }
  }

  return (
    <>
      <div className="grid min-w-0 max-w-full gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)]">
        <div className="min-w-0 max-w-full space-y-5">
          <Card className="min-w-0 max-w-full overflow-hidden">
            <CardHeader className="flex flex-col gap-4 pb-3 md:flex-row md:items-start md:justify-between">
              <div className="min-w-0 space-y-2">
                <CardTitle className="text-lg sm:text-2xl">Compose Campaign</CardTitle>
                <CardDescription className="max-w-2xl text-sm leading-6">
                  Draft first, preview in-brand, send a test to contact@treytrizzy.com, then confirm a live blast.
                </CardDescription>
              </div>
              <div className="grid w-full min-w-0 max-w-full grid-cols-1 gap-2 min-[430px]:grid-cols-2 md:flex md:w-auto md:flex-wrap">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSelectedCampaignId(null)
                    setDraft(toDraft(undefined, defaultPhysicalAddress))
                    setFlash(null)
                  }}
                  className="h-11 justify-center rounded-full md:h-10"
                >
                  New Draft
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={saveDraft}
                  disabled={busyAction !== null || hasSchemaIssues}
                  className="h-11 justify-center rounded-full md:h-10"
                >
                  {busyAction === 'save' ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Save Draft
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={sendTest}
                  disabled={busyAction !== null || hasSetupIssues}
                  className="h-11 justify-center rounded-full md:h-10"
                >
                  {busyAction === 'test' ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Mail className="mr-2 h-4 w-4" />}
                  Send Test
                </Button>
                <Button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  disabled={busyAction !== null || hasSetupIssues}
                  className="h-11 justify-center rounded-full md:h-10"
                >
                  {busyAction === 'send' ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                  Confirm Send
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-5">
              {hasSetupIssues ? (
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <div className="space-y-1">
                      <p className="font-medium text-amber-100">Email blast setup is incomplete.</p>
                      {setupIssues.map((issue) => (
                        <p key={issue}>{issue}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}

              {flash ? (
                <div
                  className={cn(
                    'flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm',
                    flash.tone === 'success'
                      ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-500'
                      : 'border-destructive/20 bg-destructive/10 text-destructive',
                  )}
                >
                  {flash.tone === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  )}
                  <span>{flash.text}</span>
                </div>
              ) : null}

              <div className="min-w-0 max-w-full overflow-hidden rounded-[1.35rem] border border-accent/30 bg-[linear-gradient(180deg,rgba(132,92,255,0.12),rgba(15,16,24,0.98))] p-3.5 shadow-[0_0_0_1px_hsl(var(--accent)/0.1),0_14px_34px_rgba(0,0,0,0.16)] sm:rounded-[1.75rem] sm:p-5">
                <div className="mb-3 flex flex-col gap-2 sm:mb-4">
                  <Badge className="w-fit border border-accent/40 bg-accent/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-accent shadow-[0_4px_12px_hsl(var(--accent)/0.12)]">
                    AI-Powered Drafting
                  </Badge>
                  <div className="space-y-1">
                    <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-foreground sm:text-xl">
                      AI Email Draft Assistant
                    </h3>
                    <p className="max-w-3xl text-sm leading-5 text-foreground/80 sm:leading-6">
                      Generate a draft here, review it, and apply it directly into the live Compose Campaign form below.
                    </p>
                  </div>
                </div>

                <EmailAiDraftAssistant onApplyDraft={applyAiDraft} />
              </div>

              <div className="grid min-w-0 gap-4 md:grid-cols-2">
                <div className="min-w-0 space-y-2">
                  <Label>Template</Label>
                  <Select value={draft.content.templateKey} onValueChange={(value) => setTemplateKey(value as EmailTemplateKey)}>
                    <SelectTrigger className="h-11 min-w-0 w-full max-w-full rounded-2xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {EMAIL_TEMPLATE_OPTIONS.map((option) => (
                        <SelectItem key={option.key} value={option.key}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="min-w-0 space-y-2">
                  <Label>Audience</Label>
                  <Select
                    value={draft.audienceFilter.kind}
                    onValueChange={(value) =>
                      updateDraft('audienceFilter', {
                        kind: value as AudienceKind,
                        value:
                          value === 'source'
                            ? availableSources[0] || ''
                            : value === 'tag'
                              ? availableTags[0] || ''
                              : '',
                      })
                    }
                  >
                    <SelectTrigger className="h-11 min-w-0 w-full max-w-full rounded-2xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Subscribed Fans</SelectItem>
                      <SelectItem value="tag">Fans by Tag</SelectItem>
                      <SelectItem value="source">Fans by Signup Source</SelectItem>
                      <SelectItem value="test">Test Email Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {draft.audienceFilter.kind === 'tag' ? (
                <div className="min-w-0 space-y-2">
                  <Label>Tag</Label>
                  <Select
                    value={draft.audienceFilter.value || ''}
                    onValueChange={(value) =>
                      updateDraft('audienceFilter', { kind: 'tag', value })
                    }
                  >
                    <SelectTrigger className="h-11 min-w-0 w-full max-w-full rounded-2xl">
                      <SelectValue placeholder="Choose a tag" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTags.length > 0 ? (
                        availableTags.map((tag) => (
                          <SelectItem key={tag} value={tag}>
                            {tag}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="release_updates">release_updates</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              ) : null}

              {draft.audienceFilter.kind === 'source' ? (
                <div className="min-w-0 space-y-2">
                  <Label>Signup Source</Label>
                  <Select
                    value={draft.audienceFilter.value || ''}
                    onValueChange={(value) =>
                      updateDraft('audienceFilter', { kind: 'source', value })
                    }
                  >
                    <SelectTrigger className="h-11 min-w-0 w-full max-w-full rounded-2xl">
                      <SelectValue placeholder="Choose a signup source" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSources.length > 0 ? (
                        availableSources.map((source) => (
                          <SelectItem key={source} value={source}>
                            {source}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="homepage">homepage</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              ) : null}

              <div className="grid min-w-0 gap-4 md:grid-cols-2">
                <div className="min-w-0 space-y-2 md:col-span-2">
                  <Label htmlFor="subject">Subject Line</Label>
                  <Input
                    id="subject"
                    className="min-h-11 w-full max-w-full min-w-0 rounded-2xl"
                    value={draft.subject}
                    onChange={(event) => updateDraft('subject', event.target.value)}
                    placeholder="Subject line"
                  />
                </div>
                <div className="min-w-0 space-y-2 md:col-span-2">
                  <Label htmlFor="preview">Preview Text</Label>
                  <Input
                    id="preview"
                    className="min-h-11 w-full max-w-full min-w-0 rounded-2xl"
                    value={draft.previewText}
                    onChange={(event) => updateDraft('previewText', event.target.value)}
                    placeholder="Preview text shown in inboxes"
                  />
                </div>
                <div className="min-w-0 space-y-2 md:col-span-2">
                  <Label htmlFor="heading">Email Heading</Label>
                  <Input
                    id="heading"
                    className="min-h-11 w-full max-w-full min-w-0 rounded-2xl"
                    value={draft.content.heading}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        content: { ...current.content, heading: event.target.value },
                      }))
                    }
                    placeholder="Main campaign heading"
                  />
                </div>
                <div className="min-w-0 space-y-2 md:col-span-2">
                  <Label htmlFor="body">Body Copy</Label>
                  <Textarea
                    id="body"
                    rows={10}
                    className="min-h-[13rem] w-full max-w-full min-w-0 rounded-[1.5rem]"
                    value={draft.content.body}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        content: { ...current.content, body: event.target.value },
                      }))
                    }
                    placeholder="Write the campaign message here"
                  />
                </div>
                <div className="min-w-0 space-y-2">
                  <Label htmlFor="cta-label">CTA Label</Label>
                  <Input
                    id="cta-label"
                    className="min-h-11 w-full max-w-full min-w-0 rounded-2xl"
                    value={draft.content.ctaLabel || ''}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        content: { ...current.content, ctaLabel: event.target.value },
                      }))
                    }
                    placeholder="Stream Now"
                  />
                </div>
                <div className="min-w-0 space-y-2">
                  <Label htmlFor="cta-url">CTA URL</Label>
                  <Input
                    id="cta-url"
                    type="url"
                    className="min-h-11 w-full max-w-full min-w-0 rounded-2xl"
                    value={draft.content.ctaUrl || ''}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        content: { ...current.content, ctaUrl: event.target.value },
                      }))
                    }
                    placeholder="https://..."
                  />
                </div>
                <div className="min-w-0 space-y-2 md:col-span-2">
                  <Label htmlFor="physical-address">Mailing Address Footer</Label>
                  <Textarea
                    id="physical-address"
                    rows={3}
                    className="w-full max-w-full min-w-0 rounded-[1.5rem]"
                    value={draft.content.physicalAddress || ''}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        content: { ...current.content, physicalAddress: event.target.value },
                      }))
                    }
                    placeholder="Physical mailing address for marketing footer"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="min-w-0 max-w-full overflow-hidden">
            <CardHeader>
              <CardTitle>Campaign History</CardTitle>
              <CardDescription>Recent drafts and sends.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full max-w-full overflow-x-auto rounded-2xl [-webkit-overflow-scrolling:touch]">
                <Table className="min-w-[28rem] md:min-w-0">
                <TableHeader>
                  <TableRow>
                  <TableHead className="whitespace-nowrap min-w-[180px] px-2 text-xs">Subject</TableHead>
                  <TableHead className="whitespace-nowrap min-w-[80px] px-2 text-xs">Status</TableHead>
                  <TableHead className="whitespace-nowrap min-w-[60px] px-2 text-xs text-center">Sent</TableHead>
                  <TableHead className="whitespace-nowrap min-w-[140px] px-2 text-xs">Updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {campaigns.length > 0 ? (
                    campaigns.map((campaign) => (
                      <TableRow
                        key={campaign.id}
                        className={cn('cursor-pointer', selectedCampaignId === campaign.id && 'bg-secondary/50')}
                        onClick={() => {
                          setSelectedCampaignId(campaign.id)
                          setDraft(toDraft(campaign, defaultPhysicalAddress))
                        }}
                      >
                        <TableCell>
                          <div className="space-y-1">
                            <p className="font-medium">{campaign.subject}</p>
                            <p className="text-xs text-muted-foreground">
                              {(campaign.audience_filter?.kind || 'all').replace('_', ' ')}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={cn('border', statusTone(campaign.status))}>
                            {campaign.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{campaign.sent_count}</TableCell>
                        <TableCell>{new Date(campaign.updated_at).toLocaleString()}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="py-12 text-center text-muted-foreground">
                        No campaigns yet. Save your first draft to start building the list.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="min-w-0 max-w-full space-y-6">
          <Card className="min-w-0 max-w-full overflow-hidden">
            <CardHeader>
              <CardTitle>Audience Snapshot</CardTitle>
              <CardDescription>
                Subscribed fans only. Unsubscribed, bounced, and complained contacts are excluded from sends.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <div className="rounded-2xl border border-border/40 bg-secondary/30 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                    <Users className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subscribed Fans</p>
                    <p className="text-2xl font-semibold">{subscribedCount}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-border/40 bg-secondary/30 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                    <Sparkles className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Estimated Audience</p>
                    <p className="text-2xl font-semibold">{estimatedAudience ?? 'Filtered'}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="min-w-0 max-w-full overflow-hidden">
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>Review copy, CTA, footer, and unsubscribe treatment before sending.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="desktop" className="min-w-0 max-w-full space-y-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="desktop">
                    <Eye className="mr-2 h-4 w-4" />
                    Desktop
                  </TabsTrigger>
                  <TabsTrigger value="html">HTML</TabsTrigger>
                </TabsList>
                <TabsContent value="desktop">
                  <div className="max-w-full overflow-hidden rounded-[28px] border border-border/40 bg-background">
                    <div
                      className="max-h-[820px] overflow-y-auto"
                      dangerouslySetInnerHTML={{ __html: previewHtml }}
                    />
                  </div>
                </TabsContent>
                <TabsContent value="html">
                  <pre className="max-h-[820px] max-w-full overflow-auto whitespace-pre-wrap break-words rounded-2xl border border-border/40 bg-secondary/30 p-4 text-xs leading-6 text-muted-foreground">
                    {previewHtml}
                  </pre>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card className="min-w-0 max-w-full overflow-hidden">
            <CardHeader>
              <CardTitle>Deliverability Checklist</CardTitle>
              <CardDescription>Complete this before sending real campaigns.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>1. Verify SPF, DKIM, and DMARC for `treytrizzy.com`.</p>
              <p>2. Verify `contact@treytrizzy.com` as a sending identity in the provider.</p>
              <p>3. Keep the unsubscribe footer enabled on every campaign.</p>
              <p>4. Send a test email and review mobile/desktop rendering before every blast.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm live send</AlertDialogTitle>
            <AlertDialogDescription>
              This will send the selected campaign to the chosen audience. Draft first, preview, and send a
              test email before confirming the blast.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmSend}>Send Campaign</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
