import { generateText, Output } from 'ai'
import { z } from 'zod'

export interface EmailDraftGeneratorInput {
  description: string
  releaseTitle?: string
  releaseType?: 'single' | 'album' | 'update' | 'reminder' | 'announcement'
  releaseDate?: string
  ctaUrl?: string
  ctaLabel?: string
  tone?: 'luxury' | 'personal' | 'direct' | 'hype'
}

export interface EmailDraftOutput {
  subject: string
  previewText: string
  eyebrow?: string
  headline: string
  subheadline?: string
  body: string
  ctaLabel: string
  ctaUrl: string
}

const emailDraftSchema = z.object({
  subject: z.string().min(1),
  previewText: z.string().min(1),
  eyebrow: z.string().optional(),
  headline: z.string().min(1),
  subheadline: z.string().optional(),
  body: z.string().min(1),
  ctaLabel: z.string().min(1),
  ctaUrl: z.string().url(),
})

/**
 * Generate an email draft using the Vercel AI Gateway
 * Returns structured JSON with email content fields
 */
export async function generateEmailDraft(
  input: EmailDraftGeneratorInput,
): Promise<EmailDraftOutput> {
  if (!process.env.VERCEL_OIDC_TOKEN && !process.env.AI_GATEWAY_API_KEY) {
    throw new Error('Vercel AI Gateway is not configured. Set VERCEL_OIDC_TOKEN or AI_GATEWAY_API_KEY.')
  }

  // Build the user prompt from inputs
  const userPrompt = buildUserPrompt(input)

  // System prompt ensures structured output
  const systemPrompt = `You are an email drafting assistant for Trey Trizzy's admin portal.
You write premium, readable, fan-facing email content for music announcements and supporter updates.
Your writing should feel polished, direct, modern, emotionally clear, and mobile-friendly.

Return ONLY valid JSON in exactly this structure, with no markdown, no code fences, no explanations:
{
  "subject": "subject line (max 60 chars, punchy and intriguing)",
  "previewText": "preview text shown in inbox (max 100 chars, compelling preview of content)",
  "eyebrow": "optional small tagline above headline (optional, max 20 chars)",
  "headline": "main email heading (max 80 chars, clear and direct)",
  "subheadline": "optional supporting line below headline (optional, max 60 chars)",
  "body": "email body content (readable, mobile-friendly, 200-400 words recommended, use line breaks for readability)",
  "ctaLabel": "call-to-action button text (max 20 chars, action-oriented like 'Stream Now' or 'Listen')",
  "ctaUrl": "full URL for CTA button"
}

Brand voice for Trey Trizzy:
- Premium black-and-gold luxury aesthetic
- Direct-to-fan communication, not corporate
- Modern, stylish, and clear
- Emotionally resonant without being cheesy
- Mobile-friendly and concise

Avoid:
- Spammy phrasing
- Fake urgency unless explicitly requested
- ALL CAPS overload
- Emojis unless the input specifically requests them
- Overly wordy or flowery language`

  try {
    const { output } = await generateText({
      model: 'google/gemini-2.0-flash-lite',
      maxOutputTokens: 1024,
      system: systemPrompt,
      prompt: userPrompt,
      providerOptions: {
        gateway: {
          only: ['google'],
          order: ['google'],
        },
      },
      output: Output.object({
        schema: emailDraftSchema,
      }),
    })

    // Validate required fields
    if (!output.subject || !output.previewText || !output.headline || !output.body || !output.ctaLabel || !output.ctaUrl) {
      throw new Error('Generated email draft missing required fields')
    }

    return output
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(`Failed to parse AI response as JSON: ${error.message}`)
    }
    throw error
  }
}

/**
 * Build the user prompt from input parameters
 */
function buildUserPrompt(input: EmailDraftGeneratorInput): string {
  const parts: string[] = []

  parts.push(`Email description/request: ${input.description}`)

  if (input.releaseTitle) {
    parts.push(`Release title: ${input.releaseTitle}`)
  }

  if (input.releaseType) {
    parts.push(`Release type: ${input.releaseType}`)
  }

  if (input.releaseDate) {
    parts.push(`Release date: ${input.releaseDate}`)
  }

  if (input.ctaUrl) {
    parts.push(`CTA URL: ${input.ctaUrl}`)
  }

  if (input.ctaLabel) {
    parts.push(`Suggested CTA button text: ${input.ctaLabel}`)
  }

  if (input.tone) {
    const toneDescriptions: Record<string, string> = {
      luxury: 'premium, exclusive, high-end',
      personal: 'intimate, direct, one-to-one',
      direct: 'straightforward, no-nonsense, action-focused',
      hype: 'energetic, excited, celebratory',
    }
    parts.push(`Tone: ${toneDescriptions[input.tone] || input.tone}`)
  }

  return parts.join('\n')
}
