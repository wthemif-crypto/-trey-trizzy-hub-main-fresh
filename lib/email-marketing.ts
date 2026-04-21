export const MARKETING_CONSENT_TEXT =
  'By signing up, you agree to receive music updates, release reminders, exclusive content, and fan emails from Trey Trizzy. You can unsubscribe anytime.'

export const EMAIL_TEMPLATE_OPTIONS = [
  {
    key: 'new_release_announcement',
    label: 'New Release Announcement',
    subject: 'New Trey Trizzy release out now',
    previewText: 'Press play on the latest Trey Trizzy release and tap in first.',
    heading: 'A new Trey Trizzy release just landed.',
    body:
      'The new record is live now. Run it up, send it to the people around you, and stay close for the next wave of visuals and fan-only drops.',
    ctaLabel: 'Stream Now',
  },
  {
    key: 'music_video_announcement',
    label: 'Music Video Announcement',
    subject: 'New Trey Trizzy video out now',
    previewText: 'The latest Trey Trizzy visual is live and ready to watch.',
    heading: 'The new visual just dropped.',
    body:
      'The next chapter of the campaign is live. Tap in with the new Trey Trizzy video, then send it to the fans who always show up first.',
    ctaLabel: 'Watch Now',
  },
  {
    key: 'ep_album_reminder',
    label: 'EP / Album Reminder',
    subject: 'A reminder from Trey Trizzy',
    previewText: 'Keep the project in rotation and stay ready for what is next.',
    heading: 'Keep this one in rotation.',
    body:
      'If the project has been living with you, this is your reminder to spin it again, share it, and stay locked for the next drop, show, and release update.',
    ctaLabel: 'Run It Back',
  },
  {
    key: 'exclusive_fan_update',
    label: 'Exclusive Fan Update',
    subject: 'An exclusive Trey Trizzy fan update',
    previewText: 'Early news, direct updates, and fan-only access from Trey Trizzy.',
    heading: 'A direct update for the real supporters.',
    body:
      'You are getting this because you chose to stay close to the movement. Expect first looks, release reminders, special announcements, and more from Trey Trizzy.',
    ctaLabel: 'Tap In',
  },
  {
    key: 'test_email',
    label: 'Test Email',
    subject: 'Test email from Trey Trizzy',
    previewText: 'This is a test of the Trey Trizzy fan email system.',
    heading: 'This is a test email.',
    body:
      'This message is a controlled test of the Trey Trizzy fan mailing system. Review spacing, branding, copy, links, and the unsubscribe footer before sending a live campaign.',
    ctaLabel: 'Review Campaign',
  },
] as const

export type EmailTemplateKey = (typeof EMAIL_TEMPLATE_OPTIONS)[number]['key']

export type AudienceKind = 'all' | 'tag' | 'source' | 'test'

export interface AudienceFilter {
  kind: AudienceKind
  value?: string
}

export interface CampaignContentInput {
  templateKey: EmailTemplateKey
  heading: string
  body: string
  ctaLabel?: string
  ctaUrl?: string
  physicalAddress?: string
}

export interface CampaignDraftInput {
  subject: string
  previewText: string
  audienceFilter: AudienceFilter
  content: CampaignContentInput
}

