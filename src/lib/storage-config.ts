import fs from 'fs'
import path from 'path'
import { execFileSync } from 'child_process'

const CONFIG_FILE = path.resolve(process.cwd(), 'storage-config.json')

export interface StorageConfig {
  s3: {
    enabled: boolean
    bucket: string
    region: string
    accessKeyId: string
    secretAccessKey: string
    endpoint: string
    forcePathStyle: boolean
    assetBaseUrl: string
  }
  cdn: {
    provider: 'none' | 'cloudflare' | 'cloudfront'
    cloudflare: {
      apiToken: string
      zoneId: string
    }
    cloudfront: {
      distributionId: string
      region: string
      accessKeyId: string
      secretAccessKey: string
      originPath: string
    }
  }
}

const defaults: StorageConfig = {
  s3: {
    enabled: false,
    bucket: 'atidi-media',
    region: 'us-east-1',
    accessKeyId: '',
    secretAccessKey: '',
    endpoint: '',
    forcePathStyle: true,
    assetBaseUrl: '',
  },
  cdn: {
    provider: 'none',
    cloudflare: { apiToken: '', zoneId: '' },
    cloudfront: {
      distributionId: '',
      region: 'us-east-1',
      accessKeyId: '',
      secretAccessKey: '',
      originPath: '/media',
    },
  },
}

/**
 * Read storage config from the database via a short synchronous subprocess.
 *
 * Why subprocess: `readStorageConfig` runs at module load (during payload.config.ts
 * evaluation), which is a synchronous context. The `pg` driver is async-only.
 * Running a tiny Node child with `execFileSync` gives us a blocking DB read
 * without forcing `buildConfig` to become async.
 *
 * Returns `null` when:
 *   - `DATABASE_URI` env var is missing,
 *   - the DB is unreachable,
 *   - the `site_settings` row doesn't exist yet (fresh DB),
 *   - or any SQL error occurs.
 * The caller falls through to the file / defaults path on null.
 */
function readStorageConfigFromDb(): StorageConfig | null {
  if (!process.env.DATABASE_URI) return null

  const script = `
    const { Client } = require('pg');
    (async () => {
      const c = new Client({ connectionString: process.env.DATABASE_URI });
      await c.connect();
      try {
        const r = await c.query(\`
          SELECT
            storage_settings_s3_enabled AS s3_enabled,
            storage_settings_s3_bucket AS s3_bucket,
            storage_settings_s3_region AS s3_region,
            storage_settings_s3_access_key_id AS s3_access_key_id,
            storage_settings_s3_secret_access_key AS s3_secret_access_key,
            storage_settings_s3_endpoint AS s3_endpoint,
            storage_settings_s3_force_path_style AS s3_force_path_style,
            storage_settings_s3_asset_base_url AS s3_asset_base_url,
            cdn_settings_provider AS cdn_provider,
            cdn_settings_cloudflare_api_token AS cf_token,
            cdn_settings_cloudflare_zone_id AS cf_zone,
            cdn_settings_cloudfront_distribution_id AS cf_dist,
            cdn_settings_cloudfront_region AS cf_region,
            cdn_settings_cloudfront_access_key_id AS cf_access_key,
            cdn_settings_cloudfront_secret_access_key AS cf_secret
          FROM site_settings LIMIT 1
        \`);
        if (r.rowCount === 0) { console.log('null'); return; }
        const row = r.rows[0];
        console.log(JSON.stringify({
          s3: {
            enabled: !!row.s3_enabled,
            bucket: row.s3_bucket || '',
            region: row.s3_region || '',
            accessKeyId: row.s3_access_key_id || '',
            secretAccessKey: row.s3_secret_access_key || '',
            endpoint: row.s3_endpoint || '',
            forcePathStyle: !!row.s3_force_path_style,
            assetBaseUrl: row.s3_asset_base_url || '',
          },
          cdn: {
            provider: row.cdn_provider || 'none',
            cloudflare: { apiToken: row.cf_token || '', zoneId: row.cf_zone || '' },
            cloudfront: {
              distributionId: row.cf_dist || '',
              region: row.cf_region || '',
              accessKeyId: row.cf_access_key || '',
              secretAccessKey: row.cf_secret || '',
            },
          },
        }));
      } finally {
        await c.end();
      }
    })().catch((err) => { process.stderr.write(String(err && err.message || err)); process.exit(1); });
  `

  try {
    const stdout = execFileSync(process.execPath, ['-e', script], {
      env: process.env,
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 5000,
    }).trim()

    if (!stdout || stdout === 'null') return null

    const parsed = JSON.parse(stdout)
    return {
      ...defaults,
      ...parsed,
      s3: { ...defaults.s3, ...parsed.s3 },
      cdn: {
        ...defaults.cdn,
        ...parsed.cdn,
        cloudflare: { ...defaults.cdn.cloudflare, ...parsed.cdn?.cloudflare },
        cloudfront: { ...defaults.cdn.cloudfront, ...parsed.cdn?.cloudfront },
      },
    }
  } catch (err) {
    console.warn('[StorageConfig] DB read failed, falling back to file:', (err as Error).message)
    return null
  }
}

