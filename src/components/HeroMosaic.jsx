'use client'

import { useRef, useState } from 'react'
import { Calendar, ArrowUpRight } from 'lucide-react'
import { getImageUrl } from '@/lib/image-url'
import { getStaticAssetUrl } from '@/lib/static-asset-url'

const MOSAIC_TILES = [
  {
    id: 'tile-1',
    areaClass: 'hero-mosaic-tile-1',
    image: '/hero-mosaic-1.png',
    video: '/videos/5356056-uhd_2160_3840_25fps.mp4',
    alt: 'Atidi NRI Care — patient smile',
  },
  {
    id: 'tile-2',
    areaClass: 'hero-mosaic-tile-2',
    image: '/hero-mosaic-2.png',
    video: '/videos/3761533-uhd_3840_2160_25fps.mp4',
    alt: 'Atidi NRI Care — consultation',
  },
  {
    id: 'tile-3',
    areaClass: 'hero-mosaic-tile-3',
    image: '/hero-mosaic-3.png',
    video: '/videos/5356608-uhd_2160_3840_25fps.mp4',
    alt: 'Atidi NRI Care — dental aligner care',
  },
  {
    id: 'tile-4',
    areaClass: 'hero-mosaic-tile-4',
    image: '/hero-mosaic-4.png',
    video: '/videos/3761533-uhd_3840_2160_25fps.mp4',
    alt: 'Atidi NRI Care — modern dental clinic',
  },
  {
    id: 'tile-5',
    areaClass: 'hero-mosaic-tile-5',
    image: '/hero-mosaic-5.png',
    video: '/videos/5356056-uhd_2160_3840_25fps.mp4',
    alt: 'Atidi NRI Care — care team',
  },
  {
    id: 'tile-6',
    areaClass: 'hero-mosaic-tile-6',
    image: '/hero-mosaic-6.png',
    video: '/videos/5356608-uhd_2160_3840_25fps.mp4',
    alt: 'Atidi NRI Care — teleconsultation',
  },
  {
    id: 'tile-7',
    areaClass: 'hero-mosaic-tile-7',
    image: '/hero-mosaic-7.png',
    video: '/videos/3761533-uhd_3840_2160_25fps.mp4',
    alt: 'Atidi NRI Care — patient care',
  },
  {
    id: 'tile-8',
    areaClass: 'hero-mosaic-tile-8',
    image: '/hero-mosaic-8.png',
    video: '/videos/5356056-uhd_2160_3840_25fps.mp4',
    alt: 'Atidi NRI Care — dental specialists',
  },
]

const MosaicTile = ({ tile }) => {
  const videoRef = useRef(null)
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseEnter = () => {
    setIsHovering(true)
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    if (videoRef.current) {
      videoRef.current.pause()
    }
  }

  return (
    <div
      className={`hero-mosaic-tile ${tile.areaClass}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img
        className="hero-mosaic-img"
        src={getImageUrl(tile.image)}
        alt={tile.alt}
        loading="eager"
      />
      <video
        ref={videoRef}
        className={`hero-mosaic-video${isHovering ? ' is-playing' : ''}`}
        src={getStaticAssetUrl(tile.video)}
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  )
}

const HeroMosaic = ({ floatingCta } = {}) => {
  const ctaLabel = floatingCta?.label || 'Book an Appointment'
  const ctaLink = floatingCta?.link || 'https://app.atidinricare.com/'

  return (
    <>
      <div className="hero-collage-wrap hero-mosaic-grid">
        {MOSAIC_TILES.map((tile) => (
          <MosaicTile key={tile.id} tile={tile} />
        ))}
        <div className="hero-mosaic-logo">
          <img
            src={getImageUrl('/AthidiLogo.webp')}
            alt="Atidi NRI Care"
            loading="eager"
          />
        </div>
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