export interface CampaignRenderInput extends CampaignDraftInput {
  unsubscribeUrl: string
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function paragraphize(value: string) {
  return value
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map(
      (paragraph) =>
        `<p style="margin:0 0 18px;color:#e7e2d3;font-size:16px;line-height:1.75;">${escapeHtml(
          paragraph,
        ).replaceAll('\n', '<br />')}</p>`,
    )
    .join('')
}

function textLines(value: string) {
  return value
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
}

export function getTemplateOption(key: EmailTemplateKey) {
  return EMAIL_TEMPLATE_OPTIONS.find((option) => option.key === key) ?? EMAIL_TEMPLATE_OPTIONS[0]
}

export function getTemplateDefaults(key: EmailTemplateKey): CampaignDraftInput {
  const option = getTemplateOption(key)

  return {
    subject: option.subject,
    previewText: option.previewText,
    audienceFilter: { kind: 'all' },
    content: {
      templateKey: option.key,
      heading: option.heading,
      body: option.body,
      ctaLabel: option.ctaLabel,
      ctaUrl: '',
      physicalAddress: '',
    },
  }
}

export function normalizeAudienceFilter(filter: AudienceFilter): AudienceFilter {
  if (filter.kind === 'all' || filter.kind === 'test') {
    return { kind: filter.kind }
  }

  return {
    kind: filter.kind,
    value: filter.value?.trim() || '',
  }
}

export function buildCampaignEmailHtml(input: CampaignRenderInput) {
  const template = getTemplateOption(input.content.templateKey)
  const physicalAddress = input.content.physicalAddress?.trim() || 'Physical mailing address goes here.'
  
  // Premium redesign with improved readability and contrast
  const ctaBlock =
    input.content.ctaLabel && input.content.ctaUrl
      ? `
        <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" style="margin:40px 0 0;">
          <tr>
            <td align="center">
              <a
                href="${escapeHtml(input.content.ctaUrl)}"
                style="display:inline-block;border-radius:8px;border:2px solid #C8A24D;background:transparent;padding:16px 48px;color:#C8A24D;font-size:14px;font-weight:700;letter-spacing:0.12em;text-decoration:none;text-transform:uppercase;transition:all 0.3s ease;"
              >
                ${escapeHtml(input.content.ctaLabel)}
              </a>
            </td>
          </tr>
        </table>
      `
      : ''

  return `
    <!doctype html>
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${escapeHtml(input.subject)}</title>
        <style>
          body { margin:0; padding:0; background:#0A0A0A; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif; }
          table { border-collapse:collapse; }
          a { color:#C8A24D; text-decoration:none; }
          a:hover { opacity:0.85; }
          @media (max-width:600px) {
            .hero-headline { font-size:28px !important; }
            .hero-content { padding:32px 24px !important; }
            .body-content { padding:24px 24px !important; }
            .footer-content { padding:24px 24px !important; }
          }
        </style>
      </head>
      <body>
        <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
          ${escapeHtml(input.previewText)}
        </div>
        
        <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" style="background:#0A0A0A;padding:40px 16px;">
          <tr>
            <td align="center">
              <!-- Main Card Container -->
              <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" style="max-width:680px;border:1px solid rgba(200,162,77,0.22);border-radius:16px;background:#111111;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,0.6);">
                
                <!-- Hero Section -->
                <tr>
                  <td class="hero-content" style="padding:48px 40px;background:linear-gradient(135deg,#111111 0%,#1a1a1a 100%);border-bottom:1px solid rgba(200,162,77,0.15);">
                    <!-- Trey Trizzy Label -->
                    <div style="margin:0 0 24px;">
                      <span style="display:inline-block;border:1px solid #C8A24D;border-radius:6px;padding:8px 16px;color:#C8A24D;font-size:10px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;background:rgba(200,162,77,0.08);">
                        Trey Trizzy
                      </span>
                    </div>
                    
                    <!-- Main Headline -->
                    <h1 class="hero-headline" style="margin:0 0 16px;color:#F5F5F5;font-size:38px;line-height:1.15;font-weight:900;letter-spacing:-0.02em;">
                      ${escapeHtml(input.content.heading || template.heading)}
                    </h1>
                    
                    <!-- Subheadline/Subject -->
                    <p style="margin:0;color:#D6D6D6;font-size:16px;line-height:1.6;font-weight:400;letter-spacing:0.01em;">
                      ${escapeHtml(input.subject)}
                    </p>
                  </td>
                </tr>
                
                <!-- Body Content -->
                <tr>
                  <td class="body-content" style="padding:40px 40px;">
                    <div style="color:#D6D6D6;font-size:16px;line-height:1.8;font-weight:400;letter-spacing:0.01em;">
                      ${paragraphize(input.content.body)}
                    </div>
                    ${ctaBlock}
                  </td>
                </tr>
                
                <!-- Divider -->
                <tr>
                  <td style="padding:0 40px;">
                    <div style="height:1px;background:linear-gradient(90deg,transparent 0%,rgba(200,162,77,0.2) 50%,transparent 100%);"></div>
                  </td>
                </tr>
                
                <!-- Footer -->
                <tr>
                  <td class="footer-content" style="padding:32px 40px;background:rgba(10,10,10,0.4);">
                    <p style="margin:0 0 16px;color:#C8A24D;font-size:12px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;">
                      Questions?
                    </p>
                    <p style="margin:0 0 12px;color:#D6D6D6;font-size:14px;line-height:1.7;font-weight:400;">
                      Reply to this email or reach out to
                      <a href="mailto:contact@treytrizzy.com" style="color:#C8A24D;font-weight:600;">contact@treytrizzy.com</a>
                    </p>
                    <p style="margin:0 0 16px;color:#A8A8A8;font-size:12px;line-height:1.7;font-weight:400;">
                      ${escapeHtml(physicalAddress)}
                    </p>
                    <p style="margin:0;color:#A8A8A8;font-size:12px;line-height:1.7;font-weight:400;">
                      You're receiving this because you're part of the Trey Trizzy community.
                      <a href="${escapeHtml(input.unsubscribeUrl)}" style="color:#C8A24D;">Unsubscribe</a>
                    </p>
                  </td>
                </tr>
                
              </table>
            </td>
          </tr>
        </table>
        
      </body>
    </html>
  `
}

export function buildCampaignEmailText(input: CampaignRenderInput) {
  const physicalAddress = input.content.physicalAddress?.trim() || 'Physical mailing address goes here.'
  const ctaLine =
    input.content.ctaLabel && input.content.ctaUrl
      ? `\n\n${input.content.ctaLabel}: ${input.content.ctaUrl}`
      : ''

  return `${input.content.heading}\n\n${textLines(input.content.body)}${ctaLine}\n\nReply to: contact@treytrizzy.com\n${physicalAddress}\n\nUnsubscribe: ${input.unsubscribeUrl}`
}

export function buildCampaignBodies(input: CampaignRenderInput) {
  return {
    bodyHtml: buildCampaignEmailHtml(input),
    bodyText: buildCampaignEmailText(input),
  }
}

export function normalizeTags(tags?: string[] | string) {
  const values = Array.isArray(tags) ? tags : tags?.split(',') ?? []

  return Array.from(
    new Set(
      values
        .map((value) => value.trim())
        .filter(Boolean),
    ),
  )
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}
