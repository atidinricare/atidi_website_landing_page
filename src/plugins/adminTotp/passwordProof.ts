import type { PayloadRequest } from 'payload'
import { randomBytes } from 'node:crypto'

// A server-only capability. HTTP body/header/context values cannot manufacture it.
const proofs = new Map<string, { userId?: number }>()
export class PasswordChecked extends Error {}
export function capturePasswordProof(req: PayloadRequest, userId: number): boolean {
  const capability = req.context.__atidiPasswordProof
  const proof = typeof capability === 'string' ? proofs.get(capability) : undefined
  if (!proof) return false
  proof.userId = userId
  return true
}
export async function checkPassword(req: PayloadRequest, email: string, password: string) {
  const capability = randomBytes(32).toString('hex')
  const context = { __atidiPasswordProof: capability }
  const proof: { userId?: number } = {}
  proofs.set(capability, proof)
  try {
    await req.payload.login({
      collection: 'users',
      data: { email, password },
      context,
      req: { headers: req.headers },
    })
    throw new Error('Password proof unexpectedly issued a session')
  } catch (error) {
    if (error instanceof PasswordChecked && proof.userId) return proof.userId
    throw error
  } finally {
    proofs.delete(capability)
  }
}
