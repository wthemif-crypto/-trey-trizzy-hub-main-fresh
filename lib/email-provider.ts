import 'server-only'

import crypto from 'node:crypto'
import nodemailer from 'nodemailer'

export interface SendEmailInput {
  to: string
  subject: string
  html: string
  text: string
}

interface ProviderSendResult {
  id: string | null
}

function getMarketingConfig() {
  return {
    provider: (process.env.EMAIL_PROVIDER || 'smtp').trim().toLowerCase(),
    apiKey: process.env.EMAIL_PROVIDER_API_KEY?.trim(),
    fromName: process.env.EMAIL_FROM_NAME?.trim() || 'Trey Trizzy',
    fromAddress: process.env.EMAIL_FROM_ADDRESS?.trim() || 'contact@treytrizzy.com',
    replyTo: process.env.EMAIL_REPLY_TO?.trim() || 'contact@treytrizzy.com',
  }
}

export function getMarketingProviderIssues() {
  const config = getMarketingConfig()
  const issues: string[] = []

  if (config.provider === 'smtp') {
    const missing: string[] = []
    if (!process.env.SMTP_HOST) missing.push('SMTP_HOST')
    if (!process.env.SMTP_USER) missing.push('SMTP_USER')
    if (!process.env.SMTP_PASS) missing.push('SMTP_PASS')
    if (missing.length > 0) {
      issues.push(`SMTP provider is missing: ${missing.join(', ')}`)
    }
  } else {
    if (!config.apiKey) {
      issues.push('Resend provider is missing: EMAIL_PROVIDER_API_KEY')
    }
  }

  if (!config.fromAddress) {
    issues.push('Missing: EMAIL_FROM_ADDRESS')
  }

  if (!config.replyTo) {
    issues.push('Missing: EMAIL_REPLY_TO')
  }

  return issues
}

async function sendWithResend(input: SendEmailInput): Promise<ProviderSendResult> {
  const config = getMarketingConfig()

  if (!config.apiKey) {
    throw new Error('Email sending not available: Resend provider is missing EMAIL_PROVIDER_API_KEY')
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': crypto.randomUUID(),
    },
    body: JSON.stringify({
      from: `${config.fromName} <${config.fromAddress}>`,
      to: [input.to],
      subject: input.subject,
      html: input.html,
      text: input.text,
      replyTo: config.replyTo,
    }),
  })

  const payload = (await response.json().catch(() => ({}))) as {
    id?: string
    message?: string
    error?: { message?: string }
  }

  if (!response.ok) {
    throw new Error(payload.error?.message || payload.message || 'Email provider rejected the request.')
  }

  return { id: payload.id ?? null }
}

async function sendWithSmtp(input: SendEmailInput): Promise<ProviderSendResult> {
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT ?? '587')
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const secure = process.env.SMTP_SECURE === 'true'
  const config = getMarketingConfig()

  if (!host || !user || !pass) {
    const missing: string[] = []
    if (!host) missing.push('SMTP_HOST')
    if (!user) missing.push('SMTP_USER')
    if (!pass) missing.push('SMTP_PASS')
    throw new Error(`Email sending not available: SMTP provider is missing ${missing.join(', ')}`)
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  })

  const result = await transporter.sendMail({
    from: `${config.fromName} <${config.fromAddress}>`,
    to: input.to,
    replyTo: config.replyTo,
    subject: input.subject,
    html: input.html,
    text: input.text,
  })

  return { id: result.messageId || null }
}

export async function sendMarketingEmail(input: SendEmailInput) {
  const { provider } = getMarketingConfig()

  if (provider === 'smtp') {
    return sendWithSmtp(input)
  }

  return sendWithResend(input)
}

export function getMarketingIdentity() {
  const config = getMarketingConfig()

  return {
    fromName: config.fromName,
    fromAddress: config.fromAddress,
    replyTo: config.replyTo,
    siteUrl: process.env.SITE_URL?.trim() || 'https://www.treytrizzy.com',
    physicalAddress: process.env.EMAIL_PHYSICAL_ADDRESS?.trim() || '',
  }
}

/**
 * Check if email provider is fully configured and available.
 * Returns null if available, or an error string if not configured.
 */
export function getEmailProviderStatus(): string | null {
  const config = getMarketingConfig()

  if (config.provider === 'smtp') {
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      const missing: string[] = []
      if (!process.env.SMTP_HOST) missing.push('SMTP_HOST')
      if (!process.env.SMTP_USER) missing.push('SMTP_USER')
      if (!process.env.SMTP_PASS) missing.push('SMTP_PASS')
      return `SMTP provider missing: ${missing.join(', ')}`
    }
  } else {
    if (!config.apiKey) {
      return 'Resend provider missing: EMAIL_PROVIDER_API_KEY'
    }
  }

  return null
}
