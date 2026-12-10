'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, FileText, FolderSync, UserCheck } from 'lucide-react'
import styles from './AboutAtidi.module.css'

const DEFAULT_PILLARS = [
  'Vetted, certified partner hospitals only',
  'Written cost estimates before treatment',
  'One digital record shared by your Indian and US dentists',
  'A dedicated coordinator from first call to final check-up',
]

const PILLAR_ICONS = [ShieldCheck, FileText, FolderSync, UserCheck]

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
      </div>
    </section>
  )
}

export default AboutAtidi
