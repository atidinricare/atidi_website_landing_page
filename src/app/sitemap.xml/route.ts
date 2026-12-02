import { getPayload } from 'payload'
import config from '@payload-config'
import { resolvePublicOrigin } from '@/lib/site-origin'

export const dynamic = 'force-dynamic'

const COLLECTIONS = [
  { collection: 'posts', path: '/blog' },
  { collection: 'treatments', path: '/treatments' },
  { collection: 'locations', path: '/locations' },
  { collection: 'pages', path: '' },
] as const

const STATIC_PATHS = [
  '/', '/about-us', '/our-services', '/clinics', '/blog',
  '/contact-us', '/privacy-policy', '/terms-of-service',
]

function escapeXML(value: string): string {
  return value.replace(/[<>&"']/g, (character) => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
  })[character]!)
}

export async function GET() {
  const origin = resolvePublicOrigin()
  const payload = await getPayload({ config })
  const urls = new Map(STATIC_PATHS.map((path) => [path, { path, updatedAt: '' }]))

  for (const { collection, path: prefix } of COLLECTIONS) {
    let page = 1
    while (true) {
      const result = await payload.find({
        collection,
        where: collection === 'pages' || collection === 'posts'
          ? { and: [{ status: { equals: 'published' } }, { _status: { equals: 'published' } }] }
          : { status: { equals: 'published' } },
        draft: false,
        depth: 0,
        limit: 500,
        page,
        sort: 'id',
        select: { slug: true, updatedAt: true },
        overrideAccess: true,
      })
      for (const doc of result.docs) {
        const slug = doc.slug
        if (!slug || /[\s/\\?#]/.test(slug) || slug === '.' || slug === '..') continue
        const path = collection === 'pages' && slug === 'home'
          ? '/' : `${prefix}/${encodeURIComponent(slug)}`
        if (/^\/(admin|api|media|assets|_next|secure-admin-setup|sitemap)(\/|$)/.test(path)
          || path === '/sitemap.xml' || path === '/robots.txt') continue
        urls.set(path, { path, updatedAt: doc.updatedAt })
      }
      if (!result.hasNextPage) break
      page++
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...[...urls.values()].map(({ path, updatedAt }) => {
      const lastmod = updatedAt ? `<lastmod>${escapeXML(new Date(updatedAt).toISOString())}</lastmod>` : ''
      return `  <url><loc>${escapeXML(origin + path)}</loc>${lastmod}</url>`
    }),
    '</urlset>',
    '',
  ].join('\n')

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}
