'use client'
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import styles from './FAQ.module.css';

const INITIAL_COUNT = 5;

const fallbackFaqs = [
  {
    question: 'Is Atidi only for NRI patients?',
    answer: [
      'Not at all — Atidi is designed for everyone.',
      'While we initially set out to simplify access to trusted, high-quality dental care for NRIs, we quickly recognized that the same challenges — finding reliable clinics, transparent pricing, and consistent quality — are faced by patients across India.',
      'Atidi was built to address these gaps, making dependable, world-class dental care accessible to anyone who values trust, transparency, and excellence.',
    ],
  },
  {
    question: 'Why Atidi?',
    answer: [
      "If you're an NRI, finding a good dental hospital during a short trip to India can be difficult. Online reviews aren't always reliable, so getting a trusted recommendation matters.",
      'Atidi helps you connect with top-quality dental hospitals in India that follow international standards. We take care of everything — booking appointments, coordinating with clinics, keeping your records, and even follow-up care in the USA.',
      "With Atidi, you don't have to worry about being overcharged or getting unnecessary treatments. We offer fixed, transparent pricing with no hidden fees, and our care managers make sure you receive the right treatment.",
      'You also get 24/7 free teleconsultation with our dentists for any questions.',
    ],
  },
  {
    question: 'How do you ensure the quality of treatment?',
    answer: [
      'We carefully vet every partner clinic for infrastructure, hygiene protocols, and equipment standards to ensure a safe and reliable environment.',
      'Each procedure is overseen by our dedicated care managers, who monitor treatment quality and patient experience throughout the process.',
      'All treatments are performed by MDS-qualified dentists with advanced specialization, using high-quality, standardized materials that meet international benchmarks.',
    ],
  },
  {
    question: 'What happens if I need follow-up care after I return?',
    answer: [
      'All your dental records are securely digitized and accessible across our network of partner clinics, allowing you to visit any nearby affiliated clinic in the U.S. for continued care.',
      'We offer same-day appointments for our patients whenever possible, ensuring timely support.',
      'In addition, you have access to our 24/7 free teleconsultation service, where you can connect with a qualified dentist for follow-ups or any additional questions.',
    ],
  },
  {
    question: 'How does pricing compare internationally?',
    answer: [
      'Dental care in the United States can cost 70–90% more than equivalent treatments in India, without a corresponding difference in clinical outcomes.',
      'At our partner clinics, pricing is standardized, transparent, and determined by the quality of materials and clinical requirements. Each treatment plan is carefully overseen by our dedicated care managers to ensure absolute fairness, with no unnecessary procedures or inflated costs.',
      'There are no hidden charges — only clear, upfront pricing. Even after accounting for travel, most patients realize significant savings while receiving world-class care.',
    ],
  },
  {
    question: 'How long do treatments usually take?',
    answer: [
      'Treatment timelines vary depending on the complexity of the procedure. Many routine treatments can be completed within a single day, while more advanced procedures — such as dental implants or full-mouth rehabilitation — may take between 1 to 7 days, occasionally followed by a scheduled review visit.',
      'Our team works closely with you to design an efficient treatment plan, often allowing you to seamlessly combine care with travel.',
      'A detailed, personalized timeline is shared with you during your initial consultation, ensuring complete clarity before you begin.',
    ],
  },
  {
    question: 'Do you help coordinate everything for my visit?',
    answer: [
      'Yes — every aspect of your journey is thoughtfully coordinated for a seamless experience. Once your appointment is confirmed, you are assigned a dedicated care manager (a qualified dentist) who serves as your single point of contact throughout your treatment.',
      'Your care manager works closely with the clinic to ensure priority scheduling and a smooth, wait-free arrival. They also oversee each stage of your treatment to maintain the highest standards of quality and consistency.',
      'Our team remains available to you 24/7 via phone, email, or WhatsApp, ensuring you have continuous support at every step of your journey.',
    ],
  },
];

const formatNumber = (num) => String(num).padStart(2, '0');