function readStorageConfigFromFile(): StorageConfig | null {
  try {
    if (!fs.existsSync(CONFIG_FILE)) return null
    const saved = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf-8'))
    return {
      ...defaults,
      ...saved,
      s3: { ...defaults.s3, ...saved.s3 },
      cdn: {
        ...defaults.cdn,
        ...saved.cdn,
        cloudflare: { ...defaults.cdn.cloudflare, ...saved.cdn?.cloudflare },
        cloudfront: { ...defaults.cdn.cloudfront, ...saved.cdn?.cloudfront },
      },
    }
  } catch {
    return null
  }
}

function parseBoolEnv(val: string | undefined): boolean | undefined {
  if (val === undefined || val.trim() === '') return undefined
  const normalized = val.trim().toLowerCase()
  if (normalized === 'true' || normalized === '1' || normalized === 'yes') return true
  if (normalized === 'false' || normalized === '0' || normalized === 'no') return false
  return undefined
}

export function getEnvAssetBaseUrl(env: NodeJS.ProcessEnv = process.env): string {
  return (env.CDN_URL || env.CLOUDFRONT_URL || env.S3_ASSET_BASE_URL || '').trim()
}

/** Public origin shared by the Next build, media configuration and publisher. */
export function getStaticCdnOrigin(config: StorageConfig): string {
  if (!config.s3.enabled || config.cdn.provider !== 'cloudfront') return ''
  let url: URL
  try {
    url = new URL(config.s3.assetBaseUrl)
  } catch {
    throw new Error('CloudFront requires an Asset Base URL in Site Settings or CDN_URL in deployment configuration.')
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || url.pathname !== '/') {
    throw new Error('The CloudFront Asset Base URL must be an HTTPS origin without a path, credentials, query or fragment.')
  }
  return url.origin
}

/**
 * Overlay environment variables onto a base StorageConfig (DB / file / defaults).
 * Only explicitly provided env vars override their corresponding fields so both
 * `.env`-based configuration and CMS Admin Panel (Site Settings) work seamlessly.
 */
