import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
  createHash,
  timingSafeEqual,
} from 'node:crypto'

function key(): Buffer {
  const encoded = process.env.PAYLOAD_TOTP_KEY ?? ''
  if (!/^[A-Za-z0-9+/]{43}=$/.test(encoded))
    throw new Error('PAYLOAD_TOTP_KEY must be base64-encoded 32 random bytes')
  const bytes = Buffer.from(encoded, 'base64')
  if (bytes.length !== 32) throw new Error('Invalid PAYLOAD_TOTP_KEY length')
  return bytes
}

export function encryptSecret(secret: string): string {
  const nonce = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key(), nonce)
  const ciphertext = Buffer.concat([cipher.update(secret, 'utf8'), cipher.final()])
  return [
    'v1',
    nonce.toString('base64url'),
    cipher.getAuthTag().toString('base64url'),
    ciphertext.toString('base64url'),
  ].join('.')
}

export function decryptSecret(stored: string): string {
  const [version, n, t, c, extra] = stored.split('.')
  if (version !== 'v1' || !n || !t || !c || extra) throw new Error('Unrecognized encrypted secret')
  const nonce = Buffer.from(n, 'base64url')
  const tag = Buffer.from(t, 'base64url')
  if (nonce.length !== 12 || tag.length !== 16) throw new Error('Invalid encrypted secret')
  const decipher = createDecipheriv('aes-256-gcm', key(), nonce)
  decipher.setAuthTag(tag)
  return Buffer.concat([decipher.update(Buffer.from(c, 'base64url')), decipher.final()]).toString(
    'utf8',
  )
}

export function generateRecoveryCodes(): string[] {
  return Array.from({ length: 10 }, () => randomBytes(16).toString('hex'))
}

export function hashRecoveryCode(code: string): string {
  return createHash('sha256').update(code.toLowerCase(), 'utf8').digest('hex')
}

export function findRecoveryCodeIndex(hashes: string[], supplied: unknown): number {
  if (typeof supplied !== 'string' || !/^[0-9a-f]{32}$/i.test(supplied)) return -1
  const target = Buffer.from(hashRecoveryCode(supplied), 'hex')
  let match = -1
  hashes.forEach((hash, index) => {
    if (!/^[0-9a-f]{64}$/.test(hash)) return
    if (timingSafeEqual(target, Buffer.from(hash, 'hex'))) match = index
  })
  return match
}
