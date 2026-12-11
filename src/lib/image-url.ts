import { getStaticAssetUrl } from './static-asset-url'

/** Resolve public images using the same build-time CDN origin as JS and CSS. */
export function getImageUrl(localPath: string): string {
  return getStaticAssetUrl(localPath)
}
