import 'server-only'

import crypto from 'node:crypto'
import { createAdminClient as createSupabaseAdminClient } from '@/lib/supabase/admin'
import {
  MARKETING_CONSENT_TEXT,
  buildCampaignBodies,
  type AudienceFilter,
  type CampaignDraftInput,
  normalizeAudienceFilter,
  normalizeTags,
} from '@/lib/email-marketing'
import { getMarketingIdentity, sendMarketingEmail } from '@/lib/email-provider'

export type SubscriberStatus = 'subscribed' | 'unsubscribed' | 'bounced' | 'complained'

export const createAdminClient = createSupabaseAdminClient

export interface FanSubscriber {
  id: string
  email: string
  name: string | null
  phone: string | null
  status: SubscriberStatus
  source: string
  marketing_consent: boolean
  consent_text: string | null
  consent_timestamp: string | null
  consent_ip: string | null
  tags: string[] | null
  created_at: string
  updated_at: string
  unsubscribed_at: string | null
  unsubscribe_token: string
}

export interface EmailCampaignRecord {
  id: string
  subject: string
  preview_text: string | null
  body_html: string
  body_text: string
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed'
  audience_filter: AudienceFilter | null
  sent_count: number
  failed_count: number
  template_key: string
  cta_label: string | null
  cta_url: string | null
  content_json: CampaignDraftInput['content'] | null
  created_at: string
  updated_at: string
  sent_at: string | null
  created_by: string | null
}

type SubscribeInput = {
  email: string
  name?: string
  phone?: string
  source?: string
  tags?: string[] | string
  marketingConsent: boolean
  consentTimestamp?: string
  consentText?: string
  consentIp?: string | null
  resubscribe?: boolean
}

type SubscribeResult =
  | { ok: true; created: boolean; alreadySubscribed?: boolean; message: string }
  | { ok: false; code: 'invalid' | 'requires_resubscribe_confirmation' | 'forbidden_status' | 'unavailable'; message: string }

type SendCampaignResult = {
  ok: boolean
  sentCount: number
  failedCount: number
  message: string
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as { message?: unknown }).message === 'string'
  ) {
    return (error as { message: string }).message
  }

  return String(error)
}

export function isMarketingSchemaMissingError(error: unknown) {
  const message = getErrorMessage(error)

  return message.includes("Could not find the table 'public.fan_subscribers'") ||
    message.includes("Could not find the table 'public.email_campaigns'") ||
    message.includes("Could not find the table 'public.email_send_logs'")
}

