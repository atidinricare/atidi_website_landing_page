'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, PhoneCall, MapPin, ChevronDown, ChevronUp } from 'lucide-react'
import { getImageUrl } from '@/lib/image-url'
import styles from './WhyAtidiClinics.module.css'

const INITIAL_HIGHLIGHTS = 2

const resolveImageUrl = (imageField) => {
  if (imageField && typeof imageField === 'object' && typeof imageField.url === 'string' && imageField.url.trim()) {
    return getImageUrl(imageField.url)
  }
  if (typeof imageField === 'string' && imageField.trim()) {
    return getImageUrl(imageField)
  }
  return ''
}

const DEFAULT_HIGHLIGHTS = [
  {
    title: 'Specialists for every need.',
    description:
      'Implantologists, a cosmetic dentist for veneers and smile makeovers, an orthodontist for braces and aligners, endodontists for root canals, oral surgeons and pediatric dentists.',
  },
  {
    title: 'Big savings.',
    description:
      'Implants, crowns and aligners typically cost 70–80% less than in the USA, often enough to cover your flight.',
  },
  {
    title: 'Short timelines.',
    description:
      'Most root canals, crowns, veneers and whitening are finished within one trip.',
  },
  {
    title: 'Same language, same comfort.',
    description:
      'Care in English, Telugu, Kannada, Tamil or Hindi, close to family.',
  },
]

const DEFAULT_CHECKLIST = [
  'Qualified specialists (MDS) for implants, orthodontics, root canals and surgery',
  'Sterilisation and infection-control standards',
  'Digital diagnostics: digital X-rays, intraoral scanners and CBCT where needed',
  'Written, itemised estimates with no hidden charges',
  'Patient feedback and treatment outcomes, reviewed regularly',
]

