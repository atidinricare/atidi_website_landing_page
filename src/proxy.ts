import fs from 'node:fs'
import path from 'node:path'
import { NextResponse, type NextRequest } from 'next/server'
import { readStorageConfig, getStaticCdnOrigin } from './lib/storage-config'

function listPublicFiles(directory: string, prefix = ''): string[] {
  if (!fs.existsSync(directory)) return []
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const name = `${prefix}/${entry.name}`
    return entry.isDirectory()
      ? listPublicFiles(path.join(directory, entry.name), name)
      : entry.isFile() ? [name] : []
  })
}

const publicFiles = new Set(listPublicFiles(path.join(process.cwd(), 'public')))
let cdnOrigin: string | undefined

/** Redirect only static files. CDN configuration is read when the server runs. */
export function proxy(request: NextRequest) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return NextResponse.next()

  const pathname = request.nextUrl.pathname
  let publicPath: string
  try {
    publicPath = decodeURIComponent(pathname)
  } catch {
    return NextResponse.next()
  }

  let assetPath: string
  if (pathname.startsWith('/_next/static/')) {
    // next dev rewrites these files on every edit, so they must stay local.
    if (process.env.NODE_ENV === 'development') return NextResponse.next()
    assetPath = pathname
  } else if (publicFiles.has(publicPath)) {
    assetPath = `/assets${pathname}`
  } else if (pathname.startsWith('/assets/') && publicFiles.has(publicPath.slice('/assets'.length))) {
    assetPath = pathname
  } else {
    return NextResponse.next()
  }

  cdnOrigin ??= getStaticCdnOrigin(readStorageConfig())
  if (!cdnOrigin || cdnOrigin === request.nextUrl.origin) return NextResponse.next()

  const target = new URL(assetPath, cdnOrigin)
  target.search = request.nextUrl.search
  const response = NextResponse.redirect(target, 307)
  // A changed CDN_URL must take effect after restart, including in browsers.
  response.headers.set('Cache-Control', 'no-store')
  return response
}

export const config = {
  matcher: [
    '/_next/static/:path*',
    '/((?!api(?:/|$)|admin(?:/|$)|secure-admin-setup(?:/|$)|_next/(?:image|webpack-hmr)).*)',
  ],
}
