'use client'
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import styles from './Treatments.module.css';

const DESKTOP_CONFIG = { initial: 16, step: 4 }; // 4 cols × 4 rows
const TABLET_CONFIG = { initial: 4, step: 4 };   // 2 cols × 2 rows
const MOBILE_CONFIG = { initial: 3, step: 3 };   // 1 col × 3 rows

const getResponsiveConfig = (width) => {
  if (width <= 768) return MOBILE_CONFIG;
  if (width <= 1200) return TABLET_CONFIG;
  return DESKTOP_CONFIG;
};

const Treatments = ({ treatments = [], treatmentsHeader, onSelectTreatment }) => {
  const [config, setConfig] = useState(DESKTOP_CONFIG);
  const [visibleCount, setVisibleCount] = useState(DESKTOP_CONFIG.initial);
  const sectionRef = useRef(null);
  const loadMoreRef = useRef(null);
  const shouldScrollOnCollapseRef = useRef(false);

  useEffect(() => {
    const updateForViewport = () => {
      const next = getResponsiveConfig(window.innerWidth);
      setConfig((prev) => {
        if (prev.initial !== next.initial || prev.step !== next.step) {
          setVisibleCount(next.initial);
          return next;
        }
        return prev;
      });
    };

    updateForViewport();
    window.addEventListener('resize', updateForViewport);
    return () => window.removeEventListener('resize', updateForViewport);
  }, []);

  const visibleTreatments = treatments.slice(0, visibleCount);
  const hasMore = visibleCount < treatments.length;
  const isExpanded = visibleCount > config.initial;
  const remaining = Math.max(treatments.length - visibleCount, 0);
  const batchStart = Math.max(config.initial, visibleCount - config.step);

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + config.step, treatments.length));
  };

  const handleShowLess = () => {
    shouldScrollOnCollapseRef.current = true;
    setVisibleCount(config.initial);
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

  const labelText = treatmentsHeader?.eyebrow || 'Treatments';
  const headingText = treatmentsHeader?.heading;
  const subtitleText =
    treatmentsHeader?.subheading ||
    'Click on treatment to see full details and procedure information';

  const formatLineHtml = (text) => {
    // 1. Replace *word* with <em>word</em>
    let html = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    // If "fraction" exists without asterisks, highlight it
    if (!html.includes('<em>')) {
      html = html.replace(/\bfraction\b/gi, '<em>$&</em>');
    }
    // 2. Wrap commas with styled comma
    html = html.replace(/,/g, `<span class="${styles.comma}">,</span>`);
    // 3. Wrap trailing period with styled dot
    html = html.replace(/\.$/, `<span class="${styles.dot}">.</span>`);
    return html;
  };

  const renderTitle = () => {
    let lines = [];
    if (headingText && headingText.trim()) {
      const raw = headingText.trim();
      if (raw.includes('\n')) {
        lines = raw.split('\n').map((l) => l.trim()).filter(Boolean);
      } else if (raw.toLowerCase().includes('procedures') && raw.toLowerCase().includes('cost')) {
        // Smart split if provided on a single line without newlines
        lines = [
          'World-class',
          'procedures,',
          '*fraction* of the',
          'cost.',
        ];
      } else {
        lines = [raw];
      }
    } else {
      lines = [
        'World-class',
        'procedures,',
        '*fraction* of the',
        'cost.',
      ];
    }

    return (
      <>
        {lines.map((line, idx) => {
          let cls = styles.titleLine1;
          if (idx === 1) cls = styles.titleLine2;
          else if (idx === 2) cls = styles.titleLine3;
          else if (idx >= 3) cls = styles.titleLine4;

          return (
            <span
              key={idx}
              className={cls}
              dangerouslySetInnerHTML={{
                __html: formatLineHtml(line),
              }}
            />
          );
        })}
      </>
    );
  };

  return (
    <section ref={sectionRef} className={styles.section} id="treatments">
      <div className={styles.bg} />
      <div className={styles.bgGradient} />

      <div className={styles.container}>
        {/* Header - Asymmetric Layout */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <motion.span
              className={styles.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {labelText}
            </motion.span>
            <motion.h2
              className={styles.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {renderTitle()}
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
              {subtitleText}
            </p>
{/* View all link hidden temporarily
            <a href="#" className={styles.viewAllLink}>
              <span>View all treatments</span>
              <ArrowUpRight size={14} />
            </a>
            */}
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className={styles.grid}>
          <AnimatePresence onExitComplete={handleExitComplete}>
            {visibleTreatments.map((treatment, index) => (
              <motion.article
                key={treatment.id}
                className={styles.card}
                onClick={() => onSelectTreatment(treatment)}
                initial={{ opacity: 0, y: index < config.initial ? 40 : 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                transition={{
                  duration: index < config.initial ? 0.5 : 0.4,
                  delay: index < config.initial
                    ? Math.min(index * 0.04, 0.5)
                    : Math.max(0, index - batchStart) * 0.06,
                }}
              >
                <div className={styles.cardInner}>
                  <div className={styles.cardTop}>
                    <div className={styles.cardMeta}>
                      <span className={styles.cardCategory}>{treatment.category}</span>
                      {/* Savings hidden temporarily
                      <span className={styles.cardSave}>{treatment.savingsPercent}%</span>
                      */}
                    </div>
                    <div className={styles.cardAction}>
                      <ArrowUpRight size={16} />
                    </div>
                  </div>

                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>{treatment.name}</h3>
                    <p className={styles.cardDesc}>{treatment.tagline}</p>
                  </div>

                  {/* Price hidden temporarily
                  <div className={styles.cardFooter}>
                    <span className={styles.priceLabel}>From</span>
                    <span className={styles.priceValue}>${treatment.indiaPrice.min}</span>
                  </div>
                  */}
                </div>

                <div className={styles.cardHoverLine} />
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More / Show Less Buttons */}
        {(hasMore || isExpanded) && (
          <motion.div
            ref={loadMoreRef}
            className={styles.loadMoreWrapper}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {hasMore ? (
              <button
                type="button"
                className={styles.loadMoreBtn}
                onClick={handleLoadMore}
              >
                <Plus size={18} />
                <span>Load More Treatments</span>
                <span className={styles.loadMoreCount}>{remaining}</span>
              </button>
            ) : (
              <button
                type="button"
                className={`${styles.loadMoreBtn} ${styles.showLessBtn}`}
                onClick={handleShowLess}
              >
                <Minus size={18} />
                <span>Show Less Treatments</span>
              </button>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Treatments;
