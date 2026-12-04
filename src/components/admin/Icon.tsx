import React from 'react'
import { getStaticAssetUrl } from '@/lib/static-asset-url'

const Icon = () => {
  return (
    <img
      src={getStaticAssetUrl('/admin-icon.png')}
      alt="Atidi"
      style={{
        height: '36px',
        width: '36px',
        objectFit: 'contain',
        display: 'block',
      }}
    />
  )
}

export default Icon
