'use client'

import { getImageUrl } from '@/lib/image-url'

const HeroMosaic = ({ backgroundImage, assetBaseUrl } = {}) => {
  const imgSrc = backgroundImage || getImageUrl('/athidi_care_life2.webp', assetBaseUrl)

  return (
    <div className="hero-collage-wrap">
      <img
        className="hero-collage-bg"
        src={imgSrc}
        alt="Atidi NRI Care — patients, doctors, and clinics"
        loading="eager"
        onError={(e) => { e.target.src = '/athidi_care_life2.webp' }}
      />
    </div>
  )
}

export default HeroMosaic

