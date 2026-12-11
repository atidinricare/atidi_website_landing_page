import { CloudFrontClient, CreateInvalidationCommand } from '@aws-sdk/client-cloudfront'
import { HeadObjectCommand, ListObjectsV2Command, PutObjectCommand, S3Client, type HeadObjectCommandOutput } from '@aws-sdk/client-s3'
import { createHash, randomUUID } from 'node:crypto'
import fs from 'fs'
import path from 'path'
import { mediaOriginPrefix, mediaPublicPathFromKey } from './media-url'
import { readStorageConfig, type StorageConfig } from './storage-config'

/**
 * Public-folder files are not content-hashed. Browsers must revalidate them;
 * CloudFront may hold the edge copy for a day, and the publisher/admin sync
 * invalidates exact paths whenever bytes change.
 */
const PUBLIC_ASSET_CACHE_CONTROL = 'public, max-age=0, s-maxage=86400, must-revalidate'

const MIME_TYPES: Record<string, string> = {
  '.avif': 'image/avif',
  '.css': 'text/css; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.eot': 'application/vnd.ms-fontobject',
  '.gif': 'image/gif',
  '.htm': 'text/html; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.ogg': 'audio/ogg',
  '.otf': 'font/otf',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.wav': 'audio/wav',
  '.webm': 'video/webm',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.zip': 'application/zip',
}

function getContentType(filePath: string): string {
  return MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
}

function getAllFiles(dirPath: string, prefix = ''): { filePath: string; key: string }[] {
  const files: { filePath: string; key: string }[] = []
  if (!fs.existsSync(dirPath)) return files

  const entries = fs.readdirSync(dirPath, { withFileTypes: true })
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue
    const fullPath = path.join(dirPath, entry.name)
    const key = prefix ? `${prefix}/${entry.name}` : entry.name

    if (entry.isDirectory()) {
      files.push(...getAllFiles(fullPath, key))
    } else if (entry.isFile()) {
      files.push({ filePath: fullPath, key })
    }
  }
  return files
}

interface RemoteObject {
  key: string
  etag: string
  size: number
}

async function listPrefix(
  s3Client: S3Client,
  bucket: string,
  prefix: string,
): Promise<Map<string, RemoteObject>> {
  const objects = new Map<string, RemoteObject>()
  let continuationToken: string | undefined
  do {
    const result = await s3Client.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        Prefix: prefix,
        ContinuationToken: continuationToken,
      }),
    )
    for (const item of result.Contents || []) {
      if (!item.Key) continue
      objects.set(item.Key, {
        key: item.Key,
        etag: (item.ETag || '').replace(/^"|"$/g, ''),
        size: item.Size || 0,
      })
    }
    continuationToken = result.NextContinuationToken
  } while (continuationToken)
  return objects
}

function localHashes(buffer: Buffer): { md5: string; sha256: string } {
  return {
    md5: createHash('md5').update(buffer).digest('hex'),
    sha256: createHash('sha256').update(buffer).digest('hex'),
  }
}

async function invalidateChangedPaths(
  config: StorageConfig,
  paths: string[],
): Promise<{ ids: string[]; error?: string }> {
  const uniquePaths = [...new Set(paths.filter(Boolean))]
  if (uniquePaths.length === 0) return { ids: [] }

  const distributionId = config.cdn.cloudfront.distributionId
  if (!distributionId) {
    return { ids: [], error: 'CloudFront distribution ID is not configured; changed public assets were not invalidated.' }
  }

  const cloudfront = new CloudFrontClient({
    region: config.cdn.cloudfront.region || 'us-east-1',
    credentials: config.cdn.cloudfront.accessKeyId && config.cdn.cloudfront.secretAccessKey
      ? {
          accessKeyId: config.cdn.cloudfront.accessKeyId,
          secretAccessKey: config.cdn.cloudfront.secretAccessKey,
        }
      : {
          accessKeyId: config.s3.accessKeyId,
          secretAccessKey: config.s3.secretAccessKey,
        },
  })

  const ids: string[] = []
  const batchSize = 1000
  try {
    for (let index = 0; index < uniquePaths.length; index += batchSize) {
      const batch = uniquePaths.slice(index, index + batchSize)
      const result = await cloudfront.send(
        new CreateInvalidationCommand({
          DistributionId: distributionId,
          InvalidationBatch: {
            CallerReference: `public-assets-${randomUUID()}`,
            Paths: { Quantity: batch.length, Items: batch },
          },
        }),
      )
      if (result.Invalidation?.Id) ids.push(result.Invalidation.Id)
    }
  } catch (error) {
    return { ids, error: (error as Error).message }
  }

  return { ids }
}

export interface SyncResult {
  success: boolean
  uploaded: string[]
  skipped: string[]
  excluded: string[]
  errors: { file: string; error: string }[]
  s3BaseUrl: string
  bucketPublic: boolean
  totalFiles: number
  invalidation: { requested: string[]; ids: string[]; error?: string }
}

