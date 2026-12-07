#!/usr/bin/env node
/**
 * Publish the static artifact for one production build:
 *   .next/static/*  ->  <origin-prefix>/_next/static/*
 *   public/*        ->  <origin-prefix>/assets/*
 *
 * Run this from the build workspace (after `npm run build`) before starting or
 * releasing the matching application artifact. It never deletes old
 * `_next/static` keys, so active sessions and rollback keep their chunks.
 *
 * Usage:
 *   node --env-file-if-exists=.env scripts/publish-static-cdn.mjs --dry-run
 *   node --env-file-if-exists=.env scripts/publish-static-cdn.mjs
 *
 * Required environment:
 *   S3_BUCKET, S3_REGION (or AWS_REGION/AWS_DEFAULT_REGION)
 *   S3_ACCESS_KEY_ID / S3_SECRET_ACCESS_KEY, or an AWS default credential chain
 *   CDN_URL (environment override) or Site Settings Asset Base URL
 *   CloudFront distribution ID from environment or Site Settings
 *
 * Optional: S3_ENDPOINT, S3_FORCE_PATH_STYLE, CLOUDFRONT_REGION,
 * CLOUDFRONT_ORIGIN_PATH (defaults to /media), CLOUDFRONT_ACCESS_KEY_ID,
 * CLOUDFRONT_SECRET_ACCESS_KEY.
 */
import { createHash, randomUUID } from 'node:crypto'
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { readStorageConfig, getStaticCdnOrigin } from '../src/lib/storage-config.ts'

const require = createRequire(import.meta.url)
const {
  DeleteObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} = require('@aws-sdk/client-s3')
const {
  CloudFrontClient,
  CreateInvalidationCommand,
  GetInvalidationCommand,
  GetDistributionCommand,
} = require('@aws-sdk/client-cloudfront')

const ROOT = process.cwd()
const argv = process.argv.slice(2)
const flags = new Set(argv.filter((arg) => !arg.includes('=')))
const values = new Map(
  argv.filter((arg) => arg.includes('=')).map((arg) => {
    const index = arg.indexOf('=')
    return [arg.slice(0, index), arg.slice(index + 1)]
  }),
)

const hasFlag = (name) => flags.has(name)
const getValue = (name, fallback) => values.get(name) ?? fallback
const verbose = hasFlag('--verbose')
const dryRun = hasFlag('--dry-run')

const IMMUTABLE_CACHE_CONTROL = 'public, max-age=31536000, immutable'
const PUBLIC_ASSET_CACHE_CONTROL = 'public, max-age=0, s-maxage=86400, must-revalidate'

const MIME_TYPES = {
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

function log(message) {
  console.log(message)
}

function fail(message) {
  console.error(`ERROR: ${message}`)
  process.exit(1)
}

function normalizeOrigin(value) {
  const trimmed = value?.trim()
  if (!trimmed) return ''
  let url
  try {
    url = new URL(trimmed)
  } catch {
    return ''
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return ''
  if (url.username || url.password || url.search || url.hash) return ''
  if (url.pathname !== '/' && url.pathname !== '') return ''
  const isLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
  if (url.protocol !== 'https:' && !isLocal) return ''
  return url.origin
}

function contentTypeFor(filePath) {
  return MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
}

function joinKey(...parts) {
  return parts
    .filter((part) => part !== undefined && part !== null && String(part) !== '')
    .map((part) => String(part).replace(/^\/+|\/+$/g, ''))
    .filter(Boolean)
    .join('/')
}

function walkFiles(directory, relative = '') {
  const results = []
  if (!fs.existsSync(directory)) return results
  const entries = fs.readdirSync(directory, { withFileTypes: true })
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue
    const absolute = path.join(directory, entry.name)
    const nextRelative = relative ? `${relative}/${entry.name}` : entry.name
    if (entry.isDirectory()) {
      results.push(...walkFiles(absolute, nextRelative))
    } else if (entry.isFile()) {
      results.push({ absolute, relative: nextRelative })
    }
  }
  return results
}

async function sha256File(filePath) {
  const buffer = await fs.promises.readFile(filePath)
  return {
    size: buffer.length,
    md5: createHash('md5').update(buffer).digest('hex'),
    sha256: createHash('sha256').update(buffer).digest('hex'),
  }
}

function normalizedEtag(etag) {
  return (etag || '').replace(/^"|"$/g, '')
}

async function listRemote(s3, bucket, prefix) {
  const objects = new Map()
  let continuationToken
  do {
    const result = await s3.send(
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
        size: item.Size || 0,
        etag: normalizedEtag(item.ETag),
      })
    }
    continuationToken = result.NextContinuationToken
  } while (continuationToken)
  return objects
}

