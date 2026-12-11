/** Use deployment configuration, never an untrusted request Host header. */
export function resolvePublicOrigin(): string {
  const value = process.env.SITE_URL?.trim()
  if (value) {
    try {
      const url = new URL(value)
      if (['http:', 'https:'].includes(url.protocol)
        && !url.username && !url.password && !url.search && !url.hash
        && url.pathname === '/') return url.origin
    } catch { /* Report the configuration error below. */ }
  }
  throw new Error('Set SITE_URL to an absolute http(s) origin without credentials, path, query or fragment.')
}