const WhyAtidiClinics = ({ data }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const eyebrow = data?.eyebrow || 'Dental Tourism in India'
  const heading = data?.heading || 'Why NRIs choose India for dental treatment'
  const intro =
    data?.intro ||
    'India has become one of the world’s leading destinations for dental tourism. Our partner clinics across South India have specialist dentists, modern equipment such as digital X-rays and 3D CBCT scanning, and are close to international airports with direct and one-stop flights from the USA. Many NRIs also get their dental work done during a trip home to see family.'

  const highlights =
    Array.isArray(data?.highlights) && data.highlights.length > 0
      ? data.highlights
      : DEFAULT_HIGHLIGHTS
  const visibleHighlights = isExpanded ? highlights : highlights.slice(0, INITIAL_HIGHLIGHTS)

  const showcaseImages = Array.isArray(data?.images)
    ? data.images
        .slice(0, 8)
        .map((item, idx) => ({
          id: item.id || `dental-img-${idx}`,
          src: resolveImageUrl(item.image),
          alt: item.alt || (typeof item.image === 'object' && item.image?.alt) || 'Atidi Dental Tourism in India',
          tag: item.tag || '',
          caption: item.caption || '',
        }))
        .filter((item) => Boolean(item.src))
    : []

  const safeIdx = showcaseImages.length > 0 ? Math.min(activeImageIdx, showcaseImages.length - 1) : 0
  const activeShowcase = showcaseImages[safeIdx] || null

  const vettingHeading =
    data?.vettingHeading || 'How we choose the best dental clinic and the best dentist for you'
  const vettingIntro =
    data?.vettingIntro ||
    '“Best” means the right specialist for your treatment, not the biggest billboard. Every Atidi partner clinic is checked on:'

  const checklist =
    Array.isArray(data?.vettingChecklist) && data.vettingChecklist.length > 0
      ? data.vettingChecklist.map((c) => (typeof c === 'string' ? c : c.item)).filter(Boolean)
      : DEFAULT_CHECKLIST

  const emergencyTitle = data?.emergencyTitle || 'Need an emergency dentist?'
  const emergencyText =
    data?.emergencyText ||
    'A broken tooth or sudden toothache during your India trip? Call or WhatsApp the Atidi desk and we will find you an emergency dentist in your city, usually the same day.'

  const nearMeTitle = data?.nearMeTitle || 'Searching for a “dentist near me”?'
  const nearMeText =
    data?.nearMeText ||
    'Whether you are visiting family or live in one of our partner cities, type your area into the search bar. We show the nearest certified dental clinic, its specialists and open appointment slots, so a “dental clinic near me” search ends with a confirmed booking.'

  const ctaLabel = data?.ctaLabel || 'Find a Dental Clinic Near Me'
  const ctaLink = data?.ctaLink || '#locations'
  const isExternal = ctaLink.startsWith('http')
  const isHash = ctaLink.startsWith('#')

  return (
    <section id="why-atidi-clinics" className={styles.section}>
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

        {activeShowcase && (
          <div className={styles.showcaseWrap}>
            <div className={styles.spotlightStage}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeShowcase.id}
                  className={styles.spotlightFrame}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <img
                    src={activeShowcase.src}
                    alt={activeShowcase.alt}
                    className={styles.spotlightImg}
                    loading="lazy"
                    decoding="async"
                  />
                  {activeShowcase.tag && (
                    <span className={styles.spotlightTag}>{activeShowcase.tag}</span>
                  )}
                  <div className={styles.spotlightOverlay}>
                    {activeShowcase.caption && (
                      <p className={styles.spotlightCaption}>{activeShowcase.caption}</p>
                    )}
                    {showcaseImages.length > 1 && (
                      <span className={styles.spotlightCounter}>
                        {safeIdx + 1} / {showcaseImages.length}
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {showcaseImages.length > 1 && (
              <div className={styles.filmstrip} role="tablist" aria-label="Dental tourism gallery">
                {showcaseImages.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeIdx}
                    className={`${styles.thumbBtn}${idx === safeIdx ? ` ${styles.thumbBtnActive}` : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                  >
                    <img src={img.src} alt={img.alt} className={styles.thumbImg} loading="lazy" decoding="async" />
                    {img.tag && <span className={styles.thumbTag}>{img.tag}</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className={styles.highlightsGrid}>
          {visibleHighlights.map((item, idx) => (
            <motion.div
              key={item.id || idx}
              className={styles.highlightCard}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx >= INITIAL_HIGHLIGHTS ? (idx - INITIAL_HIGHLIGHTS) * 0.06 : 0 }}
            >
              <h3 className={styles.highlightTitle}>{item.title}</h3>
              <p className={styles.highlightDesc}>{item.description}</p>
            </motion.div>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key="why-atidi-details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={styles.expandableWrap}
            >
              <div className={styles.lowerGrid}>
                <div className={styles.vettingCard}>
                  <h3 className={styles.vettingHeading}>{vettingHeading}</h3>
                  <p className={styles.vettingIntro}>{vettingIntro}</p>
                  <ul className={styles.checklist}>
                    {checklist.map((text, idx) => (
                      <li key={idx} className={styles.checklistItem}>
                        <CheckCircle2 size={18} className={styles.checkIcon} />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.sideCards}>
                  <div className={styles.infoCard}>
                    <div className={styles.infoIconWrap}>
                      <PhoneCall size={18} />
                    </div>
                    <h3 className={styles.infoTitle}>{emergencyTitle}</h3>
                    <p className={styles.infoText}>{emergencyText}</p>
                  </div>

                  <div className={styles.infoCard}>
                    <div className={styles.infoIconWrap}>
                      <MapPin size={18} />
                    </div>
                    <h3 className={styles.infoTitle}>{nearMeTitle}</h3>
                    <p className={styles.infoText}>{nearMeText}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={styles.actionsRow}>
          <button
            type="button"
            className={styles.readMoreBtn}
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
            {isExpanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
          </button>

          {ctaLabel && (
            isExternal ? (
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
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default WhyAtidiClinics
