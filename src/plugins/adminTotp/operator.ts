import { createHmac } from 'node:crypto'
import type { BasePayload } from 'payload'
import { decryptSecret, encryptSecret, generateRecoveryCodes, hashRecoveryCode } from './crypto'
import { newTotpSecret, verifyTotp } from './totp'
import { audit, database, lockFactor, transaction } from './store'

export async function beginRecovery(payload: BasePayload, id: number, reason: string) {
  if (!reason.trim() || reason.length > 160)
    throw new Error('A recovery ticket/reason is required.')
  return transaction(payload, async (client) => {
    const user = await client.query(
      'SELECT id FROM users WHERE id=$1',
      [id],
    )
    if (!user.rowCount) throw new Error('Administrator not found.')
    await lockFactor(client, id)
    const secret = newTotpSecret()
    await client.query(
      "UPDATE admin_totp.factors SET enabled=false,secret=NULL,recovery_delivery=NULL,pending=$1,pending_expires_at=clock_timestamp()+interval '15 minutes',last_counter=-1,recovery_hashes='[]',version=version+1 WHERE user_id=$2",
      [encryptSecret(secret), id],
    )
    await client.query('DELETE FROM users_sessions WHERE _parent_id=$1', [id])
    await client.query('DELETE FROM admin_totp.verified_sessions WHERE user_id=$1', [id])
    await client.query('UPDATE users SET two_factor_enabled=false WHERE id=$1', [id])
    await audit(client, 'operator_recovery_started', id, reason)
    return secret
  })
}

export async function completeRecovery(payload: BasePayload, id: number, code: string) {
  return transaction(payload, async (client) => {
    const factor = await lockFactor(client, id)
    if (
      factor.enabled ||
      !factor.pending ||
      !factor.pending_expires_at ||
      new Date(factor.pending_expires_at) <= new Date()
    )
      throw new Error('Recovery is unavailable or expired.')
    const counter = verifyTotp(decryptSecret(factor.pending), code)
    if (counter === null) {
      await audit(client, 'operator_recovery_failed', id, 'invalid_code')
      return null
    }
    const codes = generateRecoveryCodes()
    await client.query(
      'UPDATE admin_totp.factors SET secret=pending,pending=NULL,pending_expires_at=NULL,enabled=true,last_counter=$1,recovery_hashes=$2::jsonb,version=version+1 WHERE user_id=$3',
      [counter, JSON.stringify(codes.map(hashRecoveryCode)), id],
    )
    await client.query('UPDATE users SET two_factor_enabled=true WHERE id=$1', [id])
    await audit(client, 'operator_recovery_completed', id, 'verified')
    return codes
  })
}

export async function verifyAudit(payload: BasePayload) {
  const rows = (await database(payload).query('SELECT * FROM admin_totp.audit ORDER BY id')).rows
  const key = Buffer.from(process.env.PAYLOAD_TOTP_KEY || '', 'base64')
  let previous = 'genesis'
  for (const row of rows) {
    const value = JSON.stringify([
      new Date(row.occurred_at).toISOString(),
      row.event,
      row.user_id,
      row.outcome,
      previous,
    ])
    const expected = createHmac('sha256', key)
      .update('atidi-audit-v1\n' + value)
      .digest('hex')
    if (row.previous_hash !== previous || row.event_hash !== expected)
      throw new Error(`Audit integrity failure at event ${row.id}`)
    previous = row.event_hash
  }
  return { events: rows.length, lastHash: previous }
}
