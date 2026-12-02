import { createHash, createHmac } from 'node:crypto'
import type { BasePayload } from 'payload'
import type { Pool, PoolClient } from 'pg'

export const database = (payload: BasePayload): Pool =>
  (payload.db as unknown as { pool: Pool }).pool

export async function transaction<T>(
  payload: BasePayload,
  run: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await database(payload).connect()
  try {
    await client.query('BEGIN')
    await client.query("SET LOCAL lock_timeout = '5s'")
    const result = await run(client)
    await client.query('COMMIT')
    return result
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

export type Factor = {
  user_id: number
  enabled: boolean
  secret: string | null
  pending: string | null
  pending_expires_at: Date | null
  last_counter: string
  recovery_hashes: string[]
  version: number
  recovery_delivery: string | null
}
export async function lockFactor(client: PoolClient, userId: number): Promise<Factor> {
  await client.query('SELECT pg_advisory_xact_lock(72631042, $1::integer)', [userId])
  await client.query(
    'INSERT INTO admin_totp.factors (user_id) VALUES ($1) ON CONFLICT DO NOTHING',
    [userId],
  )
  return (
    await client.query<Factor>('SELECT * FROM admin_totp.factors WHERE user_id=$1 FOR UPDATE', [
      userId,
    ])
  ).rows[0]
}
export async function policy(payload: BasePayload) {
  const row = (
    await database(payload).query<{ enforced: boolean; epoch: number }>(
      'SELECT enforced,epoch FROM admin_totp.policy WHERE id=1',
    )
  ).rows[0]
  if (!row) throw new Error('2FA policy unavailable')
  return row
}
export async function audit(
  client: PoolClient,
  event: string,
  userId: number | null,
  outcome: string,
): Promise<void> {
  const key = Buffer.from(process.env.PAYLOAD_TOTP_KEY || '', 'base64')
  if (key.length !== 32) throw new Error('2FA audit key unavailable')
  await client.query('SELECT pg_advisory_xact_lock(72631043)')
  const prev =
    (
      await client.query<{ event_hash: string }>(
        'SELECT event_hash FROM admin_totp.audit ORDER BY id DESC LIMIT 1',
      )
    ).rows[0]?.event_hash || 'genesis'
  const at = new Date().toISOString()
  const hash = createHmac('sha256', key)
    .update('atidi-audit-v1\n' + JSON.stringify([at, event, userId, outcome, prev]))
    .digest('hex')
  await client.query(
    'INSERT INTO admin_totp.audit (occurred_at,event,user_id,outcome,previous_hash,event_hash) VALUES ($1,$2,$3,$4,$5,$6)',
    [at, event, userId, outcome, prev, hash],
  )
}
export async function limit(
  payload: BasePayload,
  kind: string,
  identity: string,
  max: number,
  seconds: number,
): Promise<boolean> {
  const key = createHash('sha256').update(`${kind}:${identity}`).digest('hex')
  const result = await database(payload).query<{ count: number }>(
    `
    INSERT INTO admin_totp.attempts (key,count,expires_at) VALUES ($1,1,clock_timestamp()+$2*interval '1 second')
    ON CONFLICT (key) DO UPDATE SET
      count=CASE WHEN admin_totp.attempts.expires_at<=clock_timestamp() THEN 1 ELSE admin_totp.attempts.count+1 END,
      expires_at=CASE WHEN admin_totp.attempts.expires_at<=clock_timestamp() THEN clock_timestamp()+$2*interval '1 second' ELSE admin_totp.attempts.expires_at END
    RETURNING count`,
    [key, seconds],
  )
  return result.rows[0].count <= max
}
export async function failureLocked(payload: BasePayload, id: number): Promise<boolean> {
  const key = createHash('sha256').update(`factor-failure:${id}`).digest('hex')
  return (
    (
      await database(payload).query(
        'SELECT 1 FROM admin_totp.attempts WHERE key=$1 AND count>=5 AND expires_at>clock_timestamp()',
        [key],
      )
    ).rowCount !== 0
  )
}
export async function recordFailure(payload: BasePayload, id: number) {
  await limit(payload, 'factor-failure', String(id), 5, 900)
}
export async function isVerified(payload: BasePayload, id: number, sid: string): Promise<boolean> {
  return (
    (
      await database(payload).query(
        `SELECT 1 FROM admin_totp.verified_sessions v
    JOIN admin_totp.factors f ON f.user_id=v.user_id AND f.version=v.factor_version AND f.enabled
    JOIN admin_totp.policy p ON p.id=1 AND p.epoch=v.policy_epoch WHERE v.session_id=$1 AND v.user_id=$2`,
        [sid, id],
      )
    ).rowCount === 1
  )
}