export async function checkBucketPublicAccess(bucket: string, region: string, endpoint?: string, objectKey?: string): Promise<boolean> {
  const baseUrl = endpoint
    ? `${endpoint}/${bucket}`
    : `https://${bucket}.s3.${region}.amazonaws.com`

  if (!objectKey) return false
  try {
    // Probe an existing object. A missing key can return 403 even in a public bucket.
    const key = objectKey.split('/').map(encodeURIComponent).join('/')
    const response = await fetch(`${baseUrl}/${key}`, { method: 'HEAD' })
    return response.status === 200
  } catch {
    return false
  }
}

/**
 * Upload public/ files to the CDN-backed S3 prefix with content-aware change
 * detection. This is intentionally incremental but no longer skip-by-key: a
 * file whose bytes changed is re-uploaded with the correct mutable cache
 * policy and its exact CloudFront path is invalidated.
 */
export async function syncPublicAssetsToS3(): Promise<SyncResult> {
  const config = readStorageConfig()

  if (!config.s3.enabled) {
    throw new Error('S3 storage is not enabled. Enable it in Site Settings > Storage (S3) first.')
  }

  if (!config.s3.accessKeyId || !config.s3.secretAccessKey || !config.s3.bucket) {
    throw new Error('S3 credentials are not configured. Set them in Site Settings > Storage (S3).')
  }

  const s3Client = new S3Client({
    region: config.s3.region,
    credentials: {
      accessKeyId: config.s3.accessKeyId,
      secretAccessKey: config.s3.secretAccessKey,
    },
    ...(config.s3.endpoint ? { endpoint: config.s3.endpoint } : {}),
    forcePathStyle: config.s3.forcePathStyle,
  })

  const publicDir = path.resolve(process.cwd(), 'public')
  const files = getAllFiles(publicDir)
  const originPrefix = mediaOriginPrefix(config)
  const s3Prefix = originPrefix ? `${originPrefix}/assets` : 'assets'

  const bucketPublic = await checkBucketPublicAccess(
    config.s3.bucket,
    config.s3.region,
    config.s3.endpoint || undefined,
    files[0] ? `${s3Prefix}/${files[0].key}` : undefined,
  )

  let remoteObjects = new Map<string, RemoteObject>()
  try {
    remoteObjects = await listPrefix(s3Client, config.s3.bucket, `${s3Prefix}/`)
  } catch {
    // If listing fails, upload conservatively rather than trusting stale keys.
  }

  const result: SyncResult = {
    success: true,
    uploaded: [],
    skipped: [],
    excluded: [],
    errors: [],
    s3BaseUrl: getS3BaseUrl(config.s3.bucket, config.s3.region, config.s3.endpoint || undefined),
    bucketPublic,
    totalFiles: files.length,
    invalidation: { requested: [], ids: [] },
  }

  const changedPaths: string[] = []

  for (const file of files) {
    const s3Key = `${s3Prefix}/${file.key}`
    const remote = remoteObjects.get(s3Key)

    try {
      const fileBuffer = fs.readFileSync(file.filePath)
      const hashes = localHashes(fileBuffer)
      const contentType = getContentType(file.filePath)

      let head: HeadObjectCommandOutput | null = null
      if (remote) {
        try {
          head = await s3Client.send(new HeadObjectCommand({
            Bucket: config.s3.bucket,
            Key: s3Key,
          }))
        } catch (error) {
          const status = (error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode
          if (status !== 404) throw error
        }
      }

      const bytesMatch = Boolean(
        head &&
        Number(head.ContentLength) === fileBuffer.length &&
        ((head.ETag || '').replace(/^"|"$/g, '') === hashes.md5 || head.Metadata?.sha256 === hashes.sha256),
      )
      const metadataMatch = Boolean(
        head &&
        head.ContentType === contentType &&
        head.CacheControl === PUBLIC_ASSET_CACHE_CONTROL,
      )

      if (head && bytesMatch && metadataMatch) {
        result.skipped.push(file.key)
        // Matching S3 bytes do not prove a previous edge invalidation succeeded.
        changedPaths.push(mediaPublicPathFromKey(config, s3Key))
        continue
      }

      await s3Client.send(
        new PutObjectCommand({
          Bucket: config.s3.bucket,
          Key: s3Key,
          Body: fileBuffer,
          ContentType: contentType,
          CacheControl: PUBLIC_ASSET_CACHE_CONTROL,
          Metadata: { sha256: hashes.sha256 },
        }),
      )
      result.uploaded.push(file.key)
      changedPaths.push(mediaPublicPathFromKey(config, s3Key))
    } catch (err: any) {
      result.errors.push({ file: file.key, error: err.message })
      result.success = false
    }
  }

  result.invalidation.requested = [...new Set(changedPaths)]
  if (changedPaths.length > 0) {
    const invalidation = await invalidateChangedPaths(config, changedPaths)
    result.invalidation.ids = invalidation.ids
    if (invalidation.error) {
      result.invalidation.error = invalidation.error
      result.errors.push({ file: '<CloudFront invalidation>', error: invalidation.error })
      result.success = false
    }
  }

  return result
}

export function getS3BaseUrl(bucket: string, region: string, endpoint?: string): string {
  if (endpoint) {
    return `${endpoint}/${bucket}`
  }
  return `https://${bucket}.s3.${region}.amazonaws.com`
}
