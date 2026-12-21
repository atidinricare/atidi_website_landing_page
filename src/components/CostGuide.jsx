'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react'
import styles from './CostGuide.module.css'

const INITIAL_ROWS = 2
const LOAD_MORE_STEP = 4
const NOTE_WORD_LIMIT = 20

const truncateWords = (text, limit) => {
  if (!text || typeof text !== 'string') return { preview: '', isTruncated: false }
  const words = text.trim().split(/\s+/)
  if (words.length <= limit) return { preview: text, isTruncated: false }
  return { preview: `${words.slice(0, limit).join(' ')}...`, isTruncated: true }
}

const DEFAULT_ROWS = [
  { treatment: 'Single dental implant (implant + crown)', indiaCost: '₹25,000 – ₹60,000', link: '' },
  { treatment: 'All-on-4 dental implants (per arch)', indiaCost: '₹1,25,000 – ₹4,50,000', link: '' },
  { treatment: 'Full mouth dental implants (both arches)', indiaCost: '₹2,50,000 – ₹10,00,000+', link: '' },
  { treatment: 'Root canal treatment (per tooth)', indiaCost: '₹3,500 – ₹10,000', link: '' },
  { treatment: 'Root canal + crown', indiaCost: '₹8,000 – ₹25,000', link: '' },
  { treatment: 'Dental crown — PFM / Zirconia / E-max', indiaCost: '₹4,000 – ₹8,000 / ₹10,000 – ₹20,000 / ₹14,000 – ₹25,000', link: '' },
  { treatment: 'Dental veneers (per tooth) — composite / porcelain', indiaCost: '₹5,000 – ₹10,000 / ₹12,000 – ₹30,000', link: '' },
  { treatment: 'Smile makeover (6–10 teeth)', indiaCost: '₹60,000 – ₹3,00,000', link: '' },
  { treatment: 'Clear aligners (full course)', indiaCost: '₹60,000 – ₹2,50,000', link: '' },
  { treatment: 'Invisalign (full course)', indiaCost: '₹1,50,000 – ₹4,00,000', link: '' },
  { treatment: 'Metal braces / ceramic braces', indiaCost: '₹25,000 – ₹45,000 / ₹40,000 – ₹70,000', link: '' },
  { treatment: 'Teeth whitening (in-clinic)', indiaCost: '₹6,000 – ₹20,000', link: '' },
  { treatment: 'Complete dentures (per set)', indiaCost: '₹15,000 – ₹50,000', link: '' },
  { treatment: 'Wisdom tooth extraction — simple / impacted', indiaCost: '₹2,000 – ₹5,000 / ₹5,000 – ₹15,000', link: '' },
]

const DEFAULT_NOTES = [
  {
    title: 'What decides dental implants cost?',
    description:
      'Four things: the implant brand (Korean, Swiss or US systems like Osstem, Straumann or Nobel Biocare), the crown material, whether you need a bone graft or sinus lift, and how many implants are placed. For full mouth dental implants, choosing All-on-4 rather than six or eight implants per arch usually brings the cost down a lot. Your Atidi coordinator sends you a brand-wise comparison before you book.',
  },
  {
    title: 'Invisalign cost vs other clear aligners',
    description:
      'Invisalign is the best-known brand. Other clear aligners, including Indian-made systems, straighten teeth the same way and usually cost less. For mild to moderate cases, your orthodontist can tell you whether a lower-cost aligner will give you the same result.',
  },
]

