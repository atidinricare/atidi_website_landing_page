import type { Endpoint } from 'payload'
import { decryptSecret, encryptSecret } from './crypto'
import { newTotpSecret } from './totp'
import { attemptSource, noStoreJson, sameOrigin } from './security'
import { audit, database, failureLocked, isVerified, limit, lockFactor, transaction } from './store'
import { checkPassword } from './passwordProof'

export const canAccessAdmin = (user: { role?: string | null } | null | undefined) =>
  !!user && ['admin', 'editor', 'viewer'].includes(user.role || '')

export const enrollmentEndpoints: Endpoint[] = [
  {
    path: '/2fa/status',
    method: 'get',
    handler: async (req) => {
      if (!req.user || !canAccessAdmin(req.user))
        return noStoreJson({ error: 'Login required' }, 401)
      const row = (
        await database(req.payload).query(
          'SELECT enabled,recovery_delivery IS NOT NULL AS pending FROM admin_totp.factors WHERE user_id=$1',
          [req.user.id],
        )
      ).rows[0]
      return noStoreJson({
        enabled: row?.enabled === true,
        recoveryCodesPending: row?.pending === true,
      })
    },
  },

  {
    path: '/2fa/prepare',
    method: 'post',
    handler: async (req) => {
      if (!sameOrigin(req)) return noStoreJson({ error: 'Origin rejected' }, 403)
      if (!(await limit(req.payload, 'prepare-source', attemptSource(req), 100, 60)))
        return noStoreJson({ error: 'Too many attempts. Try again later.' }, 429)
      let body: { email?: unknown; password?: unknown }
      try {
        body = req.data ?? (await req.json!())
      } catch {
        return noStoreJson({ error: 'Invalid request' }, 400)
      }
      if (
        typeof body.email !== 'string' ||
        typeof body.password !== 'string' ||
        body.email.length > 254 ||
        body.password.length > 1024
      )
        return noStoreJson({ error: 'Enter your email and password.' }, 400)
      let id: number
      try {
        id = await checkPassword(req, body.email, body.password)
      } catch {
        return noStoreJson({ error: 'Sign-in failed. Check your details or try again later.' }, 401)
      }
      if (await failureLocked(req.payload, id))
        return noStoreJson({ error: 'Too many attempts. Try again later.' }, 429)
      const existing = (
        await database(req.payload).query(
          'SELECT enabled,version,recovery_delivery FROM admin_totp.factors WHERE user_id=$1',
          [id],
        )
      ).rows[0]
      if (existing?.enabled)
        return noStoreJson({ step: 'verify', recoveryCodesPending: !!existing.recovery_delivery })
      if (existing && existing.version !== 0)
        return noStoreJson(
          { error: 'Contact your administrator to complete account recovery.' },
          403,
        )
      if (!(await limit(req.payload, 'enroll', String(id), 10, 60)))
        return noStoreJson({ error: 'Too many setup attempts. Try again later.' }, 429)
      const secret = await transaction(req.payload, async (c) => {
        const f = await lockFactor(c, id)
        if (f.enabled || f.version !== 0) return null
        // Resume an unexpired setup so another tab cannot replace the displayed secret.
        if (f.pending && f.pending_expires_at && new Date(f.pending_expires_at) > new Date())
          return decryptSecret(f.pending)
        const secret = newTotpSecret()
        await c.query(
          "UPDATE admin_totp.factors SET pending=$1,pending_expires_at=clock_timestamp()+interval '10 minutes' WHERE user_id=$2",
          [encryptSecret(secret), id],
        )
        await audit(c, 'enrollment_started', id, 'password_verified_no_session')
        return secret
      })
      return secret
        ? noStoreJson({ step: 'enroll', secret })
        : noStoreJson({ error: 'Account state changed. Start sign-in again.' }, 409)
    },
  },
  {
    path: '/2fa/recovery-codes',
    method: 'post',
    handler: async (req) => {
      if (!sameOrigin(req)) return noStoreJson({ error: 'Origin rejected' }, 403)
      if (
        !req.user ||
        !canAccessAdmin(req.user) ||
        !req.user._sid ||
        !(await isVerified(req.payload, Number(req.user.id), req.user._sid))
      )
        return noStoreJson({ error: 'Verified login required' }, 401)
      const codes = await transaction(req.payload, async (c) => {
        const f = await lockFactor(c, Number(req.user!.id))
        if (!f.enabled || !f.recovery_delivery) return null
        const codes = JSON.parse(decryptSecret(f.recovery_delivery)) as string[]
        await c.query('UPDATE admin_totp.factors SET recovery_delivery=NULL WHERE user_id=$1', [
          req.user!.id,
        ])
        await audit(c, 'recovery_codes_delivered', Number(req.user!.id), 'once')
        return codes
      })
      return codes
        ? noStoreJson({ recoveryCodes: codes })
        : noStoreJson({ error: 'Recovery codes have already been shown.' }, 410)
    },
  },
  {
    path: '/2fa/bootstrap',
    method: 'post',
    handler: async (req) => {
      if (!sameOrigin(req)) return noStoreJson({ error: 'Origin rejected' }, 403)
      if (!(await limit(req.payload, 'bootstrap-source', attemptSource(req), 5, 3600)))
        return noStoreJson({ error: 'Too many setup attempts. Try again later.' }, 429)
      let body: { email?: unknown; password?: unknown; name?: unknown }
      try {
        body = req.data ?? (await req.json!())
      } catch {
        return noStoreJson({ error: 'Invalid request' }, 400)
      }
      if (
        typeof body.email !== 'string' ||
        typeof body.password !== 'string' ||
        body.password.length < 12 ||
        body.password.length > 1024 ||
        body.email.length > 254
      )
        return noStoreJson(
          { error: 'Enter an email and a password of at least 12 characters.' },
          400,
        )
      const email = body.email,
        password = body.password,
        name = typeof body.name === 'string' ? body.name.slice(0, 150) : undefined
      const created = await transaction(req.payload, async (c) => {
        // All initial setup calls serialize. No session is created by account creation.
        await c.query('SELECT pg_advisory_xact_lock(72631044)')
        if (
          (await c.query('SELECT bootstrapped FROM admin_totp.policy WHERE id=1')).rows[0]
            ?.bootstrapped !== false ||
          (await c.query('SELECT 1 FROM users LIMIT 1')).rowCount
        )
          return false
        const user = await req.payload.create({
          collection: 'users',
          overrideAccess: true,
          data: { email, password, firstName: name, role: 'admin' },
          req: { headers: req.headers },
        })
        await audit(c, 'first_administrator_created', Number(user.id), 'enrollment_required')
        return true
      })
      return created
        ? noStoreJson({ created: true }, 201)
        : noStoreJson(
            { error: 'Initial setup is closed. Ask an administrator to create your account.' },
            409,
          )
    },
  },
]
