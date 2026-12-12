import { getStaticAssetUrl } from './static-asset-url'

/** Resolve public image paths; Proxy selects the configured CDN at runtime. */
export function getImageUrl(localPath: string): string {
  return getStaticAssetUrl(localPath)
}