const FAQ = ({ faqs: faqsProp, faqBlock } = {}) => {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);
  const loadMoreRef = useRef(null);
  const shouldScrollOnCollapseRef = useRef(false);

  const activeFaqs = faqsProp && faqsProp.length > 0 ? faqsProp : fallbackFaqs;
  const visibleFaqs = showAll ? activeFaqs : activeFaqs.slice(0, INITIAL_COUNT);
  const hasMore = activeFaqs.length > INITIAL_COUNT;
  const remaining = Math.max(activeFaqs.length - INITIAL_COUNT, 0);

  const handleToggleShowAll = () => {
    if (showAll) {
      shouldScrollOnCollapseRef.current = true;
      setExpandedIndex((prev) => (prev !== null && prev >= INITIAL_COUNT ? null : prev));
    }
    setShowAll((prev) => !prev);
  };

  const handleExitComplete = () => {
    if (!shouldScrollOnCollapseRef.current) return;
    shouldScrollOnCollapseRef.current = false;

    requestAnimationFrame(() => {
      if (!loadMoreRef.current) return;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const buttonRect = loadMoreRef.current.getBoundingClientRect();
      const buttonBottom = window.scrollY + buttonRect.bottom;
      const sectionTop = sectionRef.current
        ? window.scrollY + sectionRef.current.getBoundingClientRect().top
        : 0;
      const bottomPadding = 100;
      const targetY = Math.max(
        sectionTop - 80,
        buttonBottom - window.innerHeight + bottomPadding,
      );

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  };

  const eyebrow = faqBlock?.eyebrow || 'FAQ';
  const subtitle = faqBlock?.subheading || 'Everything you need to know about your dental journey with us';
  const rawHeading = faqBlock?.heading;

  const renderHeading = () => {
    if (!rawHeading || rawHeading === 'Questions,\nanswered.') {
      return (
        <>
          <span className={styles.titleLine1}>Questions<span className={styles.comma}>,</span></span>
          <span className={styles.titleLine2}><em>answered</em><span className={styles.dot}>.</span></span>
        </>
      );
    }
    if (rawHeading.includes('\n')) {
      const [line1, ...rest] = rawHeading.split('\n');
      const line2 = rest.join(' ');
      const cleanLine2 = line2.endsWith('.') ? line2.slice(0, -1) : line2;
      return (
        <>
          <span className={styles.titleLine1}>{line1}</span>
          <span className={styles.titleLine2}><em>{cleanLine2}</em><span className={styles.dot}>.</span></span>
        </>
      );
    }
    return <span>{rawHeading}</span>;
  };

  const bannerLine1 = faqBlock?.bannerLine1 || 'Every step,';
  const rawBannerLine2 = faqBlock?.bannerLine2 || 'cared for.';
  const bannerLine2Clean = rawBannerLine2.endsWith('.') ? rawBannerLine2.slice(0, -1) : rawBannerLine2;
  const bannerSubtitle = faqBlock?.bannerSubtitle || 'From consultation to return, our Care Manager will coordinate your entire dental journey so you can focus on what matters.';

  return (
    <section ref={sectionRef} className={styles.section} id="faq">
      <div className={styles.bg} />
      <div className={styles.bgGradient} />

      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <motion.span
              className={styles.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {eyebrow}
            </motion.span>
            <motion.h2
              className={styles.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {renderHeading()}
            </motion.h2>
          </div>

          <motion.div
            className={styles.headerRight}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className={styles.subtitle}>
              {subtitle}
            </p>
            <div className={styles.counter}>
              <span className={styles.counterCurrent}>
                {expandedIndex !== null && expandedIndex >= 0 ? formatNumber(expandedIndex + 1) : '00'}
              </span>
              <span className={styles.counterDivider}>/</span>
              <span className={styles.counterTotal}>{formatNumber(activeFaqs.length)}</span>
            </div>
          </motion.div>
        </div>

        {/* FAQ Items */}
        <div className={styles.faqList}>
          <AnimatePresence initial={false} onExitComplete={handleExitComplete}>
            {visibleFaqs.map((faq, index) => (
              <motion.div
                key={faq.question || index}
                className={`${styles.item} ${expandedIndex === index ? styles.active : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                transition={{
                  duration: 0.4,
                  delay: index < INITIAL_COUNT
                    ? index * 0.06
                    : Math.min((index - INITIAL_COUNT) * 0.04, 0.3),
                }}
              >
                <button
                  className={styles.question}
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                  aria-expanded={expandedIndex === index}
                >
                  <span className={styles.questionNum}>{formatNumber(index + 1)}</span>
                  <span className={styles.questionText}>{faq.question}</span>
                  <span className={styles.questionIcon}>
                    <ArrowUpRight size={18} />
                  </span>
                </button>

                <AnimatePresence>
                  {expandedIndex === index && (
                    <motion.div
                      className={styles.answer}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <div className={styles.answerInner}>
                        {faq.answer.map((point, i) => (
                          <motion.div
                            key={i}
                            className={styles.answerPoint}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.08 }}
                          >
                            <span className={styles.pointMarker} />
                            <span>{point}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className={styles.itemLine} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More / Show Less Toggle Button */}
        {hasMore && (
          <motion.div
            ref={loadMoreRef}
            className={styles.loadMoreWrapper}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <button
              type="button"
              className={`${styles.loadMoreBtn} ${showAll ? styles.showLessBtn : ''}`}
              onClick={handleToggleShowAll}
              aria-expanded={showAll}
            >
              {showAll ? (
                <>
                  <Minus size={18} />
                  <span>Show Less FAQs</span>
                </>
              ) : (
                <>
                  <Plus size={18} />
                  <span>Load More FAQs</span>
                  <span className={styles.loadMoreCount}>{remaining}</span>
                </>
              )}
            </button>
          </motion.div>
        )}

        {/* Banner */}
        <motion.div
          className={styles.banner}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.bannerContent}>
            <div className={styles.bannerText}>
              <span className={styles.bannerLine1}>{bannerLine1}</span>
              <span className={styles.bannerLine2}><em>{bannerLine2Clean}</em><span className={styles.bannerDot}>.</span></span>
            </div>
            <p className={styles.bannerSubtitle}>
              {bannerSubtitle}
            </p>
          </div>
          <div className={styles.bannerGlow} />
        </motion.div>
      </div>

      {/* Background text */}
      <motion.span
        className={styles.bgText}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.02 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      >
        FAQ
      </motion.span>
    </section>
  );
};

export default FAQ;
