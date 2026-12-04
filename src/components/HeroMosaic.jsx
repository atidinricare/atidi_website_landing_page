'use client'

import { getImageUrl } from '@/lib/image-url'
import { getStaticAssetUrl } from '@/lib/static-asset-url'

const HeroMosaic = ({ backgroundImage } = {}) => {
  const imgSrc = backgroundImage
    ? getStaticAssetUrl(backgroundImage)
    : getImageUrl('/athidi_care_life2.webp')

  return (
    <div className="hero-collage-wrap">
      <img
        className="hero-collage-bg"
        src={imgSrc}
        alt="Atidi NRI Care — patients, doctors, and clinics"
        loading="eager"
        onError={(e) => { e.target.src = getImageUrl('/athidi_care_life2.webp') }}
      />
    </div>
  )
}

export default HeroMosaic

