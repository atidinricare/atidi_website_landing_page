import { sql } from '@payloadcms/db-postgres'
import {
  APIError,
  JWTAuthentication,
  type CollectionConfig,
  type PayloadRequest,
  type Plugin,
} from 'payload'
import {
  decryptSecret,
  encryptSecret,
  findRecoveryCodeIndex,
  generateRecoveryCodes,
  hashRecoveryCode,
} from './crypto'
import { verifyTotp } from './totp'
import { capturePasswordProof, PasswordChecked } from './passwordProof'
import { attemptSource, sameOrigin } from './security'
import {
  audit,
  failureLocked,
  isVerified,
  limit,
  lockFactor,
  policy,
  recordFailure,
  transaction,
} from './store'
import { enrollmentEndpoints, canAccessAdmin } from './enrollment'

function deny(): never {
  throw new APIError(
    'Authentication failed. Check your credentials and second factor.',
    401,
    undefined,
    true,
  )
}
const internalAccess = { read: () => false, create: () => false, update: () => false }
async function record(req: PayloadRequest, event: string, outcome: string) {
  await transaction(req.payload, (c) =>
    audit(c, event, req.user ? Number(req.user.id) : null, outcome),
  )
}

export const adminTotpPlugin = (): Plugin => (config) => {
  const users = config.collections?.find((c) => c.slug === 'users')
  if (
    !users?.auth ||
    (typeof users.auth === 'object' &&
      (users.auth.disableLocalStrategy || users.auth.useAPIKey || users.auth.strategies?.length))
  )
    throw new Error(
      '2FA requires native users authentication without alternative strategies or API keys.',
    )
  if (config.collections?.some((c) => c.slug !== 'users' && c.auth))
    throw new Error(
      'Review additional authentication collections before enabling this users-only 2FA plugin.',
    )
  if (config.admin?.autoLogin) throw new Error('Auto-login is incompatible with mandatory 2FA.')
  const fields: CollectionConfig['fields'] = [
    {
      name: 'twoFactorEnabled',
      type: 'checkbox',
      defaultValue: false,
      admin: { hidden: true },
      access: internalAccess,
    },
    ...['twoFactorSecret', 'twoFactorPendingSecret'].map((name) => ({
      name,
      type: 'text' as const,
      admin: { hidden: true },
      access: internalAccess,
    })),
    {
      name: 'twoFactorLastCounter',
      type: 'number',
      admin: { hidden: true },
      access: internalAccess,
    },
    {
      name: 'twoFactorRecoveryHashes',
      type: 'json',
      admin: { hidden: true },
      access: internalAccess,
    },
  ]
  const previousInit = config.onInit
  return {
    ...config,
    onInit: async (payload) => {
      if (previousInit) await previousInit(payload)
      if (payload.authStrategies.filter((s) => s.name === 'local-jwt').length !== 1)
        throw new Error(
          'Expected exactly one native JWT strategy; authentication review required.',
        )
      // Keep the native verifier. Gate its result so old/password-only sessions
      // cannot bypass the hook via refresh, REST, GraphQL or server functions.
      payload.authStrategies = payload.authStrategies.map((s) =>
        s.name !== 'local-jwt'
          ? s
          : {
              ...s,
              authenticate: async (args) => {
                const headers = new Headers(args.headers)
                headers.set('DisableAutologin', 'true')
                const result = await JWTAuthentication({ ...args, headers })
                if (!result.user || result.user.collection !== 'users') return result
                try {
                  const p = await policy(payload)
                  if (
                    !canAccessAdmin(result.user) ||
                    (p.enforced &&
                      (!result.user._sid ||
                        !(await isVerified(payload, Number(result.user.id), result.user._sid))))
                  )
                    return { user: null }
                  return result
                } catch {
                  return { user: null }
                }
              },
            },
      )
      {
        const origin = process.env.PAYLOAD_TOTP_ORIGIN || process.env.SITE_URL
        if (!origin || !/^https?:\/\//.test(origin))
          throw new Error('Set PAYLOAD_TOTP_ORIGIN to the absolute CMS origin.')
        decryptSecret(encryptSecret('startup-key-check'))
        await transaction(payload, async (c) => {
          const p = (await c.query('SELECT * FROM admin_totp.policy WHERE id=1 FOR UPDATE')).rows[0]
          if (!p.enforced) {
            await c.query('DELETE FROM users_sessions')
            await c.query('DELETE FROM admin_totp.verified_sessions')
            await c.query('UPDATE admin_totp.policy SET enforced=true,epoch=epoch+1 WHERE id=1')
            await audit(c, 'enforcement_enabled', null, 'sessions_revoked')
          }
        })
      }
    },
    collections: config.collections?.map((entry) =>
      entry.slug !== 'users'
        ? entry
        : {
            ...entry,
            fields: [
              ...entry.fields.filter(
                (f) => !('name' in f) || !fields.some((x) => 'name' in x && x.name === f.name),
              ),
              ...fields,
            ],
            endpoints: [...(entry.endpoints || []), ...enrollmentEndpoints],
            hooks: {
              ...entry.hooks,
              beforeOperation: [
                ...(entry.hooks?.beforeOperation || []),
                async ({ operation, args, req }) => {
                  if (operation === 'login' || operation === 'resetPassword') {
                    if (!sameOrigin(req)) deny()
                    const data = ('data' in args ? args.data : {}) as { email?: unknown }
                    const email = String(data?.email || 'reset')
                      .trim()
                      .toLowerCase()
                      .slice(0, 254)
                    if (
                      !(await limit(req.payload, 'login-source', attemptSource(req), 200, 60)) ||
                      !(await limit(req.payload, 'login-account', email, 30, 60))
                    )
                      throw new APIError('Too many authentication attempts', 429, undefined, true)
                    await record(req, 'authentication_attempt', operation)
                  }
                  if (
                    operation === 'refresh' &&
                    (await policy(req.payload)).enforced &&
                    (!req.user?._sid ||
                      !(await isVerified(req.payload, Number(req.user.id), req.user._sid)))
                  )
                    deny()
                  return args
                },
              ],
              beforeLogin: [
                ...(entry.hooks?.beforeLogin || []),
                async ({ req, user }) => {
                  if (!canAccessAdmin(user)) deny()
                  if (capturePasswordProof(req, Number(user.id))) throw new PasswordChecked()
                  const p = await policy(req.payload)
                  if (
                    !p.enforced &&
                    !req.headers.get('x-atidi-totp') &&
                    !req.headers.get('x-atidi-recovery')
                  )
                    return user
                  if (await failureLocked(req.payload, Number(user.id))) deny()
                  const otp = req.headers.get('x-atidi-totp'),
                    recovery = req.headers.get('x-atidi-recovery')
                  const sid = (user.sessions as { id: string }[] | undefined)?.at(-1)?.id
                  if (!sid) deny()
                  // Use a separate committed transaction. Native failed-login cleanup
                  // writes a stale user object and rolls back its own transaction; it
                  // must never restore an accepted counter, code, or failure budget.
                  const accepted = await transaction(req.payload, async (c) => {
                    const enrolled = await c.query(
                      'SELECT 1 FROM admin_totp.factors WHERE user_id=$1',
                      [user.id],
                    )
                    if (!enrolled.rowCount) {
                      await audit(c, 'login_otp', Number(user.id), 'enrollment_required')
                      return null
                    }
                    const f = await lockFactor(c, Number(user.id))
                    let ok = false,
                      event = 'login_otp'
                    if (
                      !f.enabled &&
                      f.version === 0 &&
                      f.pending &&
                      f.pending_expires_at &&
                      new Date(f.pending_expires_at) > new Date() &&
                      otp &&
                      !recovery
                    ) {
                      const counter = verifyTotp(decryptSecret(f.pending), otp)
                      if (counter !== null) {
                        const codes = generateRecoveryCodes()
                        await c.query(
                          'UPDATE admin_totp.factors SET enabled=true,secret=pending,pending=NULL,pending_expires_at=NULL,last_counter=$1,recovery_hashes=$2::jsonb,recovery_delivery=$3,version=version+1 WHERE user_id=$4',
                          [
                            counter,
                            JSON.stringify(codes.map(hashRecoveryCode)),
                            encryptSecret(JSON.stringify(codes)),
                            user.id,
                          ],
                        )
                        f.version++
                        ok = true
                        event = 'enrollment_confirmed'
                      }
                    } else if (f.enabled && f.secret && otp && !recovery) {
                      const counter = verifyTotp(decryptSecret(f.secret), otp)
                      if (counter !== null && counter > Number(f.last_counter)) {
                        await c.query(
                          'UPDATE admin_totp.factors SET last_counter=$1 WHERE user_id=$2',
                          [counter, user.id],
                        )
                        ok = true
                      }
                    } else if (f.enabled && recovery && !otp) {
                      const index = findRecoveryCodeIndex(f.recovery_hashes, recovery)
                      if (index >= 0) {
                        await c.query(
                          'UPDATE admin_totp.factors SET recovery_hashes=$1::jsonb WHERE user_id=$2',
                          [
                            JSON.stringify(f.recovery_hashes.filter((_, i) => i !== index)),
                            user.id,
                          ],
                        )
                        ok = true
                        event = 'login_recovery'
                      }
                    }
                    await audit(c, event, Number(user.id), ok ? 'success' : 'rejected')
                    return ok
                      ? { version: f.version, enrolled: event === 'enrollment_confirmed' }
                      : null
                  })
                  if (!accepted) {
                    await recordFailure(req.payload, Number(user.id))
                    deny()
                  }
                  const transactionId = await req.transactionID
                  const nativeTx =
                    transactionId != null
                      ? req.payload.db.sessions[String(transactionId)]?.db
                      : undefined
                  if (!nativeTx || !('execute' in nativeTx) || !accepted) deny()
                  if (accepted.enrolled) {
                    await nativeTx.execute(
                      sql`UPDATE users SET two_factor_enabled=true WHERE id=${user.id}`,
                    )
                    user.twoFactorEnabled = true
                  }
                  // Session assurance belongs to the native login transaction; using a
                  // separate connection here would deadlock on the user foreign key.
                  await nativeTx.execute(sql`INSERT INTO admin_totp.verified_sessions
              (session_id,user_id,policy_epoch,factor_version)
              VALUES (${sid},${user.id},${p.epoch},${accepted.version})`)
                  return user
                },
              ],
              afterError: [
                ...(entry.hooks?.afterError || []),
                async ({ req }) => {
                  await record(req, 'user_operation_error', 'rejected')
                },
              ],
            },
          },
    ),
  }
}