export function applyEnvOverrides(base: StorageConfig, env: NodeJS.ProcessEnv = process.env): StorageConfig {
  const s3EnabledEnv = parseBoolEnv(env.S3_ENABLED)
  const s3BucketEnv = env.S3_BUCKET?.trim()
  const s3RegionEnv = env.S3_REGION?.trim()
  const s3AccessKeyEnv = env.S3_ACCESS_KEY_ID?.trim()
  const s3SecretKeyEnv = env.S3_SECRET_ACCESS_KEY?.trim()
  const s3EndpointEnv = env.S3_ENDPOINT !== undefined ? env.S3_ENDPOINT.trim() : undefined
  const s3ForcePathStyleEnv = parseBoolEnv(env.S3_FORCE_PATH_STYLE)
  const assetBaseUrlEnv = getEnvAssetBaseUrl(env)

  const hasFullS3Env = Boolean(s3BucketEnv && s3AccessKeyEnv && s3SecretKeyEnv)
  const s3Enabled = s3EnabledEnv !== undefined ? s3EnabledEnv : (hasFullS3Env ? true : base.s3.enabled)
  const s3Endpoint = s3EndpointEnv !== undefined ? s3EndpointEnv : base.s3.endpoint
  const s3ForcePathStyle =
    s3ForcePathStyleEnv !== undefined
      ? s3ForcePathStyleEnv
      : (hasFullS3Env && !s3Endpoint ? false : base.s3.forcePathStyle)

  const cfDistEnv = (env.CLOUDFRONT_DISTRIBUTION_ID || env.AWS_CLOUDFRONT_DISTRIBUTION_ID || '').trim()
  const cfRegionEnv = (env.CLOUDFRONT_REGION || env.AWS_CLOUDFRONT_REGION || '').trim()
  const cfAccessKeyEnv = (env.CLOUDFRONT_ACCESS_KEY_ID || env.AWS_CLOUDFRONT_ACCESS_KEY_ID || '').trim()
  const cfSecretKeyEnv = (env.CLOUDFRONT_SECRET_ACCESS_KEY || env.AWS_CLOUDFRONT_SECRET_ACCESS_KEY || '').trim()
  const cfOriginPathEnv = env.CLOUDFRONT_ORIGIN_PATH !== undefined ? env.CLOUDFRONT_ORIGIN_PATH.trim() : undefined

  const cloudflareTokenEnv = env.CLOUDFLARE_API_TOKEN?.trim()
  const cloudflareZoneEnv = env.CLOUDFLARE_ZONE_ID?.trim()

  const rawProvider = env.CDN_PROVIDER?.trim().toLowerCase()
  const cdnProviderEnv: StorageConfig['cdn']['provider'] | undefined =
    rawProvider === 'none' || rawProvider === 'cloudflare' || rawProvider === 'cloudfront'
      ? rawProvider
      : undefined
  const cdnProvider: StorageConfig['cdn']['provider'] =
    cdnProviderEnv ?? (cfDistEnv ? 'cloudfront' : base.cdn.provider)

  return {
    s3: {
      enabled: s3Enabled,
      bucket: s3BucketEnv || base.s3.bucket,
      region: s3RegionEnv || base.s3.region,
      accessKeyId: s3AccessKeyEnv || base.s3.accessKeyId,
      secretAccessKey: s3SecretKeyEnv || base.s3.secretAccessKey,
      endpoint: s3Endpoint,
      forcePathStyle: s3ForcePathStyle,
      assetBaseUrl: assetBaseUrlEnv || base.s3.assetBaseUrl,
    },
    cdn: {
      provider: cdnProvider,
      cloudflare: {
        apiToken: cloudflareTokenEnv || base.cdn.cloudflare.apiToken,
        zoneId: cloudflareZoneEnv || base.cdn.cloudflare.zoneId,
      },
      cloudfront: {
        distributionId: cfDistEnv || base.cdn.cloudfront.distributionId,
        region: cfRegionEnv || base.cdn.cloudfront.region,
        accessKeyId: cfAccessKeyEnv || base.cdn.cloudfront.accessKeyId,
        secretAccessKey: cfSecretKeyEnv || base.cdn.cloudfront.secretAccessKey,
        originPath: cfOriginPathEnv !== undefined ? cfOriginPathEnv : base.cdn.cloudfront.originPath,
      },
    },
  }
}

/**
 * Resolve storage configuration.
 *
 * Resolution order:
 *   1. Base config from Database (`site_settings` row) → File (`storage-config.json`) → Defaults.
 *   2. Environment variable overrides (`S3_*`, `CDN_*`, `CLOUDFRONT_*`) applied per field when set.
 */
export function readStorageConfig(): StorageConfig {
  const base = readStorageConfigFromDb() ?? readStorageConfigFromFile() ?? defaults
  return applyEnvOverrides(base)
}

export function writeStorageConfig(config: StorageConfig): void {
  try {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), { encoding: 'utf-8', mode: 0o600 })
    fs.chmodSync(CONFIG_FILE, 0o600)
  } catch (err) {
    console.warn('[StorageConfig] Could not write config file:', (err as Error).message)
  }
}
