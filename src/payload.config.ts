import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor, LinkFeature, FixedToolbarFeature } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { cloudflarePurgePlugin } from './plugins/cloudflare-purge'
import { cloudfrontPurgePlugin } from './plugins/cloudfront-purge'
import { s3Storage } from '@payloadcms/storage-s3'
import { readStorageConfig, getStaticCdnOrigin } from './lib/storage-config'
import { mediaPublicURL, mediaInvalidationPaths, mediaPublicPathFromKey, mediaOriginPrefix } from './lib/media-url'
import { getStaticAssetUrl } from './lib/static-asset-url'
import { atidiMCP } from './plugins/mcp'
import { migrations } from './migrations'
import { adminTotpPlugin } from './plugins/adminTotp'

const storageConfig = readStorageConfig()
// Next inlines this value into production bundles. A different runtime CDN
// needs a matching rebuild/publication, rather than mixed old/new asset URLs.
const builtStaticCdn = process.env.NEXT_PUBLIC_STATIC_CDN_URL
if (process.env.NODE_ENV === 'production' && builtStaticCdn !== undefined && builtStaticCdn !== getStaticCdnOrigin(storageConfig)) {
  throw new Error('CDN configuration differs from this build. Rebuild and publish static assets before starting the application.')
}

// Collections
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Treatments } from './collections/Treatments'
import { Locations } from './collections/Locations'
import { Clinics } from './collections/Clinics'
import { Posts } from './collections/Posts'
import { FAQs } from './collections/FAQs'
import { Testimonials } from './collections/Testimonials'
import { Categories } from './collections/Categories'
import { Pages } from './collections/Pages'
//import { Activities } from './collections/Activities'

// Globals
import { SiteSettings } from './globals/SiteSettings'
import { Navigation } from './globals/Navigation'
import { Footer } from './globals/Footer'
import { TrackingSettings } from './globals/TrackingSettings'
import { sharpTransformer } from '@payloadcms/transformer-sharp'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

function getValidUrl(url?: string): string | undefined {
  if (!url || typeof url !== 'string') return undefined
  const trimmed = url.trim()
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return undefined
  try {
    const parsed = new URL(trimmed)
    return parsed.origin
  } catch {
    return undefined
  }
}

const configuredServerUrl =
  getValidUrl(process.env.NEXT_PUBLIC_SERVER_URL) ||
  getValidUrl(process.env.SITE_URL) ||
  'https://dev1.atidinricare.com'

const authOrigin = (process.env.PAYLOAD_TOTP_ORIGIN || process.env.SITE_URL)
  ? new URL(process.env.PAYLOAD_TOTP_ORIGIN || process.env.SITE_URL!).origin
  : undefined

