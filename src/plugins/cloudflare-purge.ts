import type { Config, Plugin } from 'payload'

type UrlBuilderArgs = {
  baseUrl?: string
  collectionSlug?: string
  globalSlug?: string
  doc: any
}

interface CloudflarePurgeConfig {
  enabled?: boolean
  apiToken: string
  zoneId: string
  baseUrl?: string
  collections?: string[]
  globals?: string[]
  events?: ('afterChange' | 'afterDelete')[]
  urlBuilder?: (args: UrlBuilderArgs) => string[]
}

/**
 * Local replacement for payload-plugin-cloudflare-purge, which has no
 * Payload 4 peer range. Mirrors the behaviour the CMS relied on: purge the
 * affected URLs from Cloudflare after a document is published or deleted.
 */
export const cloudflarePurgePlugin = (config: CloudflarePurgeConfig): Plugin => {
  const {
    enabled = true,
    apiToken,
    zoneId,
    baseUrl,
    collections = [],
    globals = [],
    events = ['afterChange', 'afterDelete'],
    urlBuilder = ({ baseUrl: siteUrl }) => (siteUrl ? [siteUrl] : []),
  } = config

  if (!enabled || !apiToken || !zoneId) {
    return (incomingConfig: Config): Config => incomingConfig
  }

  const purgeCache = async (files: string[]) => {
    if (!files.length) {
      return
    }

    try {
      const response = await fetch(
        `https://api.cloudflare.com/client/v4/zones/${zoneId}/purge_cache`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ files }),
        },
      )

      // Cloudflare can answer HTTP 200 with success:false (e.g. invalid URLs).
      const body = await response.json().catch(() => null)
      if (!response.ok || body?.success === false) {
        console.warn(
          `[Cloudflare] Cache purge unsuccessful (${response.status}):`,
          body?.errors ?? response.statusText,
        )
        return
      }

      console.log(`[Cloudflare] Cache purged for URLs: ${files.join(', ')}`)
    } catch (error) {
      // Cache invalidation must never block a content save or delete.
      console.error('[Cloudflare] Cache purge failed:', error)
    }
  }

  // Draft-aware collections must only purge on a real publish transition,
  // matching the behaviour of the plugin this replaces.
  const shouldPurgeAfterChange = ({ doc, previousDoc }: { doc: any; previousDoc?: any }) => {
    if (doc?._status === 'draft') {
      return false
    }
    if (doc?._status === 'published' && previousDoc?._status === 'published') {
      return false
    }
    return true
  }

  return (incomingConfig: Config): Config => {
    const modifiedCollections = incomingConfig.collections?.map((collection) => {
      if (!collections.includes(collection.slug)) {
        return collection
      }

      return {
        ...collection,
        hooks: {
          ...collection.hooks,
          afterChange: [
            ...(collection.hooks?.afterChange || []),
            async ({ doc, previousDoc }: { doc: any; previousDoc?: any }) => {
              if (
                events.includes('afterChange') &&
                shouldPurgeAfterChange({ doc, previousDoc })
              ) {
                await purgeCache(
                  urlBuilder({ baseUrl, collectionSlug: collection.slug, doc }),
                )
              }
              return doc
            },
          ],
          afterDelete: [
            ...(collection.hooks?.afterDelete || []),
            async ({ doc }: { doc: any }) => {
              if (events.includes('afterDelete')) {
                await purgeCache(urlBuilder({ baseUrl, collectionSlug: collection.slug, doc }))
              }
              return doc
            },
          ],
        },
      }
    })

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
            async ({ doc, previousDoc }: { doc: any; previousDoc?: any }) => {
              if (
                events.includes('afterChange') &&
                shouldPurgeAfterChange({ doc, previousDoc })
              ) {
                await purgeCache(urlBuilder({ baseUrl, globalSlug: global.slug, doc }))
              }
              return doc
            },
          ],
        },
      }
    })

    return {
      ...incomingConfig,
      collections: modifiedCollections,
      globals: modifiedGlobals,
    }
  }
}