async function headRemote(s3, bucket, key) {
  try {
    return await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: key }))
  } catch (error) {
    if (error?.$metadata?.httpStatusCode === 404 || error?.name === 'NotFound' || error?.name === 'NoSuchKey') {
      return null
    }
    throw error
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function main() {
  // Exactly the same environment > admin > fallback resolution as Payload/Next.
  const config = readStorageConfig()
  const bucket = config.s3.bucket
  const region = config.s3.region
  const endpoint = config.s3.endpoint
  const forcePathStyle = config.s3.forcePathStyle
  const rootPrefix = config.cdn.cloudfront.originPath.trim().replace(/^\/+|\/+$/g, '')
  const cdnUrl = getStaticCdnOrigin(config)
  if (!cdnUrl && hasFlag('--if-enabled')) {
    log('CloudFront static publication is disabled.')
    return
  }
  if (!cdnUrl) fail('CloudFront storage must be enabled and configured before publishing static assets.')
  if (!bucket || !region) fail('An effective S3 bucket and region are required.')
  if (!rootPrefix && !hasFlag('--allow-root-prefix')) {
    fail('CloudFront origin path is empty. Refusing bucket-root publication without --allow-root-prefix.')
  }
  const accessKeyId = config.s3.accessKeyId
  const secretAccessKey = config.s3.secretAccessKey
  const s3Credentials = accessKeyId && secretAccessKey
    ? { credentials: { accessKeyId, secretAccessKey } }
    : {}
  const distributionId = config.cdn.cloudfront.distributionId
  if (!distributionId) fail('An effective CloudFront distribution ID is required.')
  const cfAccessKeyId = config.cdn.cloudfront.accessKeyId || accessKeyId
  const cfSecretAccessKey = config.cdn.cloudfront.secretAccessKey || secretAccessKey
  const cloudfront = new CloudFrontClient({
    region: config.cdn.cloudfront.region || 'us-east-1',
    ...(cfAccessKeyId && cfSecretAccessKey
      ? { credentials: { accessKeyId: cfAccessKeyId, secretAccessKey: cfSecretAccessKey } }
      : {}),
  })

  const s3 = new S3Client({
    region,
    ...s3Credentials,
    ...(endpoint ? { endpoint } : {}),
    forcePathStyle,
  })

  const nextDir = path.join(ROOT, '.next')
  const staticDir = path.join(nextDir, 'static')
  const publicDir = path.join(ROOT, 'public')
  const requiredServerFilesPath = path.join(nextDir, 'required-server-files.json')
  const buildIdPath = path.join(nextDir, 'BUILD_ID')

  if (!fs.existsSync(requiredServerFilesPath)) {
    fail(`Missing ${requiredServerFilesPath}. Run npm run build in this workspace first.`)
  }
  if (!fs.existsSync(buildIdPath)) {
    fail(`Missing ${buildIdPath}. Run npm run build in this workspace first.`)
  }

  const buildId = fs.readFileSync(buildIdPath, 'utf8').trim()
  const requiredServerFiles = JSON.parse(fs.readFileSync(requiredServerFilesPath, 'utf8'))
  const builtAssetPrefix = normalizeOrigin(requiredServerFiles?.config?.assetPrefix || '')
  if (builtAssetPrefix !== cdnUrl) {
    fail(
      `Build assetPrefix (${builtAssetPrefix || '<empty>'}) does not match the publish CDN (${cdnUrl}). ` +
      'Set CDN_URL (or the admin Asset Base URL), then rebuild and publish the matching artifact.',
    )
  }

  // Prevent a restored admin DB or stale fallback file from sending production
  // assets to the development bucket/distribution. This is read-only, even in dry-run.
  const { Distribution: distribution } = await cloudfront.send(new GetDistributionCommand({ Id: distributionId }))
  const distributionConfig = distribution?.DistributionConfig
  const host = new URL(cdnUrl).hostname
  const hosts = [distribution?.DomainName, ...(distributionConfig?.Aliases?.Items || [])]
  const origin = distributionConfig?.Origins?.Items?.find(
    (item) => item.Id === distributionConfig.DefaultCacheBehavior?.TargetOriginId,
  )
  if (!distributionConfig?.Enabled || !hosts.includes(host)) {
    fail('The effective CDN hostname is not attached to the configured enabled CloudFront distribution.')
  }
  if (!origin || !origin.DomainName.startsWith(`${bucket}.s3`) || !origin.DomainName.endsWith('.amazonaws.com') ||
      origin.OriginPath?.replace(/^\/+|\/+$/g, '') !== rootPrefix || distributionConfig.CacheBehaviors?.Quantity) {
    fail('CloudFront routing does not match the effective S3 bucket/origin path. Ask IT to reconcile the static origin before publication.')
  }

  const staticPrefix = joinKey(rootPrefix, '_next/static')
  const publicPrefix = joinKey(rootPrefix, 'assets')

  const staticFiles = hasFlag('--skip-static') ? [] : walkFiles(staticDir).map((file) => ({
    ...file,
    s3Key: joinKey(staticPrefix, file.relative),
    publicPath: `/${joinKey('_next/static', file.relative).split('/').map(encodeURIComponent).join('/')}`,
    contentType: contentTypeFor(file.absolute),
  }))
  const publicFiles = hasFlag('--skip-public') ? [] : walkFiles(publicDir).map((file) => ({
    ...file,
    s3Key: joinKey(publicPrefix, file.relative),
    publicPath: `/${joinKey('assets', file.relative).split('/').map(encodeURIComponent).join('/')}`,
    contentType: contentTypeFor(file.absolute),
  }))

  log(`Atidi static CDN publisher ${dryRun ? '(DRY RUN)' : ''}`)
  log(`  workspace: ${ROOT}`)
  log(`  build:     ${buildId}`)
  log(`  bucket:    s3://${bucket}/${rootPrefix || ''}`)
  log(`  CDN:       ${cdnUrl}`)
  log(`  static:    ${staticPrefix}/ (${staticFiles.length} files)`)
  log(`  public:    ${publicPrefix}/ (${publicFiles.length} files)`)

  const staticRemote = staticFiles.length ? await listRemote(s3, bucket, `${staticPrefix}/`) : new Map()
  const publicRemote = publicFiles.length ? await listRemote(s3, bucket, `${publicPrefix}/`) : new Map()

  const staticActions = []
  const staticConflicts = []
  for (const file of staticFiles) {
    const hashes = await sha256File(file.absolute)
    const remote = staticRemote.get(file.s3Key)
    let matches = false
    if (remote) {
      matches = remote.size === hashes.size && remote.etag === hashes.md5
      if (!matches) {
        const head = await headRemote(s3, bucket, file.s3Key)
        matches = Boolean(head && Number(head.ContentLength) === hashes.size && head.Metadata?.sha256 === hashes.sha256)
      }
    }
    if (remote && !matches) {
      staticConflicts.push(file.s3Key)
    } else {
      staticActions.push({ ...file, ...hashes, action: remote ? 'skip' : 'upload' })
    }
  }

  if (staticConflicts.length > 0) {
    console.error('ERROR: refusing to overwrite immutable _next/static keys with different bytes:')
    for (const key of staticConflicts) console.error(`  ${key}`)
    console.error('Use a clean build with a new build id; do not replace an existing immutable chunk.')
    process.exit(1)
  }

  const publicActions = []
  for (const file of publicFiles) {
    const hashes = await sha256File(file.absolute)
    const remote = publicRemote.get(file.s3Key)
    let head = null
    if (remote) head = await headRemote(s3, bucket, file.s3Key)
    const bytesMatch = Boolean(
      head &&
      Number(head.ContentLength) === hashes.size &&
      (normalizedEtag(head.ETag) === hashes.md5 || head.Metadata?.sha256 === hashes.sha256),
    )
    const metadataMatch = Boolean(
      head &&
      head.ContentType === file.contentType &&
      head.CacheControl === PUBLIC_ASSET_CACHE_CONTROL,
    )
    publicActions.push({
      ...file,
      ...hashes,
      remote,
      action: head && bytesMatch && metadataMatch ? 'skip' : 'upload',
    })
  }

  // Refresh the bounded public manifest even when S3 bytes already match.
  // An earlier run may have uploaded successfully but failed invalidation;
  // byte equality alone cannot prove the edge cache contains those bytes.
  const invalidationPaths = [...new Set(publicActions.map((file) => file.publicPath))]

  const stalePublicKeys = []
  if (hasFlag('--prune-public')) {
    const localKeys = new Set(publicFiles.map((file) => file.s3Key))
    for (const key of publicRemote.keys()) {
      if (!localKeys.has(key)) stalePublicKeys.push(key)
    }
  }
  for (const key of stalePublicKeys) {
    const relative = key.slice(`${publicPrefix}/`.length)
    invalidationPaths.push(`/${joinKey('assets', relative).split('/').map(encodeURIComponent).join('/')}`)
  }

  const staticUploads = staticActions.filter((file) => file.action === 'upload')
  const publicUploads = publicActions.filter((file) => file.action === 'upload')
  const staticSkips = staticActions.filter((file) => file.action === 'skip')
  const publicSkips = publicActions.filter((file) => file.action === 'skip')

  log(`  to upload: ${staticUploads.length} static, ${publicUploads.length} public`)
  log(`  to skip:   ${staticSkips.length} static, ${publicSkips.length} public`)
  if (hasFlag('--prune-public')) log(`  to delete: ${stalePublicKeys.length} stale public keys`)
  if (verbose) {
    for (const file of staticUploads) log(`  + ${file.s3Key}`)
    for (const file of publicUploads) log(`  + ${file.s3Key}`)
    for (const key of stalePublicKeys) log(`  - ${key}`)
  }

  if (dryRun) {
    log(`  to invalidate: ${invalidationPaths.length} public paths (including unchanged files for retry safety)` )
    log(`DRY RUN complete; no uploads, deletes or invalidations performed.`)
    return
  }

  const errors = []

  for (const file of staticUploads) {
    try {
      const body = await fs.promises.readFile(file.absolute)
      const response = await s3.send(new PutObjectCommand({
        Bucket: bucket,
        Key: file.s3Key,
        Body: body,
        ContentType: file.contentType,
        CacheControl: IMMUTABLE_CACHE_CONTROL,
        Metadata: { sha256: file.sha256 },
      }))
      if (response.ETag && normalizedEtag(response.ETag) !== file.md5) {
        errors.push(`${file.s3Key}: uploaded ETag does not match local MD5`)
      }
    } catch (error) {
      errors.push(`${file.s3Key}: ${error.message}`)
    }
  }

  for (const file of publicUploads) {
    try {
      const body = await fs.promises.readFile(file.absolute)
      const response = await s3.send(new PutObjectCommand({
        Bucket: bucket,
        Key: file.s3Key,
        Body: body,
        ContentType: file.contentType,
        CacheControl: PUBLIC_ASSET_CACHE_CONTROL,
        Metadata: { sha256: file.sha256 },
      }))
      if (response.ETag && normalizedEtag(response.ETag) !== file.md5) {
        errors.push(`${file.s3Key}: uploaded ETag does not match local MD5`)
      }
    } catch (error) {
      errors.push(`${file.s3Key}: ${error.message}`)
    }
  }

  for (const key of stalePublicKeys) {
    try {
      await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }))
    } catch (error) {
      errors.push(`${key}: ${error.message}`)
    }
  }

  const invalidationIds = []
  if (invalidationPaths.length > 0 && !hasFlag('--no-invalidate')) {
    try {
      for (let index = 0; index < invalidationPaths.length; index += 1000) {
        const batch = invalidationPaths.slice(index, index + 1000)
        const result = await cloudfront.send(new CreateInvalidationCommand({
          DistributionId: distributionId,
          InvalidationBatch: {
            CallerReference: `static-cdn-${randomUUID()}`,
            Paths: { Quantity: batch.length, Items: batch },
          },
        }))
        if (result.Invalidation?.Id) invalidationIds.push(result.Invalidation.Id)
      }
    } catch (error) {
      errors.push(`CloudFront invalidation request failed: ${error.message}`)
    }

    if (errors.length === 0 && invalidationIds.length > 0 && !hasFlag('--no-wait')) {
      const timeoutSeconds = Number(getValue('--wait-invalidation', '300'))
      const deadline = Date.now() + timeoutSeconds * 1000
      for (const id of invalidationIds) {
        let completed = false
        while (Date.now() < deadline) {
          try {
            const result = await cloudfront.send(new GetInvalidationCommand({
              DistributionId: distributionId,
              Id: id,
            }))
            const status = result.Invalidation?.Status
            if (status === 'Completed') {
              completed = true
              break
            }
            if (status !== 'InProgress') {
              errors.push(`CloudFront invalidation ${id} ended with status ${status}`)
              break
            }
          } catch (error) {
            errors.push(`CloudFront invalidation ${id} status check failed: ${error.message}`)
            break
          }
          await sleep(2000)
        }
        if (!completed && !errors.some((error) => error.includes(id))) {
          errors.push(`CloudFront invalidation ${id} did not complete within ${timeoutSeconds}s`)
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error(`FAILED: ${errors.length} publication error(s)`)
    for (const error of errors) console.error(`  ${error}`)
    process.exit(1)
  }

  log(`Published build ${buildId}.`)
  log(`  uploaded: ${staticUploads.length} static, ${publicUploads.length} public`)
  log(`  skipped:  ${staticSkips.length} static, ${publicSkips.length} public`)
  if (stalePublicKeys.length) log(`  deleted:  ${stalePublicKeys.length} stale public keys`)
  if (invalidationIds.length) log(`  invalidations: ${invalidationIds.join(', ')}`)
  if (hasFlag('--no-invalidate')) log('  invalidations: skipped (--no-invalidate)')
  log(`  public base: ${cdnUrl}/assets/`)
  log(`  static base: ${cdnUrl}/_next/static/`)
}

main().catch((error) => {
  console.error(`ERROR: ${error?.stack || error}`)
  process.exit(1)
})
