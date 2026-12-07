import { withPayload } from '@payloadcms/next/withPayload'
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_SERVER } from 'next/constants.js'
import fs from 'node:fs'

import { readStorageConfig, getStaticCdnOrigin } from './src/lib/storage-config.ts'

/** @type {import('next').NextConfig} */
const baseConfig = {
  output: 'standalone',
  reactCompiler: false,
  allowedDevOrigins: ['10.0.1.143'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: '**.cloudfront.net',
      },
    ],
  },
}

export default function nextConfig(phase) {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER
  // Resolve exactly as Payload does: environment overrides admin/file settings.
  const configuredStaticCdnUrl = getStaticCdnOrigin(readStorageConfig())
  if (phase === PHASE_PRODUCTION_SERVER) {
    const manifest = new URL('./.next/required-server-files.json', import.meta.url)
    if (fs.existsSync(manifest)) {
      const builtConfig = JSON.parse(fs.readFileSync(manifest, 'utf8')).config
      const builtCdn = builtConfig.env?.NEXT_PUBLIC_STATIC_CDN_URL ?? builtConfig.assetPrefix ?? ''
      if (builtCdn !== configuredStaticCdnUrl) {
        throw new Error('CDN configuration differs from this build. Rebuild and publish static assets before starting the application.')
      }
    }
  }

  return withPayload({
    ...baseConfig,
    images: {
      ...baseConfig.images,
      remotePatterns: [
        ...baseConfig.images.remotePatterns,
        ...(configuredStaticCdnUrl ? [{ protocol: 'https', hostname: new URL(configuredStaticCdnUrl).hostname }] : []),
      ],
    },
    // Dev chunks (including HMR) must stay on the dev server. Production
    // chunks are content-hashed and are safe to serve from the CDN.
    ...(isDev || !configuredStaticCdnUrl ? {} : { assetPrefix: configuredStaticCdnUrl }),
    env: {
      ...(baseConfig.env || {}),
      // Internal build output, not a second user-configured source.
      NEXT_PUBLIC_STATIC_CDN_URL: configuredStaticCdnUrl,
    },
  })
}
