'use client'

import { useEffect, useRef, useState } from 'react'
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
    video: '/videos/5356608-uhd_2160_3840_25fps.mp4',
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
    video: '/videos/5356608-uhd_2160_3840_25fps.mp4',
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
    video: '/videos/5356056-uhd_2160_3840_25fps.mp4',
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

const MosaicTile = ({
  tile,
  index,
  isVisible,
  canStartVideo,
  isActive,
  hasAnyActive,
  onVideoSettled,
  onActivate,
  onDeactivate,
  onToggle,
}) => {
  const videoRef = useRef(null)
  const settledRef = useRef(false)
  const [isReady, setIsReady] = useState(false)
  const [forceLoad, setForceLoad] = useState(false)

  const shouldLoad = Boolean(tile.video) && (forceLoad || (isVisible && canStartVideo))

  const markSettled = () => {
    if (settledRef.current) return
    settledRef.current = true
    onVideoSettled?.(index)
  }

  // Safety fallback so a slow or missing video never stalls the rest of the queue
  useEffect(() => {
    if (!shouldLoad || settledRef.current) return
    const fallbackTimer = setTimeout(markSettled, 1200)
    return () => clearTimeout(fallbackTimer)
  }, [shouldLoad])

  const shouldPlay = isVisible && shouldLoad && (!hasAnyActive || isActive)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (!shouldPlay) {
      if (!video.paused) video.pause()
      return
    }

    video.defaultMuted = true
    video.muted = true
    if (video.paused) {
      video.play().catch(() => {})
    }
  }, [shouldPlay])

  return (
    <div
      className={`hero-mosaic-tile ${tile.areaClass}${isActive ? ' is-active' : ''}`}
      onMouseEnter={() => {
        setForceLoad(true)
        onActivate(tile.id)
      }}
      onMouseLeave={onDeactivate}
      onClick={() => {
        setForceLoad(true)
        onToggle(tile.id)
      }}
      role="button"
      tabIndex={0}
      aria-label={tile.alt}
      aria-pressed={isActive}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setForceLoad(true)
          onToggle(tile.id)
        }
      }}
    >
      {tile.image && (
        <img
          className="hero-mosaic-img"
          src={tile.image}
          alt={tile.alt}
          loading="eager"
          decoding="async"
          fetchPriority={index < 4 ? 'high' : 'auto'}
        />
      )}
      {shouldLoad && (
        <video
          ref={videoRef}
          className={`hero-mosaic-video${isReady ? ' is-playing' : ''}`}
          src={tile.video}
          poster={tile.image || undefined}
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="metadata"
          onLoadedData={markSettled}
          onError={markSettled}
          onPlaying={() => {
            setIsReady(true)
            markSettled()
          }}
          onCanPlay={() => {
            markSettled()
            const v = videoRef.current
            if (v && shouldPlay && v.paused) {
              v.defaultMuted = true
              v.muted = true
              v.play().catch(() => {})
            }
          }}
        />
      )}
    </div>
  )
}

const resolveMediaSrc = (mediaField, fallbackUrl, isVideo = false) => {
  if (mediaField && typeof mediaField === 'object' && typeof mediaField.url === 'string' && mediaField.url.trim()) {
    return isVideo ? getStaticAssetUrl(mediaField.url) : getImageUrl(mediaField.url)
  }
  if (typeof mediaField === 'string' && mediaField.trim()) {
    return isVideo ? getStaticAssetUrl(mediaField) : getImageUrl(mediaField)
  }
  if (typeof fallbackUrl === 'string' && fallbackUrl.trim()) {
    return isVideo ? getStaticAssetUrl(fallbackUrl) : getImageUrl(fallbackUrl)
  }
  return ''
}

const HeroMosaic = ({ floatingCta, mosaicTiles } = {}) => {
  const containerRef = useRef(null)
  const [activeTileId, setActiveTileId] = useState(null)
  const [isVisible, setIsVisible] = useState(true)
  // Sequential lazy video queue: -1 means images load first before any video starts
  const [loadedUpTo, setLoadedUpTo] = useState(-1)
  const ctaLabel = floatingCta?.label || 'Book an Appointment'
  const ctaLink = floatingCta?.link || 'https://app.atidinricare.com/'

  const tiles =
    Array.isArray(mosaicTiles) && mosaicTiles.length > 0
      ? mosaicTiles.slice(0, 8).map((item, idx) => ({
          id: item.id || `cms-tile-${idx + 1}`,
          areaClass: `hero-mosaic-tile-${idx + 1}`,
          image: resolveMediaSrc(item.image, item.imageUrl, false),
          video: resolveMediaSrc(item.video, item.videoUrl, true),
          alt: item.alt || `Atidi NRI Care — tile ${idx + 1}`,
        }))
      : MOSAIC_TILES.map((item) => ({
          ...item,
          image: getImageUrl(item.image),
          video: getStaticAssetUrl(item.video),
        }))

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting && document.visibilityState === 'visible')
      },
      { threshold: 0.1 }
    )
    observer.observe(el)

    const handleVisibility = () => {
      if (document.visibilityState !== 'visible') {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  // Defer video streaming until hero images & initial paint finish (skip autoplay queue on Save-Data)
  useEffect(() => {
    if (!isVisible || loadedUpTo >= 0) return
    const conn = typeof navigator !== 'undefined' ? navigator.connection : null
    if (conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') {
      return
    }
    let cancelled = false
    const startQueue = () => {
      if (!cancelled) setLoadedUpTo(0)
    }
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(startQueue, { timeout: 600 })
      return () => {
        cancelled = true
        window.cancelIdleCallback(idleId)
      }
    }
    const timer = setTimeout(startQueue, 400)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [isVisible, loadedUpTo])

  const handleVideoSettled = (index) => {
    setLoadedUpTo((prev) => (index >= prev ? index + 1 : prev))
  }

  const handleToggle = (id) => {
    setActiveTileId((prev) => (prev === id ? null : id))
  }

  return (
    <>
      <div
        ref={containerRef}
        className={`hero-collage-wrap hero-mosaic-grid${activeTileId ? ' has-active-tile' : ''}`}
      >
        {tiles.map((tile, index) => (
          <MosaicTile
            key={tile.id}
            tile={tile}
            index={index}
            isVisible={isVisible}
            canStartVideo={index <= loadedUpTo}
            isActive={activeTileId === tile.id}
            hasAnyActive={Boolean(activeTileId)}
            onVideoSettled={handleVideoSettled}
            onActivate={setActiveTileId}
            onDeactivate={() => setActiveTileId(null)}
            onToggle={handleToggle}
          />
        ))}
        <div className="hero-mosaic-logo">
          <img
            src={getImageUrl('/AthidiLogo.webp')}
            alt="Atidi NRI Care"
            loading="eager"
            decoding="async"
            fetchPriority="high"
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

