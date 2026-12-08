'use client'

import { getImageUrl } from '@/lib/image-url'
import { getStaticAssetUrl } from '@/lib/static-asset-url'

const HeroMosaic = ({ backgroundImage, backgroundImageAlt } = {}) => {
  const imgSrc = backgroundImage
    ? getStaticAssetUrl(backgroundImage)
    : getImageUrl('/athidi_care_life2.webp')
  const imgAlt = backgroundImageAlt || 'Atidi NRI Care — patients, doctors, and clinics'

  return (
    <div className="hero-collage-wrap">
      <img
        className="hero-collage-bg"
        src={imgSrc}
        alt={imgAlt}
        loading="eager"
        onError={(e) => { e.target.src = getImageUrl('/athidi_care_life2.webp') }}
      />
    </div>
  )
}

export default HeroMosaic

