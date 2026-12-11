import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'

export function newTotpSecret(): string {
  const bytes = randomBytes(20)
  let bits = 0
  let value = 0
  let output = ''
  for (const byte of bytes) {
    value = (value << 8) | byte
    bits += 8
    while (bits >= 5) {
      output += ALPHABET[(value >>> (bits - 5)) & 31]
      bits -= 5
    }
  }
  if (bits) output += ALPHABET[(value << (5 - bits)) & 31]
  return output
}

function decodeBase32(input: string): Buffer {
  const text = input.toUpperCase().replace(/\s|=/g, '')
  if (!text || /[^A-Z2-7]/.test(text)) throw new Error('Invalid TOTP secret')
  let bits = 0
  let value = 0
  const result: number[] = []
  for (const char of text) {
    value = (value << 5) | ALPHABET.indexOf(char)
    bits += 5
    if (bits >= 8) {
      result.push((value >>> (bits - 8)) & 255)
      bits -= 8
    }
  }
  return Buffer.from(result)
}

export function totpAtCounter(secret: string, counter: number): string {
  if (!Number.isSafeInteger(counter) || counter < 0) throw new Error('Invalid counter')
  const message = Buffer.alloc(8)
  message.writeBigUInt64BE(BigInt(counter))
  const digest = createHmac('sha1', decodeBase32(secret)).update(message).digest()
  const offset = digest[digest.length - 1] & 15
  const binary =
    (((digest[offset] & 127) << 24) |
      (digest[offset + 1] << 16) |
      (digest[offset + 2] << 8) |
      digest[offset + 3]) >>>
    0
  return String(binary % 1_000_000).padStart(6, '0')
}

export function verifyTotp(secret: string, submitted: unknown, now = Date.now()): number | null {
  if (typeof submitted !== 'string' || !/^\d{6}$/.test(submitted)) return null
  const currentCounter = Math.floor(now / 30_000)
  const provided = Buffer.from(submitted, 'ascii')
  for (const offset of [-1, 0, 1]) {
    const candidate = currentCounter + offset
    if (candidate < 0) continue
    const expected = Buffer.from(totpAtCounter(secret, candidate), 'ascii')
    if (timingSafeEqual(provided, expected)) return candidate
  }
  return null
}

export function otpauthURI(email: string, secret: string, issuer = 'ATIDI CMS'): string {
  const label = `${encodeURIComponent(issuer)}:${encodeURIComponent(email)}`
  return `otpauth://totp/${label}?secret=${secret}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=30`
}
