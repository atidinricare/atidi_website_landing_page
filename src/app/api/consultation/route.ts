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
}): Promise<{ sent: boolean; provider?: string; skipped?: boolean; error?: string }> {
  const toRaw = (
    process.env.CONSULTATION_TO_EMAIL ||
    process.env.APPOINTMENTS_EMAIL ||
    'contact@atidinricare.com'
  ).trim()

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

  // Primary: Brevo Transactional HTTP API (no SMTP required)
  const brevoApiKey = process.env.BREVO_API_KEY?.trim()
  if (brevoApiKey) {
    const senderEmail = (
      process.env.BREVO_SENDER_EMAIL ||
      process.env.BREVO_SUPPORT_EMAIL ||
      'support@atidinricare.com'
    ).trim()
    const senderName = (
      process.env.BREVO_SENDER_NAME ||
      process.env.BREVO_ATIDI_NAME ||
      'ATIDI NRI CARE'
    ).trim()

    const recipients = toRaw
      .split(',')
      .map((addr) => addr.trim())
      .filter(Boolean)
      .map((addr) => ({ email: addr }))

    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          'api-key': brevoApiKey,
        },
        body: JSON.stringify({
          sender: { name: senderName, email: senderEmail },
          to: recipients,
          replyTo: { email: details.email, name: details.name },
          subject,
          htmlContent: html,
          textContent: text,
        }),
      })

      if (!response.ok) {
        const errorBody = await response.text().catch(() => '')
        console.error(`[ConsultationEmail] Brevo API error (${response.status}):`, errorBody)
        return { sent: false, provider: 'brevo', error: `Brevo API error (${response.status})` }
      }

      return { sent: true, provider: 'brevo' }
    } catch (err: any) {
      console.error('[ConsultationEmail] Brevo API request failed:', err?.message || err)
      return { sent: false, provider: 'brevo', error: err?.message || 'Brevo API request failed' }
    }
  }

  // Fallback: SMTP (only if BREVO_API_KEY is not set)
  const host = process.env.SMTP_HOST?.trim()
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.trim()

  if (!host || !user || !pass) {
    console.warn('[ConsultationEmail] Email not configured (set BREVO_API_KEY). Skipping email.')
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

  try {
    await transporter.sendMail({ from, to: toRaw, replyTo: details.email, subject, text, html })
    return { sent: true, provider: 'smtp' }
  } catch (err: any) {
    console.error('[ConsultationEmail] Failed to send SMTP email:', err?.message || err)
    return { sent: false, provider: 'smtp', error: err?.message || 'Email send failed' }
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
