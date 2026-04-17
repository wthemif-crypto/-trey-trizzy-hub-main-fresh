import { NextResponse } from 'next/server'
import { z } from 'zod'
import nodemailer from 'nodemailer'

const inquirySchema = z.object({
  type: z.enum(['booking', 'feature']),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().max(100).optional(),
  projectName: z.string().min(2),
  timeline: z.string().max(200).optional(),
  eventDate: z.string().max(50).optional(),
  budget: z.string().max(200).optional(),
  links: z.string().max(500).optional(),
  message: z.string().min(10).max(2000),
})

const CONTACT_EMAIL = 'contact@treytrizzy.com'

function buildMessageBody(data: z.infer<typeof inquirySchema>) {
  return `Inquiry type: ${data.type === 'booking' ? 'Booking Request' : 'Feature Request'}\n
Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}\nProject / Event: ${data.projectName}\nEvent Date: ${data.eventDate || 'N/A'}\nTimeline: ${data.timeline || 'N/A'}\nBudget: ${data.budget || 'N/A'}\nLinks / References: ${data.links || 'N/A'}\n\nMessage:\n${data.message}`
}

function buildMessageHtml(data: z.infer<typeof inquirySchema>) {
  return `
    <div style="font-family:system-ui, sans-serif; line-height:1.6; color:#111;">
      <h1 style="font-size:1.25rem; margin-bottom:1rem;">${
        data.type === 'booking' ? 'Booking Request' : 'Feature Request'
      }</h1>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone || 'N/A'}</p>
      <p><strong>Project / Event:</strong> ${data.projectName}</p>
      <p><strong>Event Date:</strong> ${data.eventDate || 'N/A'}</p>
      <p><strong>Timeline:</strong> ${data.timeline || 'N/A'}</p>
      <p><strong>Budget:</strong> ${data.budget || 'N/A'}</p>
      <p><strong>Links / References:</strong> ${data.links || 'N/A'}</p>
      <div style="margin-top:1rem; padding-top:1rem; border-top:1px solid #e5e7eb;">
        <p style="font-weight:600; margin-bottom:0.5rem;">Message</p>
        <p style="white-space:pre-wrap;">${data.message}</p>
      </div>
    </div>
  `
}

function getTransporter() {
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT ?? '587')
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const secure = process.env.SMTP_SECURE === 'true'

  if (!host || !user || !pass) {
    throw new Error('SMTP configuration is not set. Please configure SMTP_HOST, SMTP_USER, and SMTP_PASS.')
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  })
}

export async function POST(request: Request) {
  try {
    const payload = await request.json()
    const result = inquirySchema.safeParse(payload)

    if (!result.success) {
      return NextResponse.json({ error: 'Invalid inquiry payload', details: result.error.flatten() }, { status: 400 })
    }

    const inquiry = result.data
    const transporter = getTransporter()
    const from = process.env.SMTP_FROM ?? process.env.SMTP_USER

    await transporter.sendMail({
      from: from || 'no-reply@treytrizzy.com',
      to: CONTACT_EMAIL,
      replyTo: inquiry.email,
      subject: `[Trey Trizzy Inquiry] ${
        inquiry.type === 'booking' ? 'Booking Request' : 'Feature Request'
      } from ${inquiry.name}`,
      text: buildMessageBody(inquiry),
      html: buildMessageHtml(inquiry),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Inquiry email error:', error)
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Unable to send inquiry email. Please verify server configuration.',
      },
      { status: 500 },
    )
  }
}
