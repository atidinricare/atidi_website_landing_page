import type { PayloadRequest } from 'payload'
export function noStoreJson(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      Pragma: 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
export function sameOrigin(req: Pick<PayloadRequest, 'headers'>): boolean {
  const configured = process.env.PAYLOAD_TOTP_ORIGIN || process.env.SITE_URL,
    origin = req.headers.get('origin')
  try {
    return !!configured && !!origin && new URL(origin).origin === new URL(configured).origin
  } catch {
    return false
  }
}
export function attemptSource(req: Pick<PayloadRequest, 'headers'>): string {
  // Enable only behind a proxy that strips and replaces inbound X-Real-IP.
  if (process.env.PAYLOAD_TOTP_TRUST_PROXY !== 'true') return 'untrusted-edge'
  const ip = req.headers.get('x-real-ip')
  return ip && /^[a-fA-F0-9:.]{3,64}$/.test(ip) ? ip : 'untrusted-edge'
}
