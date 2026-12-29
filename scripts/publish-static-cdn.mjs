import { createHash, randomUUID } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { S3Client, HeadObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3'
import { CloudFrontClient, CreateInvalidationCommand, waitUntilInvalidationCompleted } from '@aws-sdk/client-cloudfront'
import { readStorageConfig, getStaticCdnOrigin } from '../src/lib/storage-config.ts'
import { getContentType, PUBLIC_ASSET_CACHE_CONTROL } from '../src/lib/static-asset-metadata.ts'

const IMMUTABLE_CACHE_CONTROL = 'public, max-age=31536000, immutable'

async function listFiles(directory, prefix = '') {
  const files = []
  for (const entry of (await readdir(directory, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    const filePath = path.join(directory, entry.name)
    const name = path.posix.join(prefix, entry.name)
    if (entry.isDirectory()) files.push(...await listFiles(filePath, name))
    else if (entry.isFile()) files.push({ filePath, name })
    else throw new Error(`Unsupported static asset: ${filePath}`)
  }
  return files
}

async function headObject(client, bucket, key) {
  try {
    return await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }))
  } catch (error) {
    if (error.$metadata?.httpStatusCode === 404) return null
    throw error
  }
}

async function publish() {
  const config = readStorageConfig()
  const cdn = getStaticCdnOrigin(config)
  if (!cdn) {
    console.log('Static CDN disabled; assets remain local.')
    return
  }
  const { bucket, region, accessKeyId, secretAccessKey, endpoint, forcePathStyle } = config.s3
  const distributionId = config.cdn.cloudfront.distributionId
  if (!bucket || !accessKeyId || !secretAccessKey || !distributionId) {
    throw new Error('Static CDN publication requires S3 credentials, a bucket and a CloudFront distribution ID in deployment settings or Site Settings.')
  }
  const prefix = config.cdn.cloudfront.originPath.replace(/^\/+|\/+$/g, '')
  if (prefix && prefix.split('/').some(part => !part || part === '.' || part === '..')) {
    throw new Error('CloudFront origin path must be a relative S3 folder.')
  }
  // These are the exact directories packaged in the release image.
  const buildId = (await readFile('.next/BUILD_ID', 'utf8')).trim()
  const files = []
  for (const { directory, target, immutable } of [
    { directory: '.next/static', target: '_next/static', immutable: true },
    { directory: 'public', target: 'assets', immutable: false },
  ]) {
    const entries = await listFiles(directory)
    if (!entries.length) throw new Error(`No static assets found in ${directory}`)
    for (const file of entries) {
      const body = await readFile(file.filePath)
      files.push({
        ...file,
        key: path.posix.join(prefix, target, file.name),
        cdnPath: `/${target}/${file.name.split('/').map(encodeURIComponent).join('/')}`,
        immutable,
        size: body.length,
        sha256: createHash('sha256').update(body).digest('hex'),
        md5: createHash('md5').update(body).digest('hex'),
        contentType: getContentType(file.name),
        cacheControl: immutable ? IMMUTABLE_CACHE_CONTROL : PUBLIC_ASSET_CACHE_CONTROL,
      })
    }
  }
  const publicationHash = createHash('sha256').update(JSON.stringify({
    cdn, distributionId, buildId,
    files: files.map(({ key, sha256, contentType, cacheControl }) => ({ key, sha256, contentType, cacheControl })),
  })).digest('hex')
  // One current-state marker, rather than a per-build public marker, makes
  // rollback republish mutable public files when a newer build changed them.
  const markerKey = path.posix.join(prefix, '.static-cdn-publication')
  const s3 = new S3Client({ region, credentials: { accessKeyId, secretAccessKey }, forcePathStyle, ...(endpoint ? { endpoint } : {}) })
  const cloudfront = new CloudFrontClient({
    region: config.cdn.cloudfront.region || 'us-east-1',
    credentials: {
      accessKeyId: config.cdn.cloudfront.accessKeyId || accessKeyId,
      secretAccessKey: config.cdn.cloudfront.secretAccessKey || secretAccessKey,
    },
  })
  try {
    const marker = await headObject(s3, bucket, markerKey)
    const alreadyPublished = marker?.Metadata?.sha256 === publicationHash
    let next = 0
    let uploaded = 0
    await Promise.all(Array.from({ length: 8 }, async () => {
      while (next < files.length) {
        const file = files[next++]
        const head = await headObject(s3, bucket, file.key)
        const matches = head && head.ContentLength === file.size &&
          (head.Metadata?.sha256 === file.sha256 || head.ETag === `"${file.md5}"`)
        if (head && file.immutable && !matches) {
          throw new Error(`Refusing to overwrite an immutable build file: ${file.key}`)
        }
        if (matches && head.ContentType === file.contentType && head.CacheControl === file.cacheControl) continue
        await s3.send(new PutObjectCommand({
          Bucket: bucket, Key: file.key, Body: await readFile(file.filePath),
          ContentType: file.contentType, CacheControl: file.cacheControl,
          Metadata: { sha256: file.sha256 },
        }))
        uploaded++
      }
    }))
    if (alreadyPublished && uploaded === 0) {
      console.log(`Static CDN verified for build ${buildId}: all ${files.length} files unchanged.`)
      return
    }
    // Invalidate even matching files after an interrupted attempt: successful
    // S3 uploads do not prove that an earlier edge invalidation completed.
    const paths = [...new Set(files.map(file => file.cdnPath))]
    for (let index = 0; index < paths.length; index += 1000) {
      const batch = paths.slice(index, index + 1000)
      const response = await cloudfront.send(new CreateInvalidationCommand({
        DistributionId: distributionId,
        InvalidationBatch: { CallerReference: randomUUID(), Paths: { Quantity: batch.length, Items: batch } },
      }))
      const invalidationId = response.Invalidation?.Id
      if (!invalidationId) throw new Error('CloudFront did not return an invalidation ID.')
      console.log(`Waiting for CloudFront invalidation ${invalidationId}...`)
      await waitUntilInvalidationCompleted({ client: cloudfront, maxWaitTime: 180 }, {
        DistributionId: distributionId, Id: invalidationId,
      })
    }
    // Do not mark a partially uploaded or still-cached release as ready.
    await s3.send(new PutObjectCommand({
      Bucket: bucket, Key: markerKey, Body: publicationHash,
      ContentType: 'text/plain', CacheControl: 'no-store', Metadata: { sha256: publicationHash },
    }))
    console.log(`Static CDN ready for build ${buildId}: ${uploaded} uploaded, ${files.length - uploaded} unchanged.`)
  } finally {
    s3.destroy()
    cloudfront.destroy()
  }
}

publish().catch(error => {
  console.error(`Static CDN publication failed: ${error.message}`)
  process.exitCode = 1
})