const CostGuide = ({ data }) => {
  const eyebrow = data?.eyebrow || 'Transparent Pricing'
  const heading = data?.heading || 'Dental treatment cost in India, a clear guide for NRIs'
  const intro =
    data?.intro ||
    'Treatment at an Atidi partner dental clinic costs a fraction of US fees, for the same materials and implant brands. The ranges below show typical costs across our partner clinics. Your final quote depends on your X-rays, the materials you choose and how many teeth are treated, and you get it in writing before treatment starts.'
  const rows = Array.isArray(data?.rows) && data.rows.length > 0 ? data.rows : DEFAULT_ROWS
  const [visibleCount, setVisibleCount] = useState(INITIAL_ROWS)
  const [expandedNotes, setExpandedNotes] = useState({})
  const toggleNote = (key) => {
    setExpandedNotes((prev) => ({ ...prev, [key]: !prev[key] }))
  }
  const visibleRows = rows.slice(0, visibleCount)
  const hasMore = visibleCount < rows.length
  const isExpanded = visibleCount > INITIAL_ROWS
  const remaining = Math.max(rows.length - visibleCount, 0)
  const hasUsaCost = rows.some((row) => Boolean(row?.usaCost && String(row.usaCost).trim()))
  const disclaimer =
    data?.disclaimer ||
    'Indicative ranges only. Prices vary slightly by city and clinic; US figures vary by state and insurance.'
  const notes = Array.isArray(data?.notes) && data.notes.length > 0 ? data.notes : DEFAULT_NOTES
  const ctaLabel = data?.ctaLabel || 'Get My Free Treatment Estimate'
  const rawCtaLink = data?.ctaLink?.trim()
  const ctaLink =
    !rawCtaLink || rawCtaLink === 'https://app.atidinricare.com/'
      ? '/consultation?type=estimate'
      : rawCtaLink
  const isExternal = ctaLink.startsWith('http')
  const isHash = ctaLink.startsWith('#')

  return (
    <section id="cost-guide" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.eyebrow}>{eyebrow}</span>
          <h2 className={styles.heading}>{heading}</h2>
          <p className={styles.intro}>{intro}</p>
        </motion.div>

        <motion.div
          className={styles.tableWrap}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Treatment</th>
                <th>Indicative cost at partner clinics (INR)</th>
                {hasUsaCost && <th>Approx. cost in USA (USD)</th>}
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row, idx) => (
                <tr key={row.id || idx}>
                  <td className={styles.treatmentCell}>
                    {row.link ? (
                      <Link href={row.link} className={styles.treatmentLink}>
                        {row.treatment}
                      </Link>
                    ) : (
                      row.treatment
                    )}
                  </td>
                  <td className={styles.indiaCell}>{row.indiaCost}</td>
                  {hasUsaCost && <td className={styles.usaCell}>{row.usaCost || ''}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {(hasMore || isExpanded) && (
          <div className={styles.tableActions}>
            {hasMore && (
              <button
                type="button"
                className={styles.seeMoreBtn}
                onClick={() => setVisibleCount((prev) => Math.min(prev + LOAD_MORE_STEP, rows.length))}
              >
                <span>See More</span>
                <span className={styles.remainingBadge}>+{Math.min(LOAD_MORE_STEP, remaining)}</span>
                <ChevronDown size={16} />
              </button>
            )}
            {isExpanded && (
              <button
                type="button"
                className={styles.hideBtn}
                onClick={() => setVisibleCount(INITIAL_ROWS)}
              >
                <span>Hide</span>
                <ChevronUp size={16} />
              </button>
            )}
          </div>
        )}

        {disclaimer && <p className={styles.disclaimer}>{disclaimer}</p>}

        {notes.length > 0 && (
          <div className={styles.notesGrid}>
            {notes.map((note, idx) => {
              const noteKey = note.id || idx
              const isNoteExpanded = Boolean(expandedNotes[noteKey])
              const { preview, isTruncated } = truncateWords(note.description, NOTE_WORD_LIMIT)

              return (
                <motion.div
                  key={noteKey}
                  className={styles.noteCard}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <h3 className={styles.noteTitle}>{note.title}</h3>
                  <p className={styles.noteBody}>
                    {isNoteExpanded || !isTruncated ? note.description : preview}
                  </p>
                  {isTruncated && (
                    <button
                      type="button"
                      className={styles.noteToggleBtn}
                      onClick={() => toggleNote(noteKey)}
                      aria-expanded={isNoteExpanded}
                    >
                      <span>{isNoteExpanded ? 'View Less' : 'View More'}</span>
                      {isNoteExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>
                  )}
                </motion.div>
              )
            })}
          </div>
        )}

        {ctaLabel && (
          <div className={styles.ctaWrap}>
            {isExternal ? (
              <a
                href={ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaButton}
              >
                <span>{ctaLabel}</span>
                <ArrowRight size={18} />
              </a>
            ) : isHash ? (
              <a href={ctaLink} className={styles.ctaButton}>
                <span>{ctaLabel}</span>
                <ArrowRight size={18} />
              </a>
            ) : (
              <Link href={ctaLink} className={styles.ctaButton}>
                <span>{ctaLabel}</span>
                <ArrowRight size={18} />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default CostGuide
