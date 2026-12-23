'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react'
import { getImageUrl } from '@/lib/image-url'
import styles from './ConsultationForm.module.css'

const DEFAULT_PERKS = [
  '100% free consultation & written cost estimate',
  'Vetted MDS specialists across 23 South Indian cities',
  'Seamless follow-up care across 10 US states',
]

const resolveLogoSrc = (logoField) => {
  if (logoField && typeof logoField === 'object' && typeof logoField.url === 'string' && logoField.url.trim()) {
    return getImageUrl(logoField.url)
  }
  if (typeof logoField === 'string' && logoField.trim()) {
    return getImageUrl(logoField)
  }
  return getImageUrl('/AthidiLogo.webp')
}

const ConsultationFormClient = ({ initialType = 'consultation', data }) => {
  const [requestType] = useState(
    initialType === 'estimate' ? 'estimate' : 'consultation',
  )
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    phone: '',
    issue: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const isEstimate = requestType === 'estimate'
  const logoSrc = resolveLogoSrc(data?.logo)
  const eyebrow = data?.eyebrow || 'Free Teleconsultation'
  const heading = data?.heading || 'Book your free dental consultation.'
  const subtitle =
    data?.subtitle ||
    'Share a few details about your dental concern. Our care coordinator will reach out with a clear plan, specialist options, and written cost estimate.'
  const perks =
    Array.isArray(data?.perks) && data.perks.length > 0
      ? data.perks.map((p) => (typeof p === 'string' ? p : p.text)).filter(Boolean)
      : DEFAULT_PERKS
  const phoneLabel = data?.phoneLabel || 'Need immediate help? Call or WhatsApp'
  const phoneNumber = data?.phoneNumber || '+91 90309 91859'
  const phoneHref = `tel:${phoneNumber.replace(/[^+\d]/g, '')}`
  const whatsappNumber = (data?.whatsappNumber || '919030991859').replace(/\D/g, '')
  const nameLabel = data?.nameLabel || 'Name'
  const namePlaceholder = data?.namePlaceholder || 'Enter your full name'
  const emailLabel = data?.emailLabel || 'Email'
  const emailPlaceholder = data?.emailPlaceholder || 'e.g. name@example.com'
  const locationLabel = data?.locationLabel || 'Location'
  const locationPlaceholder = data?.locationPlaceholder || 'e.g. New Jersey, USA or Hyderabad, India'
  const phoneFieldLabel = data?.phoneFieldLabel || 'Phone Number'
  const phonePlaceholder = data?.phonePlaceholder || 'e.g. +1 (555) 123-4567 or +91 98765 43210'
  const issueLabel = data?.issueLabel || 'What is the issue?'
  const issuePlaceholder =
    data?.issuePlaceholder ||
    'Describe your dental issue or treatment needed (e.g. dental implants, root canal, veneers, aligners...)'
  const submitLabel = data?.submitLabel || 'Book Free Consultation'
  const privacyNote =
    data?.privacyNote ||
    'Your information is kept confidential and used only to coordinate your dental care.'
  const successTitleTemplate = data?.successTitle || 'Thank you, {name}!'
  const successMessageTemplate =
    data?.successMessage ||
    `We've received your ${isEstimate ? 'free estimate' : 'free consultation'} request. Our Atidi care coordinator will contact you shortly on {phone}.`
  const successButtonLabel = data?.successButtonLabel || 'Submit Another Request'

  const fillTemplate = (tpl) =>
    String(tpl || '')
      .replace(/\{name\}/gi, formData.name.trim())
      .replace(/\{phone\}/gi, formData.phone.trim())
      .replace(/\{email\}/gi, formData.email.trim())

  const renderSuccessMessage = () => {
    const template = String(successMessageTemplate || '')
    const parts = template.split(/(\{phone\})/gi)
    return parts.map((part, idx) =>
      part.toLowerCase() === '{phone}' ? (
        <strong key={idx}>{formData.phone.trim()}</strong>
      ) : (
        <span key={idx}>{fillTemplate(part)}</span>
      ),
    )
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const emailTrimmed = formData.email.trim()
    if (
      !formData.name.trim() ||
      !emailTrimmed ||
      !formData.location.trim() ||
      !formData.phone.trim() ||
      !formData.issue.trim()
    ) {
      setError('Please fill in your name, email, location, phone number, and dental issue.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setError('Please enter a valid email address.')
      return
    }

    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, type: requestType }),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error || 'Something went wrong. Please try again.')
      }
      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Unable to submit right now. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const whatsappText = encodeURIComponent(
    `Hello Atidi NRI Care! I would like a ${isEstimate ? 'Free Treatment Estimate' : 'Free Consultation'}.\n\nName: ${formData.name}\nLocation: ${formData.location}\nPhone: ${formData.phone}\nDental Issue: ${formData.issue}`,
  )

  return (
    <div className={styles.page}>
      <div className={styles.wrapper}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>

        <motion.div
          className={styles.cardGrid}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Left Brand & Info Panel */}
          <div className={styles.brandPanel}>
            <div>
              <span className={styles.eyebrow}>{eyebrow}</span>
              <h1 className={styles.heading}>{heading}</h1>
              <p className={styles.subtitle}>{subtitle}</p>

              <ul className={styles.perksList}>
                {perks.map((perk, idx) => (
                  <li key={idx} className={styles.perkItem}>
                    <CheckCircle2 size={18} className={styles.perkIcon} />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.directContact}>
              <span className={styles.directLabel}>{phoneLabel}</span>
              <a href={phoneHref} className={styles.directPhone}>
                {phoneNumber}
              </a>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className={styles.formPanel}>
            {submitted ? (
              <div className={styles.successBox}>
                <div className={styles.successIcon}>
                  <CheckCircle2 size={32} />
                </div>
                <h2 className={styles.successTitle}>{fillTemplate(successTitleTemplate)}</h2>
                <p className={styles.successText}>{renderSuccessMessage()}</p>
                <div className={styles.successActions}>
                  <button
                    type="button"
                    className={styles.resetBtn}
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({ name: '', email: '', location: '', phone: '', issue: '' })
                    }}
                  >
                    {successButtonLabel}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="consultation-name" className={styles.label}>
                      <User size={15} className={styles.labelIcon} />
                      <span>{nameLabel}</span>
                      <span className={styles.required}>*</span>
                    </label>
                    <input
                      id="consultation-name"
                      name="name"
                      type="text"
                      required
                      placeholder={namePlaceholder}
                      className={styles.input}
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="consultation-email" className={styles.label}>
                      <Mail size={15} className={styles.labelIcon} />
                      <span>{emailLabel}</span>
                      <span className={styles.required}>*</span>
                    </label>
                    <input
                      id="consultation-email"
                      name="email"
                      type="email"
                      required
                      placeholder={emailPlaceholder}
                      className={styles.input}
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="consultation-location" className={styles.label}>
                      <MapPin size={15} className={styles.labelIcon} />
                      <span>{locationLabel}</span>
                      <span className={styles.required}>*</span>
                    </label>
                    <input
                      id="consultation-location"
                      name="location"
                      type="text"
                      required
                      placeholder={locationPlaceholder}
                      className={styles.input}
                      value={formData.location}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="consultation-phone" className={styles.label}>
                      <Phone size={15} className={styles.labelIcon} />
                      <span>{phoneFieldLabel}</span>
                      <span className={styles.required}>*</span>
                    </label>
                    <input
                      id="consultation-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder={phonePlaceholder}
                      className={styles.input}
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="consultation-issue" className={styles.label}>
                      <MessageSquare size={15} className={styles.labelIcon} />
                      <span>{issueLabel}</span>
                      <span className={styles.required}>*</span>
                    </label>
                    <textarea
                      id="consultation-issue"
                      name="issue"
                      required
                      placeholder={issuePlaceholder}
                      className={styles.textarea}
                      value={formData.issue}
                      onChange={handleChange}
                    />
                  </div>

                  {error && <p className={styles.errorMsg}>{error}</p>}

                  <button type="submit" className={styles.submitBtn} disabled={submitting}>
                    <Send size={17} />
                    <span>{submitting ? 'Submitting...' : submitLabel}</span>
                  </button>

                  <p className={styles.privacyNote}>{privacyNote}</p>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ConsultationFormClient
