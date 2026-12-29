'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Globe,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import RichText from './RichText'
import styles from './ServiceLanding.module.css'

const PHONE_DISPLAY = '+91 90309 91859'
const PHONE_HREF = 'tel:+919030991859'
const WHATSAPP_HREF = 'https://wa.me/919030991859'

const SmartCtaLink = ({ href, className, children }) => {
  if (!href) return null
  const isExternal = /^(https?:)?\/\//i.test(href) || href.startsWith('tel:') || href.startsWith('mailto:')
  if (isExternal) {
    return (
      <a
        href={href}
        className={className}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

const renderTextOrRich = (value) => {
  if (!value) return null
  if (typeof value === 'string') {
    return value
      .split(/\n+/)
      .filter(Boolean)
      .map((para, i) => <p key={i}>{para}</p>)
  }
  return <RichText content={value} />
}

export default function ServiceLandingClient({ data, backHref = '/#treatments', backLabel = 'Back to Treatments' }) {
  const [openFaq, setOpenFaq] = useState(null)

  const hero = data.hero
  const intro = data.intro
  const overview = data.overview
  const benefits = data.benefits
  const midCta = data.midCta
  const calloutSection = data.calloutSection
  const optionsSection = data.optionsSection
  const pricing = data.pricing
  const steps = data.steps
  const nriSection = data.nriSection
  const candidateSection = data.candidateSection
  const whyChoose = data.whyChoose
  const faqs = data.faqs || []
  const closing = data.closing

  return (
    <div className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroGlow} />
        <div className={styles.container}>
          {backHref && (
            <div className={styles.backRow}>
              <a href={backHref} className={styles.backLink}>
                <ArrowLeft size={15} />
                <span>{backLabel}</span>
              </a>
            </div>
          )}
          <motion.div
            className={styles.heroInner}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            {hero.eyebrow && <span className={styles.eyebrow}>{hero.eyebrow}</span>}
            <h1 className={styles.heroTitle}>{hero.headline}</h1>
            {hero.subheadline && <p className={styles.heroSub}>{hero.subheadline}</p>}
            <div className={styles.heroActions}>
              {hero.ctaPrimary?.label && (
                <SmartCtaLink href={hero.ctaPrimary.link || '/consultation'} className={styles.primaryBtn}>
                  <Calendar size={18} />
                  <span>{hero.ctaPrimary.label}</span>
                </SmartCtaLink>
              )}
              {hero.ctaSecondary?.label && (
                <SmartCtaLink href={hero.ctaSecondary.link || WHATSAPP_HREF} className={styles.secondaryBtn}>
                  <MessageCircle size={18} />
                  <span>{hero.ctaSecondary.label}</span>
                </SmartCtaLink>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRO + OVERVIEW */}
      {(intro || overview) && (
        <section className={styles.sectionLight}>
          <div className={styles.container}>
            {intro && (
              <div className={styles.introGrid}>
                <div>
                  {intro.eyebrow && <span className={styles.eyebrowDark}>{intro.eyebrow}</span>}
                  {intro.heading && <h2 className={styles.sectionHeading}>{intro.heading}</h2>}
                </div>
                <div className={styles.prose}>{renderTextOrRich(intro.content)}</div>
              </div>
            )}

            {overview && (
              <div className={styles.overviewCard}>
                <div className={styles.overviewIcon}>
                  <Sparkles size={22} />
                </div>
                <div>
                  {overview.heading && <h2 className={styles.cardHeading}>{overview.heading}</h2>}
                  <div className={styles.prose}>{renderTextOrRich(overview.content)}</div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* BENEFITS */}
      {benefits && benefits.items?.length > 0 && (
        <section className={styles.sectionCream}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrowDark}>{benefits.eyebrow || 'Key Advantages'}</span>
              <h2 className={styles.sectionHeading}>{benefits.heading}</h2>
            </div>

            <div className={styles.benefitsGrid}>
              {benefits.items.map((item, idx) => (
                <motion.div
                  key={item.title || idx}
                  className={styles.benefitCard}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                >
                  <div className={styles.benefitIcon}>
                    <CheckCircle2 size={19} />
                  </div>
                  <h3 className={styles.benefitTitle}>{item.title}</h3>
                  {item.description && (
                    <div className={styles.benefitDesc}>{renderTextOrRich(item.description)}</div>
                  )}
                </motion.div>
              ))}
            </div>

            {midCta && (
              <div className={styles.inlineCta}>
                <div className={styles.inlineCtaText}>
                  <Phone size={20} className={styles.inlineCtaIcon} />
                  <div>
                    <strong>{midCta.heading}</strong>
                    {midCta.subheading && <p>{midCta.subheading}</p>}
                  </div>
                </div>
                <SmartCtaLink
                  href={midCta.button?.link || PHONE_HREF}
                  className={styles.inlineCtaBtn}
                >
                  {midCta.button?.label || `Call ${PHONE_DISPLAY}`}
                </SmartCtaLink>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TREATMENT OPTIONS (OPTIONAL) */}
      {optionsSection && optionsSection.items?.length > 0 && (
        <section className={styles.sectionLight}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrowDark}>
                {optionsSection.eyebrow || 'Treatment Options'}
              </span>
              <h2 className={styles.sectionHeading}>{optionsSection.heading}</h2>
            </div>

            <div className={styles.optionsGrid}>
              {optionsSection.items.map((opt, idx) => (
                <motion.div
                  key={opt.title || idx}
                  className={styles.optionCard}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.25) }}
                >
                  <span className={styles.optionNum}>{String(idx + 1).padStart(2, '0')}</span>
                  <h3 className={styles.optionTitle}>{opt.title}</h3>
                  {opt.description && (
                    <div className={styles.optionDesc}>{renderTextOrRich(opt.description)}</div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OPTIONAL CALLOUT CARD (e.g. Comfort / Pain Relief) */}
      {calloutSection && (
        <section className={styles.sectionLight}>
          <div className={styles.container}>
            <div className={styles.overviewCard} style={{ marginTop: 0 }}>
              <div className={styles.overviewIcon}>
                <ShieldCheck size={22} />
              </div>
              <div>
                {calloutSection.eyebrow && (
                  <span className={styles.eyebrowDark}>{calloutSection.eyebrow}</span>
                )}
                {calloutSection.heading && (
                  <h2 className={styles.cardHeading}>{calloutSection.heading}</h2>
                )}
                <div className={styles.prose}>{renderTextOrRich(calloutSection.content)}</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PRICING TABLE */}
      {pricing && pricing.rows?.length > 0 && (
        <section
          className={
            optionsSection?.items?.length || calloutSection
              ? styles.sectionCream
              : styles.sectionLight
          }
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrowDark}>{pricing.eyebrow || 'Transparent Pricing'}</span>
              <h2 className={styles.sectionHeading}>{pricing.heading}</h2>
              {pricing.intro && <p className={styles.sectionSub}>{pricing.intro}</p>}
            </div>

            <div className={styles.priceTableWrap}>
              <table className={styles.priceTable}>
                <thead>
                  <tr>
                    <th>Treatment / Option</th>
                    <th>Indicative Cost in Hyderabad (INR)</th>
                    {pricing.rows.some((r) => r.usaCost) && <th>USA / UK Cost</th>}
                  </tr>
                </thead>
                <tbody>
                  {pricing.rows.map((row, idx) => (
                    <tr key={row.id || idx}>
                      <td className={styles.priceTreatment}>{row.treatment}</td>
                      <td className={styles.priceAmount}>{row.indiaCost}</td>
                      {pricing.rows.some((r) => r.usaCost) && <td>{row.usaCost || '—'}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {pricing.disclaimer && <p className={styles.priceNote}>{pricing.disclaimer}</p>}
          </div>
        </section>
      )}

      {/* STEP-BY-STEP PROCEDURE */}
      {steps && steps.items?.length > 0 && (
        <section className={styles.sectionDark}>
          <div className={styles.container}>
            <div className={styles.sectionHeaderDark}>
              <span className={styles.eyebrow}>Treatment Journey</span>
              <h2 className={styles.sectionHeadingDark}>{steps.heading}</h2>
            </div>

            <div className={styles.stepsGrid}>
              {steps.items.map((step, idx) => (
                <motion.div
                  key={step.title || idx}
                  className={styles.stepCard}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                >
                  <span className={styles.stepNum}>{String(idx + 1).padStart(2, '0')}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <div className={styles.stepDesc}>{renderTextOrRich(step.description)}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NRI PATIENTS + WHO IS A GOOD CANDIDATE */}
      {(nriSection || candidateSection) && (
        <section className={styles.sectionCream}>
          <div className={styles.container}>
            <div
              className={
                nriSection && candidateSection ? styles.dualGrid : styles.singleInfoWrap
              }
            >
              {nriSection && (
                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>
                    <Globe size={22} />
                  </div>
                  <span className={styles.eyebrowDark}>{nriSection.eyebrow || 'NRI Care'}</span>
                  <h2 className={styles.cardHeading}>{nriSection.heading}</h2>
                  <div className={styles.prose}>{renderTextOrRich(nriSection.content)}</div>
                </div>
              )}

              {candidateSection && (
                <div className={styles.infoCard}>
                  <div className={styles.infoIconAccent}>
                    <ShieldCheck size={22} />
                  </div>
                  <span className={styles.eyebrowDark}>
                    {candidateSection.eyebrow || 'Eligibility'}
                  </span>
                  <h2 className={styles.cardHeading}>{candidateSection.heading}</h2>
                  <div className={styles.prose}>{renderTextOrRich(candidateSection.content)}</div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* WHY CHOOSE ATIDI */}
      {whyChoose && whyChoose.items?.length > 0 && (
        <section className={styles.sectionLight}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrowDark}>Atidi NRI Care</span>
              <h2 className={styles.sectionHeading}>{whyChoose.heading}</h2>
            </div>

            <div className={styles.whyList}>
              {whyChoose.items.map((item, idx) => (
                <div key={item.title || idx} className={styles.whyItem}>
                  <CheckCircle2 size={20} className={styles.whyIcon} />
                  <div>
                    <span className={styles.whyTitle}>{item.title}</span>
                    {item.description && (
                      <div className={styles.whyDesc}>{renderTextOrRich(item.description)}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQS */}
      {faqs.length > 0 && (
        <section className={styles.sectionCream}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrowDark}>FAQ</span>
              <h2 className={styles.sectionHeading}>Frequently Asked Questions</h2>
            </div>

            <div className={styles.faqList}>
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={faq.q || idx}
                    className={`${styles.faqItem} ${isOpen ? styles.faqOpen : ''}`}
                  >
                    <button
                      type="button"
                      className={styles.faqBtn}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span className={styles.faqNum}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className={styles.faqQuestion}>{faq.q}</span>
                      <ChevronDown
                        size={18}
                        className={`${styles.faqChevron} ${isOpen ? styles.faqChevronOpen : ''}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          className={styles.faqAnswerWrap}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className={styles.faqAnswer}>{renderTextOrRich(faq.a)}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CLOSING CTA */}
      {closing && (
        <section className={styles.closingSection}>
          <div className={styles.container}>
            <div className={styles.closingCard}>
              <span className={styles.eyebrow}>Get Started</span>
              <h2 className={styles.closingTitle}>{closing.heading}</h2>
              {closing.subheading && <p className={styles.closingSub}>{closing.subheading}</p>}
              <div className={styles.closingActions}>
                <SmartCtaLink
                  href={closing.button?.link || '/consultation'}
                  className={styles.primaryBtn}
                >
                  <Calendar size={18} />
                  <span>{closing.button?.label || 'Book Your Implant Consultation'}</span>
                </SmartCtaLink>
                <a href={PHONE_HREF} className={styles.secondaryBtn}>
                  <Phone size={18} />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryBtn}
                >
                  <MessageCircle size={18} />
                  <span>{closing.whatsappLabel || 'WhatsApp Your X-ray'}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
