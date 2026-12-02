import type { MetadataRoute } from 'next'
import { resolvePublicOrigin } from '@/lib/site-origin'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default function robots(): MetadataRoute.Robots {
  const BASE_URL = resolvePublicOrigin()
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api', '/secure-admin-setup'],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
