const ABSOLUTE_URL = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
const INTERNAL_ROUTE = /^\/(?:api|admin|_next|media|secure-admin-setup)(?:\/|$)/
const STATIC_FILE = /\.(?:avif|bmp|css|csv|eot|gif|html?|ico|jpe?g|js|json|map|mjs|mp3|mp4|mov|ogg|otf|pdf|png|svg|ttf|txt|wasm|wav|webm|webmanifest|webp|woff2?|xml|zip)$/i

/** The public origin captured by next.config using the shared storage resolver. */
export function getStaticAssetBaseUrl(): string {
  return process.env.NEXT_PUBLIC_STATIC_CDN_URL || ''
}

/** Resolve a public file; never redirect page, API, upload or external URLs. */
export function getStaticAssetUrl(localPath: string): string {
  if (!localPath) return localPath
  const value = localPath.trim()
  if (!value || value.startsWith('#') || ABSOLUTE_URL.test(value)) return localPath
  const pathname = value.split(/[?#]/, 1)[0]
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`
  if (INTERNAL_ROUTE.test(normalized) || !STATIC_FILE.test(pathname)) return localPath

  const base = getStaticAssetBaseUrl()
  if (!base) return localPath // CDN intentionally disabled in this build.
  const suffix = value.slice(pathname.length)
  const publicPath = normalized.startsWith('/assets/') ? normalized : `/assets${normalized}`
  return `${base}${publicPath}${suffix}`
}
