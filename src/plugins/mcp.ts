import { mcpOAuth } from './adminTotp/mcpOAuth'
import { mcpPlugin, type MCPPluginConfig } from '@payloadcms/plugin-mcp'
import { definePlugin, type CollectionSlug, type GlobalSlug, type PayloadRequest } from 'payload'

const contentCollections = new Set([
  'media', 'treatments', 'locations', 'clinics', 'posts', 'faqs',
  'testimonials', 'categories', 'pages',
])
const contentGlobals = new Set(['navigation', 'footer', 'hero-content'])

const canRead = (req: PayloadRequest) =>
  req.user?.collection === 'users' && ['admin', 'editor', 'viewer'].includes(req.user.role)
const canWrite = (req: PayloadRequest) =>
  req.user?.collection === 'users' && ['admin', 'editor'].includes(req.user.role)

export const atidiMCP = definePlugin({
  slug: '@payloadcms/plugin-mcp',
  order: 10,
  plugin: async ({ config }) => {
    const collections: MCPPluginConfig['collections'] = {}
    for (const collection of config.collections ?? []) {
      const allowed = contentCollections.has(collection.slug)
      const access = (operation: 'read' | 'create' | 'update' | 'delete') =>
        ({ req, permissions }: Parameters<NonNullable<MCPPluginConfig['access']>>[0]) =>
          allowed && Boolean(permissions?.collections?.[collection.slug]?.[operation]) &&
          (operation === 'read' ? canRead(req) : operation === 'delete'
            ? req.user?.collection === 'users' && req.user.role === 'admin'
            : canWrite(req))

      collections[collection.slug as CollectionSlug] = {
        tools: {
          find: { access: access('read') },
          count: { access: access('read') },
          findDistinct: { access: access('read') },
          findVersions: { access: access('read') },
          findVersionByID: { access: access('read') },
          countVersions: { access: access('read') },
          getCollectionSchema: { access: access('read') },
          getUploadInstructions: { access: access('create') },
          create: { access: access('create') },
          update: { access: access('update') },
          duplicate: { access: access('create') },
          restoreVersion: { access: access('update') },
          delete: { access: access('delete') },
        },
      }
    }

    const globals: MCPPluginConfig['globals'] = {}
    for (const global of config.globals ?? []) {
      const allowed = contentGlobals.has(global.slug)
      const read = ({ req, permissions }: Parameters<NonNullable<MCPPluginConfig['access']>>[0]) =>
        allowed && canRead(req) && Boolean(permissions?.globals?.[global.slug]?.read)
      const update = ({ req, permissions }: Parameters<NonNullable<MCPPluginConfig['access']>>[0]) =>
        allowed && canWrite(req) && Boolean(permissions?.globals?.[global.slug]?.update)
      globals[global.slug as GlobalSlug] = {
        tools: {
          find: { access: read },
          getGlobalSchema: { access: update },
          update: { access: update },
          findGlobalVersions: { access: read },
          findGlobalVersionByID: { access: read },
          countGlobalVersions: { access: read },
          restoreGlobalVersion: { access: update },
        },
      }
    }

    const result = await mcpPlugin({
      access: ({ req }) => canRead(req),
      collections,
      globals,
      oauth: {
        ...mcpOAuth,
        resource: ({ req }) => {
          const url = new URL(req.url!)
          const origin = process.env.NODE_ENV === 'production' && process.env.SITE_URL
            ? process.env.SITE_URL
            : `${url.protocol}//${req.headers.get('host') || url.host}`
          return new URL(`${config.routes?.api || '/api'}/mcp`, origin).href
        },
      },
      mcp: { serverOptions: { serverInfo: { name: 'ATIDI CMS', version: '1.0.0' } } },
    })(config)

    return {
      ...result,
      endpoints: result.endpoints?.map((endpoint) => endpoint.path !== '/mcp' ? endpoint : {
        ...endpoint,
        handler: (req) => {
          // The beta plugin supports a development-only access bypass. Never expose it here.
          if (new URL(req.url!).searchParams.has('overrideAccess')) {
            return new Response('MCP access overrides are disabled.', { status: 403 })
          }
          return endpoint.handler(req)
        },
      }),
    }
  },
})()