export function getMarketingAdminErrorMessage(error: unknown) {
  const message = getErrorMessage(error)

  if (isMarketingSchemaMissingError(error)) {
    return 'Email marketing tables are not set up in Supabase yet.'
  }

  // Handle new specific error messages
  if (message.includes('Email sending not available: Resend provider is missing EMAIL_PROVIDER_API_KEY')) {
    return 'Email sending is not configured. Please set EMAIL_PROVIDER_API_KEY in environment variables.'
  }

  if (message.includes('Email sending not available: SMTP provider is missing')) {
    return 'Email sending is not configured. Please set required SMTP environment variables (SMTP_HOST, SMTP_USER, SMTP_PASS).'
  }

  // Fallback for old error message formats
  if (message.includes('EMAIL_PROVIDER_API_KEY is not configured')) {
    return 'Email sending is not configured. Please set EMAIL_PROVIDER_API_KEY in environment variables.'
  }

  if (message.includes('SMTP configuration is not set')) {
    return 'Email sending is not configured. Please set required SMTP environment variables (SMTP_HOST, SMTP_USER, SMTP_PASS).'
  }

  return null
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

function buildUnsubscribeUrl(token: string) {
  const { siteUrl } = getMarketingIdentity()
  const origin = siteUrl.replace(/\/$/, '')
  return `${origin}/unsubscribe?token=${encodeURIComponent(token)}`
}

function buildAudienceFilterValue(filter: AudienceFilter) {
  return normalizeAudienceFilter(filter)
}

function randomToken() {
  return crypto.randomBytes(24).toString('hex')
}

function buildCampaignPayload(draft: CampaignDraftInput) {
  return {
    subject: draft.subject.trim(),
    preview_text: draft.previewText.trim(),
    audience_filter: buildAudienceFilterValue(draft.audienceFilter),
    template_key: draft.content.templateKey,
    cta_label: draft.content.ctaLabel?.trim() || null,
    cta_url: draft.content.ctaUrl?.trim() || null,
    content_json: {
      ...draft.content,
      physicalAddress: draft.content.physicalAddress?.trim() || '',
    },
  }
}

export async function subscribeFan(input: SubscribeInput): Promise<SubscribeResult> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return {
      ok: false,
      code: 'unavailable',
      message: 'Email signups are temporarily unavailable.',
    }
  }

  const email = normalizeEmail(input.email)
  const consentText = input.consentText?.trim() || MARKETING_CONSENT_TEXT
  const now = new Date().toISOString()
  const consentTimestamp = input.consentTimestamp || now

  if (!email || !input.marketingConsent) {
    return {
      ok: false,
      code: 'invalid',
      message: 'A valid email and clear marketing consent are required.',
    }
  }

  const supabase = createAdminClient()
  const { data: existing, error } = await supabase
    .from('fan_subscribers')
    .select('*')
    .eq('email', email)
    .maybeSingle<FanSubscriber>()

  if (error) {
    console.error('[mailing-list] Failed to read existing subscriber', error)
    return {
      ok: false,
      code: 'unavailable',
      message: 'We could not save your signup right now.',
    }
  }

  const tags = normalizeTags(input.tags)

  if (existing?.status === 'bounced' || existing?.status === 'complained') {
    return {
      ok: false,
      code: 'forbidden_status',
      message: 'This address cannot be subscribed right now. Please contact support if needed.',
    }
  }

  if (existing?.status === 'unsubscribed' && !input.resubscribe) {
    return {
      ok: false,
      code: 'requires_resubscribe_confirmation',
      message: 'This email was previously unsubscribed. Confirm that you want to opt back in.',
    }
  }

  const payload = {
    email,
    name: input.name?.trim() || existing?.name || null,
    phone: input.phone?.trim() || existing?.phone || null,
    status: 'subscribed',
    source: input.source?.trim() || existing?.source || 'website',
    marketing_consent: true,
    consent_text: consentText,
    consent_timestamp: consentTimestamp,
    consent_ip: input.consentIp || existing?.consent_ip || null,
    tags: Array.from(new Set([...(existing?.tags ?? []), ...tags])),
    unsubscribed_at: null,
    unsubscribe_token: existing?.unsubscribe_token || randomToken(),
    updated_at: now,
  }

  if (!existing) {
    const { error: insertError } = await supabase.from('fan_subscribers').insert({
      ...payload,
      created_at: now,
    })

    if (insertError) {
      console.error('[mailing-list] Failed to insert subscriber', insertError)
      return {
        ok: false,
        code: 'unavailable',
        message: 'We could not save your signup right now.',
      }
    }

    return { ok: true, created: true, message: 'You are officially on the Trey Trizzy list.' }
  }

  const { error: updateError } = await supabase
    .from('fan_subscribers')
    .update(payload)
    .eq('id', existing.id)

  if (updateError) {
    console.error('[mailing-list] Failed to update subscriber', updateError)
    return {
      ok: false,
      code: 'unavailable',
      message: 'We could not save your signup right now.',
    }
  }

  if (existing.status === 'subscribed') {
    return {
      ok: true,
      created: false,
      alreadySubscribed: true,
      message: 'You are already subscribed and locked in for updates.',
    }
  }

  return { ok: true, created: false, message: 'Welcome back. You are subscribed again.' }
}

