'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, FileText, FolderSync, UserCheck } from 'lucide-react'
import { getImageUrl } from '@/lib/image-url'
import styles from './AboutAtidi.module.css'

const DEFAULT_PILLARS = [
  'Vetted, certified partner hospitals only',
  'Written cost estimates before treatment',
  'One digital record shared by your Indian and US dentists',
  'A dedicated coordinator from first call to final check-up',
]

const PILLAR_ICONS = [ShieldCheck, FileText, FolderSync, UserCheck]

const resolveImageUrl = (imageField) => {
  if (imageField && typeof imageField === 'object' && typeof imageField.url === 'string' && imageField.url.trim()) {
    return getImageUrl(imageField.url)
  }
  if (typeof imageField === 'string' && imageField.trim()) {
    return getImageUrl(imageField)
  }
  return ''
}

const AboutAtidi = ({ data }) => {
  const eyebrow = data?.eyebrow || 'About Atidi'
  const heading = data?.heading || 'Built for NRIs. Open to everyone.'
  const paragraph1 =
    data?.paragraph1 ||
    'Atidi started with one goal: make trusted, high-quality dental care in India simple for NRIs. We soon saw that patients across India face the same problems: knowing which clinic to trust, getting clear prices and getting consistent quality.'
  const paragraph2 =
    data?.paragraph2 ||
    'So Atidi was built to close those gaps for everyone. We bring together vetted clinics, transparent pricing and organised digital records, and for NRIs we add one more thing: follow-up care in the USA. Whether you live in India or fly in from New Jersey, you get the same standard of care.'

  const pillars =
    Array.isArray(data?.pillars) && data.pillars.length > 0
      ? data.pillars.map((p) => (typeof p === 'string' ? p : p.text)).filter(Boolean)
      : DEFAULT_PILLARS

  const sectionImages = Array.isArray(data?.images)
    ? data.images
        .slice(0, 10)
        .map((item, idx) => ({
          id: item.id || `about-img-${idx}`,
          src: resolveImageUrl(item.image),
          alt: item.alt || (typeof item.image === 'object' && item.image?.alt) || 'Atidi NRI Care',
          caption: item.caption || '',
        }))
        .filter((item) => Boolean(item.src))
    : []

  const galleryCountClass =
    sectionImages.length === 1
      ? styles.galleryOne
      : sectionImages.length === 2
        ? styles.galleryTwo
        : sectionImages.length === 3
          ? styles.galleryThree
          : styles.galleryFour

  return (
    <section id="about-atidi" className={styles.section}>
      <div className={styles.bg} />
      <div className={styles.bgGradient} />

      <div className={styles.container}>
        <div className={styles.split}>
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h2 className={styles.heading}>{heading}</h2>
            <p className={styles.body}>{paragraph1}</p>
            <p className={styles.body}>{paragraph2}</p>
          </motion.div>

          <div className={styles.right}>
            {pillars.map((text, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length]
              return (
                <motion.div
                  key={idx}
                  className={styles.pillarCard}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className={styles.pillarIcon}>
                    <Icon size={20} />
                  </div>
                  <p className={styles.pillarText}>{text}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {sectionImages.length > 0 && (
          <div className={`${styles.gallery} ${galleryCountClass}`}>
            {sectionImages.map((img, idx) => (
              <motion.figure
                key={img.id}
                className={`${styles.galleryItem}${sectionImages.length === 3 && idx === 0 ? ` ${styles.galleryFeatured}` : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
              >
                <div className={styles.imageFrame}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={styles.galleryImg}
                    loading="lazy"
                  />
                </div>
                {img.caption && (
                  <figcaption className={styles.galleryCaption}>{img.caption}</figcaption>
                )}
              </motion.figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default AboutAtidi