// Preserve the client's browser/API integrations; native 2FA independently
// enforces the exact configured CMS origin for authentication requests.
const allowedOrigins = [...new Set([
  'https://dev1.atidinricare.com',
  'https://atidinricare.com',
  'https://www.atidinricare.com',
  'https://athidi-payload-node-dev.ktree.org',
  'http://18.60.231.46:3000',
  'http://18.60.231.46',
  'http://localhost:3000',
  'https://localhost:3000',
  'http://localhost:5173',
  getValidUrl(process.env.NEXT_PUBLIC_SERVER_URL),
  getValidUrl(process.env.SITE_URL),
  authOrigin,
].filter((origin): origin is string => Boolean(origin)))]

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  cookiePrefix: process.env.PAYLOAD_COOKIE_PREFIX || 'atidi-native',
  // Leaving serverURL undefined allows Payload to use relative URLs on the client,
  // working seamlessly across https://dev1.atidinricare.com, staging, and localhost
  serverURL: authOrigin || getValidUrl(process.env.NEXT_PUBLIC_SERVER_URL) || undefined,

  cors: allowedOrigins,

  csrf: allowedOrigins,

  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '- Atidi NRI Care',
      description: 'Atidi NRI Care Content Management System',
      icons: [{ url: getStaticAssetUrl('/admin-icon.png') }],
    },
    components: {
      graphics: {
        Logo: '@/components/admin/Logo',
        Icon: '@/components/admin/Icon',
      },
    },
  },

  i18n: {
    fallbackLanguage: 'en',
  },

  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      // The default config ships only the inline toolbar, which appears when
      // text is selected -- editors reported they could not find the alignment
      // controls at all. This adds a toolbar that is always visible.
      FixedToolbarFeature(),
      LinkFeature({
        // Enables internal links to these Payload collections in the rich text editor
        enabledCollections: ['pages', 'posts', 'treatments', 'locations'],
      }),
    ],
  }),

  collections: [
    Users,
    Media,
    Treatments,
    Locations,
    Clinics,
    Posts,
    FAQs,
    Testimonials,
    Categories,
    Pages,
    //Activities,
  ],

  globals: [
    SiteSettings,
    Navigation,
    Footer,
    TrackingSettings,
  ],

  db: postgresAdapter({
    push: false,
    prodMigrations: migrations,
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  }),

  // Payload 4: storage adapters live at the top level, not inside `plugins`.
  // Always register S3. Image builds have no database, so S3 is off and omitting
  // the adapter removes `prefix` and `_objectKey` from the generated Media type.
  // `enabled: false` keeps those fields and does not open a client. A normal
  // start still follows Site Settings and `.env`.
  storage: [
    s3Storage({
      enabled: storageConfig.s3.enabled,
      collections: {
        media: {
          prefix: mediaOriginPrefix(storageConfig) || 'media',
          ...(storageConfig.s3.assetBaseUrl ? {
            disablePayloadAccessControl: true as const,
            generateFileURL: ({ filename, prefix }) => mediaPublicURL(storageConfig, filename, prefix),
          } : {}),
        },
      },
      bucket: storageConfig.s3.bucket,
      config: {
        credentials: {
          accessKeyId: storageConfig.s3.accessKeyId,
          secretAccessKey: storageConfig.s3.secretAccessKey,
        },
        region: storageConfig.s3.region,
        ...(storageConfig.s3.endpoint ? { endpoint: storageConfig.s3.endpoint } : {}),
        forcePathStyle: storageConfig.s3.forcePathStyle,
      },
    }),
  ],

  plugins: [
    atidiMCP,
    adminTotpPlugin(),
    seoPlugin({
      collections: ['treatments', 'locations', 'posts', 'pages'],
      uploadsCollection: 'media',
      generateTitle: ({ doc }) => `${(doc as any)?.name || (doc as any)?.title || ''} - Atidi NRI Care`,
      generateDescription: ({ doc }) => (doc as any)?.description || (doc as any)?.tagline || '',
      generateURL: ({ doc, collectionSlug }) => {
        const slug = (doc as any)?.slug || ''
        const base = configuredServerUrl || 'https://dev1.atidinricare.com'
        if (collectionSlug === 'pages') return slug === 'home' ? base : `${base}/${slug}`
        if (collectionSlug === 'posts') return `${base}/blog/${slug}`
        return `${base}/${collectionSlug}/${slug}`
      },
      // The plugin ships title/description/image only. The routes already read
      // meta.keywords, but the field never existed, so the keywords tag was
      // never emitted. Add it here along with a slot for per-page structured
      // data, so both appear on every SEO-enabled collection.
      fields: ({ defaultFields }) => [
        ...defaultFields,
        {
          name: 'keywords',
          type: 'text',
          label: 'Focus Keywords',
          admin: {
            description:
              'Comma-separated, most important first. Example: dental implants India, NRI dental care, cost of implants',
          },
        },
        {
          name: 'schema',
          type: 'json',
          label: 'Structured Data (JSON-LD)',
          admin: {
            description:
              'Optional schema.org JSON-LD for this page, pasted as a JSON object or an array of objects. Rendered verbatim in a <script type="application/ld+json"> tag. Leave empty to emit nothing.',
          },
        },
        {
          name: 'ogTitle',
          type: 'text',
          label: 'OG Title',
          admin: {
            description:
              'Optional social share title (WhatsApp, LinkedIn, Facebook). Falls back to SEO Title when empty.',
          },
        },
        {
          name: 'ogDescription',
          type: 'textarea',
          label: 'OG Description',
          admin: {
            description:
              'Optional social share description (WhatsApp, LinkedIn, Facebook). Falls back to Meta Description when empty.',
          },
        },
      ],
    }),
    // Cloudflare CDN Cache Purge - enabled/disabled via Site Settings > CDN Settings tab
    ...(storageConfig.cdn.provider === 'cloudflare'
      ? [
          cloudflarePurgePlugin({
            apiToken: storageConfig.cdn.cloudflare.apiToken,
            zoneId: storageConfig.cdn.cloudflare.zoneId,
            baseUrl: configuredServerUrl,
            enabled: process.env.NODE_ENV === 'production',
            collections: ['treatments', 'locations', 'clinics', 'posts', 'pages', 'media'],
            globals: ['site-settings', 'navigation', 'footer'],
            events: ['afterChange', 'afterDelete'],
            urlBuilder: ({ baseUrl, collectionSlug, doc }) => {
              if (collectionSlug === 'treatments') return [`${baseUrl}/treatments/${doc.slug}`];
              if (collectionSlug === 'locations') return [`${baseUrl}/locations/${doc.slug}`];
              if (collectionSlug === 'posts') return [`${baseUrl}/blog/${doc.slug}`];
              if (collectionSlug === 'pages') return [`${baseUrl}/${doc.slug}`];
              return baseUrl ? [baseUrl] : [];
            },
          }),
        ]
      : []),

    // CloudFront's media distribution is enabled by the admin CDN selection or env vars.
    ...(storageConfig.cdn.provider === 'cloudfront'
      ? [
          cloudfrontPurgePlugin({
            enabled: true,
            distributionId: storageConfig.cdn.cloudfront.distributionId,
            region: storageConfig.cdn.cloudfront.region,
            accessKeyId: storageConfig.cdn.cloudfront.accessKeyId || storageConfig.s3.accessKeyId,
            secretAccessKey: storageConfig.cdn.cloudfront.secretAccessKey || storageConfig.s3.secretAccessKey,
            collections: ['media'],
            events: ['update', 'delete'],
            buildPaths: ({ doc, previousDoc }) => mediaInvalidationPaths(storageConfig, doc, previousDoc),
            keyToPath: (key) => mediaPublicPathFromKey(storageConfig, key),
          }),
        ]
      : []),

  ],

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  graphQL: {
    schemaOutputFile: path.resolve(dirname, 'generated-schema.graphql'),
  },
  upload: { transformers: [sharpTransformer({ collections: { media: { variants: [
        {
            name: 'thumbnail',
            width: 300,
            height: 300,
            position: 'centre',
        },
        {
            name: 'card',
            width: 600,
            height: 400,
            position: 'centre',
        },
        {
            name: 'hero',
            width: 1920,
            height: 1080,
            position: 'centre',
        },
    ] } } })] },
})