export async function unsubscribeFanByToken(token: string) {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return { ok: false, message: 'Email unsubscribe is temporarily unavailable.' }
  }

  const cleanedToken = token.trim()

  if (!cleanedToken) {
    return { ok: false, message: 'Missing unsubscribe token.' }
  }

  const supabase = createAdminClient()
  const { data: subscriber, error } = await supabase
    .from('fan_subscribers')
    .select('*')
    .eq('unsubscribe_token', cleanedToken)
    .maybeSingle<FanSubscriber>()

  if (error) {
    console.error('[mailing-list] Failed to look up unsubscribe token', error)
    return { ok: false, message: 'We could not verify this unsubscribe link.' }
  }

  if (!subscriber) {
    return { ok: false, message: 'This unsubscribe link is invalid or has expired.' }
  }

  if (subscriber.status === 'unsubscribed') {
    return { ok: true, alreadyUnsubscribed: true, email: subscriber.email }
  }

  const { error: updateError } = await supabase
    .from('fan_subscribers')
    .update({
      status: 'unsubscribed',
      unsubscribed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('id', subscriber.id)

  if (updateError) {
    console.error('[mailing-list] Failed to unsubscribe fan', updateError)
    return { ok: false, message: 'We could not process the unsubscribe request.' }
  }

  return { ok: true, email: subscriber.email }
}

export async function saveCampaignDraft(
  draft: CampaignDraftInput,
  adminId: string,
  campaignId?: string,
) {
  const supabase = createAdminClient()
  const payload = buildCampaignPayload(draft)
  const bodies = buildCampaignBodies({
    ...draft,
    unsubscribeUrl: '{{unsubscribe_url}}',
  })

  const record = {
    ...payload,
    body_html: bodies.bodyHtml,
    body_text: bodies.bodyText,
    status: 'draft',
    created_by: adminId,
  }

  if (campaignId) {
    const { data, error } = await supabase
      .from('email_campaigns')
      .update(record)
      .eq('id', campaignId)
      .select('*')
      .single<EmailCampaignRecord>()

    if (error) {
      throw error
    }

    return data
  }

  const { data, error } = await supabase
    .from('email_campaigns')
    .insert(record)
    .select('*')
    .single<EmailCampaignRecord>()

  if (error) {
    throw error
  }

  return data
}

export async function getCampaignById(campaignId: string) {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('email_campaigns')
    .select('*')
    .eq('id', campaignId)
    .single<EmailCampaignRecord>()

  if (error) {
    throw error
  }

  return data
}

export async function getAudienceSubscribers(filter: AudienceFilter) {
  const supabase = createAdminClient()
  let query = supabase
    .from('fan_subscribers')
    .select('*')
    .eq('status', 'subscribed')
    .eq('marketing_consent', true)

  if (filter.kind === 'source' && filter.value) {
    query = query.eq('source', filter.value)
  }

  if (filter.kind === 'tag' && filter.value) {
    query = query.contains('tags', [filter.value])
  }

  const { data, error } = await query.order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return (data ?? []) as FanSubscriber[]
}

export async function sendCampaignTest(campaignId: string) {
  const campaign = await getCampaignById(campaignId)
  const draft: CampaignDraftInput = {
    subject: campaign.subject,
    previewText: campaign.preview_text || '',
    audienceFilter: (campaign.audience_filter as AudienceFilter) || { kind: 'test' },
    content: {
      templateKey: (campaign.template_key as CampaignDraftInput['content']['templateKey']) || 'test_email',
      heading: campaign.content_json?.heading || campaign.subject,
      body: campaign.content_json?.body || '',
      ctaLabel: campaign.cta_label || campaign.content_json?.ctaLabel || '',
      ctaUrl: campaign.cta_url || campaign.content_json?.ctaUrl || '',
      physicalAddress:
        campaign.content_json?.physicalAddress || getMarketingIdentity().physicalAddress || '',
    },
  }

  const { fromAddress } = getMarketingIdentity()
  const unsubscribeUrl = buildUnsubscribeUrl('test-unsubscribe-token')
  const bodies = buildCampaignBodies({ ...draft, unsubscribeUrl })

  const result = await sendMarketingEmail({
    to: fromAddress,
    subject: `[Test] ${draft.subject}`,
    html: bodies.bodyHtml,
    text: bodies.bodyText,
  })

  return {
    ok: true,
    message: `Test email sent to ${fromAddress}.`,
    providerMessageId: result.id,
  }
}

export async function sendCampaignNow(campaignId: string): Promise<SendCampaignResult> {
  const supabase = createAdminClient()
  const campaign = await getCampaignById(campaignId)
  const audienceFilter = (campaign.audience_filter as AudienceFilter) || { kind: 'all' }
  const subscribers =
    audienceFilter.kind === 'test'
      ? []
      : await getAudienceSubscribers(audienceFilter)

  const draft: CampaignDraftInput = {
    subject: campaign.subject,
    previewText: campaign.preview_text || '',
    audienceFilter,
    content: {
      templateKey: (campaign.template_key as CampaignDraftInput['content']['templateKey']) || 'exclusive_fan_update',
      heading: campaign.content_json?.heading || campaign.subject,
      body: campaign.content_json?.body || '',
      ctaLabel: campaign.cta_label || campaign.content_json?.ctaLabel || '',
      ctaUrl: campaign.cta_url || campaign.content_json?.ctaUrl || '',
      physicalAddress:
        campaign.content_json?.physicalAddress || getMarketingIdentity().physicalAddress || '',
    },
  }

  const recipients =
    audienceFilter.kind === 'test'
      ? [
          {
            subscriberId: null,
            email: getMarketingIdentity().fromAddress,
            unsubscribeToken: 'test-unsubscribe-token',
          },
        ]
      : subscribers.map((subscriber) => ({
          subscriberId: subscriber.id,
          email: subscriber.email,
          unsubscribeToken: subscriber.unsubscribe_token,
        }))

  await supabase
    .from('email_campaigns')
    .update({ status: 'sending' })
    .eq('id', campaignId)

  let sentCount = 0
  let failedCount = 0

  for (const recipient of recipients) {
    const unsubscribeUrl = buildUnsubscribeUrl(recipient.unsubscribeToken)
    const bodies = buildCampaignBodies({ ...draft, unsubscribeUrl })

    const { data: logRow, error: queueError } = await supabase
      .from('email_send_logs')
        .insert({
          campaign_id: campaignId,
          subscriber_id: recipient.subscriberId,
          email: recipient.email,
          status: 'queued',
        })
      .select('id')
      .single<{ id: string }>()

    if (queueError) {
      console.error('[mailing-list] Failed to create send log row', queueError)
      failedCount += 1
      continue
    }

    try {
      const result = await sendMarketingEmail({
        to: recipient.email,
        subject: draft.subject,
        html: bodies.bodyHtml,
        text: bodies.bodyText,
      })

      await supabase
        .from('email_send_logs')
        .update({
          status: 'sent',
          provider_message_id: result.id,
          sent_at: new Date().toISOString(),
        })
        .eq('id', logRow.id)

      sentCount += 1
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown send failure.'

      await supabase
        .from('email_send_logs')
        .update({
          status: 'failed',
          error_message: message,
        })
        .eq('id', logRow.id)

      failedCount += 1
    }
  }

  const nextStatus = failedCount > 0 && sentCount === 0 ? 'failed' : 'sent'
  await supabase
    .from('email_campaigns')
    .update({
      status: nextStatus,
      sent_count: sentCount,
      failed_count: failedCount,
      sent_at: sentCount > 0 ? new Date().toISOString() : null,
    })
    .eq('id', campaignId)

  return {
    ok: failedCount === 0,
    sentCount,
    failedCount,
    message:
      audienceFilter.kind === 'test'
        ? `Sent test campaign to ${getMarketingIdentity().fromAddress}.`
        : `Campaign delivered to ${sentCount} subscriber(s) with ${failedCount} failure(s).`,
  }
}

export function getConsentCopy() {
  return MARKETING_CONSENT_TEXT
}
