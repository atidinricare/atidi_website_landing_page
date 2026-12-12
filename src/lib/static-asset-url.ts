/** Public paths stay independent of the CDN host; Proxy redirects them at runtime. */
export function getStaticAssetUrl(localPath: string): string {
  if (!localPath) return localPath
  const value = localPath.trim()
  if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(value)) return value
  return `/${value}`
}
