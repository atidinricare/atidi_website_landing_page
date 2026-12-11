import path from 'node:path'
import type { StorageConfig } from './storage-config'

function isCloudFrontUrl(url: string): boolean {
  if (!url) return false
  try {
    return new URL(url).hostname.endsWith('.cloudfront.net')
  } catch {
    return false
  }
}

/**
 * Normalized CloudFront S3 origin prefix (e.g. "media" for Origin Path "/media"),
 * or "" when CloudFront origin path stripping does not apply.
 */
export function mediaOriginPrefix(config: StorageConfig): string {
  const usesCloudFront =
    config.cdn.provider === 'cloudfront' || isCloudFrontUrl(config.s3.assetBaseUrl)
  if (!usesCloudFront) return ''
  const raw = config.cdn.cloudfront?.originPath ?? '/media'
  return raw.replace(/^\/+|\/+$/g, '')
}

/**
 * Convert an S3 object key (e.g. "media/uuid/file.jpg") into the public URL path
 * (e.g. "/uuid/file.jpg" when CloudFront Origin Path is "/media", or "/media/uuid/file.jpg" otherwise).
 */
export function mediaPublicPathFromKey(config: StorageConfig, key: string): string {
  const normalizedKey = key.replace(/^\/+/, '')
  const originPrefix = mediaOriginPrefix(config)
  const publicPath =
    originPrefix && normalizedKey.startsWith(`${originPrefix}/`)
      ? normalizedKey.slice(originPrefix.length + 1)
      : normalizedKey
  return `/${publicPath.split('/').filter(Boolean).map(encodeURIComponent).join('/')}`
}

/** Public CDN/S3 URL for a Payload media object. */
export function mediaPublicURL(config: StorageConfig, filename: string, prefix = 'media'): string {
  const base = config.s3.assetBaseUrl.replace(/\/+$/, '')
  const key = path.posix.join(prefix || 'media', filename)
  return `${base}${mediaPublicPathFromKey(config, key)}`
}

export function mediaInvalidationPaths(config: StorageConfig, ...documents: any[]): string[] {
  const paths = new Set<string>()
  for (const doc of documents) {
    if (!doc) continue
    const entries = [doc, doc.original, ...Object.values(doc.variants || {})] as any[]
    for (const entry of entries) {
      if (!entry?.filename || entry._stored === false) continue
      const prefix = entry.prefix ?? doc.prefix ?? 'media'
      const objectKey =
        entry._objectKey ?? (entry === doc || !doc.original?.filename ? doc._objectKey : undefined)
      const folder = objectKey ? path.posix.join(prefix, objectKey) : prefix
      const key = path.posix.join(folder, entry.filename)
      paths.add(mediaPublicPathFromKey(config, key))
    }
  }
  return [...paths]
}
