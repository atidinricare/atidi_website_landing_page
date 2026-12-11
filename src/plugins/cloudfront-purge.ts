import { randomUUID } from 'node:crypto'
import { CloudFrontClient, CreateInvalidationCommand } from '@aws-sdk/client-cloudfront'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionSlug, Config, Plugin } from 'payload'

interface CloudFrontPurgeConfig {
  enabled?: boolean
  distributionId: string
  region?: string
  accessKeyId?: string
  secretAccessKey?: string
  collections?: string[]
  globals?: string[]
  events?: ('create' | 'update' | 'delete')[]
  buildPaths?: (args: { collection?: string; global?: string; doc: any; previousDoc?: any }) => string[]
  /** Convert a deleted S3 object key into a CloudFront invalidation path (for Payload 4 post-commit file deletions). */
  keyToPath?: (key: string) => string | null
}

export const cloudfrontPurgePlugin = (config: CloudFrontPurgeConfig): Plugin => {
  const {
    enabled = true,
    distributionId,
    region = 'us-east-1',
    accessKeyId,
    secretAccessKey,
    collections = [],
    globals = [],
    events = ['create', 'update', 'delete'],
    buildPaths = () => ['/*'],
    keyToPath,
  } = config

  if (!enabled || !distributionId) {
    return (incomingConfig: Config): Config => incomingConfig
  }

  const cloudfront = new CloudFrontClient({
    region,
    credentials: accessKeyId && secretAccessKey
      ? { accessKeyId, secretAccessKey }
      : undefined, // Uses default AWS credentials chain if not provided
  })

  const invalidateCache = async (paths: string[]) => {
    paths = [...new Set(paths.filter(Boolean))]
    if (!paths.length) return
    try {
      const command = new CreateInvalidationCommand({
        DistributionId: distributionId,
        InvalidationBatch: {
          CallerReference: `payload-${randomUUID()}`,
          Paths: {
            Quantity: paths.length,
            Items: paths,
          },
        },
      })

      const response = await cloudfront.send(command)
      console.log(`[CloudFront] Cache invalidated for paths: ${paths.join(', ')}`)
      console.log(`[CloudFront] Invalidation ID: ${response.Invalidation?.Id}`)
      return response
    } catch (error) {
      // CDN permission/outage failures must not roll back successful CMS uploads or edits.
      const failure = error as { name?: string; message?: string; $metadata?: { httpStatusCode?: number } }
      console.error('[CloudFront] Cache invalidation failed:', {
        name: failure.name, status: failure.$metadata?.httpStatusCode, message: failure.message,
      })
    }
  }

  const safeBuildPaths = (args: { collection?: string; global?: string; doc: any; previousDoc?: any }): string[] => {
    try {
      return buildPaths(args)
    } catch (error) {
      console.error('[CloudFront] Failed to build invalidation paths:', (error as Error).message)
      return []
    }
  }

  // Batch post-commit deleted object keys (e.g. original + variants from a single delete/replace)
  // into one CreateInvalidation request after S3 DeleteObject completes.
  const pendingDeletedPaths = new Set<string>()
  let flushTimer: ReturnType<typeof setTimeout> | null = null

  const queueDeletedPath = (pathStr: string | null) => {
    if (!pathStr) return
    pendingDeletedPaths.add(pathStr)
    if (flushTimer) clearTimeout(flushTimer)
    flushTimer = setTimeout(() => {
      flushTimer = null
      const batch = [...pendingDeletedPaths]
      pendingDeletedPaths.clear()
      void invalidateCache(batch)
    }, 100)
  }

  return (incomingConfig: Config): Config => {
    const modifiedGlobals = incomingConfig.globals?.map((global) => {
      if (!globals.includes(global.slug)) {
        return global
      }

      return {
        ...global,
        hooks: {
          ...global.hooks,
          afterChange: [
            ...(global.hooks?.afterChange || []),
            async ({ doc }: { doc: any }) => {
              if (events.includes('update')) {
                const paths = safeBuildPaths({ global: global.slug, doc })
                await invalidateCache(paths)
              }
              return doc
            },
          ],
        },
      }
    })

    const existingOnInit = incomingConfig.onInit

    return {
      ...incomingConfig,
      globals: modifiedGlobals,
      // Register collection hooks & fileOperations wrappers in onInit so they ALWAYS run
      // AFTER config.storage (s3Storage / cloudStoragePlugin) has initialized.
      onInit: async (payload) => {
        if (existingOnInit) {
          await existingOnInit(payload)
        }

        for (const slug of collections) {
          const collectionEntry = payload.collections[slug as CollectionSlug]
          if (!collectionEntry) continue

          const collConfig = collectionEntry.config as any
          const uploadConfig = typeof collConfig.upload === 'object' ? collConfig.upload : null
          let wrappedManagedDelete = false

          if (keyToPath && uploadConfig?.fileOperations && typeof uploadConfig.fileOperations.delete === 'function') {
            const origDelete = uploadConfig.fileOperations.delete.bind(uploadConfig.fileOperations)
            uploadConfig.fileOperations.delete = async (args: { key: string; req: any }) => {
              const result = await origDelete(args)
              if (events.includes('delete') || events.includes('update')) {
                try {
                  queueDeletedPath(keyToPath(args.key))
                } catch (err) {
                  console.error('[CloudFront] Failed to map deleted key to CDN path:', (err as Error).message)
                }
              }
              return result
            }
            wrappedManagedDelete = true
          }

          collConfig.hooks = collConfig.hooks || {}

          const afterChangeHook: CollectionAfterChangeHook = async ({ doc, operation, previousDoc, req }) => {
            if (req.context?.skipCloudStorage) return doc
            if (
              (operation === 'create' && events.includes('create')) ||
              (operation === 'update' && events.includes('update'))
            ) {
              // When managed post-commit delete wrapping is active, replaced files from previousDoc
              // are invalidated right after S3 deletes them; only invalidate doc's current paths here
              // (which are already written to S3 by stage() prior to afterChange).
              const paths = wrappedManagedDelete
                ? safeBuildPaths({ collection: slug, doc })
                : safeBuildPaths({ collection: slug, doc, previousDoc })
              await invalidateCache(paths)
            }
            return doc
          }

          const afterDeleteHook: CollectionAfterDeleteHook = async ({ id, doc, req }) => {
            if (!events.includes('delete')) return doc
            const managedDeletes = req.context?._payloadManagedDeletedUploads as Set<string> | undefined
            const isManagedDelete =
              wrappedManagedDelete && Boolean(managedDeletes?.has(JSON.stringify([slug, String(id)])))
            // For Payload 4 managed deletions, S3 objects are removed post-commit via
            // fileOperations.delete — wait for our wrapper to invalidate after S3 deletion succeeds.
            if (isManagedDelete) {
              return doc
            }
            const paths = safeBuildPaths({ collection: slug, doc })
            await invalidateCache(paths)
            return doc
          }

          collConfig.hooks.afterChange = [...(collConfig.hooks.afterChange || []), afterChangeHook]
          collConfig.hooks.afterDelete = [...(collConfig.hooks.afterDelete || []), afterDeleteHook]
        }
      },
    }
  }
}
