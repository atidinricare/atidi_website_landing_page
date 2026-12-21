import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { getPayload } from 'payload'
import config from '@payload-config'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function sendConsultationEmail(details: {
  requestTypeLabel: string
  name: string
  email: string
  location: string
  phone: string
  issue: string
  submittedAt: string
}): Promise<{ sent: boolean; skipped?: boolean; error?: string }> {
  const host = process.env.SMTP_HOST?.trim()
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.trim()
  const to = (process.env.CONSULTATION_TO_EMAIL || 'contact@atidinricare.com').trim()

  if (!host || !user || !pass) {
    console.warn('[ConsultationEmail] SMTP not configured (set SMTP_HOST, SMTP_USER, SMTP_PASS). Skipping email.')
    return { sent: false, skipped: true }
  }

  const port = Number(process.env.SMTP_PORT || 587)
  const secure = process.env.SMTP_SECURE === 'true' || port === 465
  const from = (process.env.SMTP_FROM || user).trim()

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  })

  const subject = `[Atidi NRI Care] New ${details.requestTypeLabel} — ${details.name}`
  const text = [
    `New ${details.requestTypeLabel} received on Atidi NRI Care`,
    '',
    `Name: ${details.name}`,
    `Email: ${details.email}`,
    `Location: ${details.location}`,
    `Phone Number: ${details.phone}`,
    `Issue: ${details.issue}`,
    `Submitted At: ${details.submittedAt}`,
  ].join('\n')

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e2421;">
      <div style="background: #1a241f; color: #ffffff; padding: 20px 24px; border-radius: 10px 10px 0 0;">
        <h2 style="margin: 0; font-weight: 500;">New ${escapeHtml(details.requestTypeLabel)}</h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: rgba(255,255,255,0.75);">Atidi NRI Care Website Inquiry</p>
      </div>
      <div style="border: 1px solid #e6e2dc; border-top: none; border-radius: 0 0 10px 10px; padding: 20px 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 10px; font-weight: 600; color: #4a524d; border-bottom: 1px solid #f0ede8; width: 140px;">Name</td>
            <td style="padding: 8px 10px; border-bottom: 1px solid #f0ede8;">${escapeHtml(details.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 10px; font-weight: 600; color: #4a524d; border-bottom: 1px solid #f0ede8;">Email</td>
            <td style="padding: 8px 10px; border-bottom: 1px solid #f0ede8;">${escapeHtml(details.email)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 10px; font-weight: 600; color: #4a524d; border-bottom: 1px solid #f0ede8;">Location</td>
            <td style="padding: 8px 10px; border-bottom: 1px solid #f0ede8;">${escapeHtml(details.location)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 10px; font-weight: 600; color: #4a524d; border-bottom: 1px solid #f0ede8;">Phone Number</td>
            <td style="padding: 8px 10px; border-bottom: 1px solid #f0ede8;">${escapeHtml(details.phone)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 10px; font-weight: 600; color: #4a524d; border-bottom: 1px solid #f0ede8; vertical-align: top;">Issue</td>
            <td style="padding: 8px 10px; border-bottom: 1px solid #f0ede8; white-space: pre-wrap;">${escapeHtml(details.issue)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 10px; font-weight: 600; color: #4a524d;">Submitted At</td>
            <td style="padding: 8px 10px; color: #5b635f;">${escapeHtml(details.submittedAt)}</td>
          </tr>
        </table>
      </div>
    </div>
  `

  try {
    await transporter.sendMail({ from, to, replyTo: details.email, subject, text, html })
    return { sent: true }
  } catch (err: any) {
    console.error('[ConsultationEmail] Failed to send email:', err?.message || err)
    return { sent: false, error: err?.message || 'Email send failed' }
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = String(body?.name || '').trim()
    const email = String(body?.email || '').trim()
    const location = String(body?.location || '').trim()
    const phone = String(body?.phone || '').trim()
    const issue = String(body?.issue || '').trim()
    const requestTypeLabel = 'Consultation Request'
    const submittedAt = new Date().toISOString()

    if (!name || !email || !location || !phone || !issue) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 },
      )
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 },
      )
    }

    // 1. Save submission to PostgreSQL (visible in Payload Admin -> Consultation Requests table)
    const payload = await getPayload({ config })
    const created = await payload.create({
      collection: 'consultation-requests',
      overrideAccess: true,
      data: {
        name,
        email,
        location,
        phone,
        issue,
        status: 'new',
      },
    })

    // 2. Send email notification (non-blocking if SMTP is not configured yet)
    const emailResult = await sendConsultationEmail({
      requestTypeLabel,
      name,
      email,
      location,
      phone,
      issue,
      submittedAt,
    })

    return NextResponse.json({
      ok: true,
      id: created.id,
      emailSent: emailResult.sent,
    })
  } catch (err: any) {
    console.error('[ConsultationAPI] Error:', err?.message || err)
    return NextResponse.json(
      { error: 'Unable to submit request. Please try again.' },
      { status: 500 },
    )
  }
}
