'use client'

import { Calendar, ArrowUpRight } from 'lucide-react'
import { getImageUrl } from '@/lib/image-url'
import { getStaticAssetUrl } from '@/lib/static-asset-url'

const HeroMosaic = ({ backgroundImage, backgroundImageAlt, floatingCta } = {}) => {
  const imgSrc = backgroundImage
    ? getStaticAssetUrl(backgroundImage)
    : getImageUrl('/athidi_care_life2.webp')
  const imgAlt = backgroundImageAlt || 'Atidi NRI Care — patients, doctors, and clinics'
  const ctaLabel = floatingCta?.label || 'Book an Appointment'
  const ctaLink = floatingCta?.link || 'https://app.atidinricare.com/'

  return (
    <>
      <div className="hero-collage-wrap">
        <img
          className="hero-collage-bg"
          src={imgSrc}
          alt={imgAlt}
          loading="eager"
          onError={(e) => { e.target.src = getImageUrl('/athidi_care_life2.webp') }}
        />
      </div>
      <a
        href={ctaLink}
        target="_blank"
        rel="noopener noreferrer"
        className="hero-floating-cta"
      >
        <Calendar size={17} />
        <span>{ctaLabel}</span>
        <ArrowUpRight size={16} className="hero-floating-cta-arrow" />
      </a>
    </>
  )
}

export default HeroMosaic

