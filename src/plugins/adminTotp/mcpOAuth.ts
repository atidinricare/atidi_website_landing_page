import { sql } from '@payloadcms/db-postgres'
import type { MCPBuiltinOAuthConfig } from '@payloadcms/plugin-mcp'
import {
  APIError,
  commitTransaction,
  createAuthToken,
  executeAuthStrategies,
  initTransaction,
  killTransaction,
  redeemRefreshToken,
  type AuthenticatedUser,
  type PayloadRequest,
} from 'payload'
import { canAccessAdmin as isActive } from './enrollment'
import { policy } from './store'

type RefreshSession = { sid: string; userId: number; token: string }

function seal(req: PayloadRequest, purpose: 'access' | 'refresh', value: unknown) {
  return req.payload.encrypt(JSON.stringify({ purpose: `atidi-mcp-${purpose}`, value }))
}

function unseal<T>(req: PayloadRequest, purpose: 'access' | 'refresh', token: string): T | null {
  if (!token.startsWith('v1:')) return null
  try {
    const data = JSON.parse(req.payload.decrypt(token, { secret: req.payload.config.secret }))
    return data.purpose === `atidi-mcp-${purpose}` ? data.value : null
  } catch {
    return null
  }
}

async function withUserSession<T>(
  req: PayloadRequest,
  userId: number,
  run: (tx: {
    execute: (query: ReturnType<typeof sql>) => Promise<{ rowCount: number | null }>
  }) => Promise<T>,
) {
  const ownsTransaction = await initTransaction(req)
  try {
    const transactionId = await req.transactionID
    const tx =
      transactionId == null ? undefined : req.payload.db.sessions[String(transactionId)]?.db
    if (!tx || !('execute' in tx)) throw new Error('MCP OAuth requires a native transaction.')
    // Native token operations rewrite the user's session array. Serialize OAuth
    // issuance and rotation for this user, including concurrent code exchanges.
    await tx.execute(sql`SELECT id FROM users WHERE id=${userId} FOR UPDATE`)
    const result = await run(tx)
    if (ownsTransaction) await commitTransaction(req)
    return result
  } catch (error) {
    if (ownsTransaction) await killTransaction(req)
    throw error
  }
}

const verifiedSession = (userId: number, sid: string) => sql`
  SELECT v.user_id,v.policy_epoch,v.factor_version
  FROM admin_totp.verified_sessions v
  JOIN admin_totp.factors f ON f.user_id=v.user_id AND f.version=v.factor_version AND f.enabled
  JOIN admin_totp.policy p ON p.id=1 AND p.epoch=v.policy_epoch
  WHERE v.user_id=${userId} AND v.session_id=${sid}
`

export const mcpOAuth: MCPBuiltinOAuthConfig = {
  type: 'builtin',
  async issueToken({ req }) {
    const browserUser = req.user
    if (browserUser?.collection !== 'users' || !isActive(browserUser) || !browserUser._sid)
      throw new APIError('Sign in to authorize an MCP client.', 401)
    const userId = Number(browserUser.id)
    const browserSid = browserUser._sid
    return withUserSession(req, userId, async (tx) => {
      const { payload } = req
      const collectionConfig = payload.collections.users.config
      const user = await payload.db.findOne<AuthenticatedUser>({
        collection: 'users',
        req,
        where: { id: { equals: userId } },
      })
      if (
        !user?.email ||
        !isActive(user) ||
        !user.sessions?.some(
          (session) => session.id === browserSid && new Date(session.expiresAt) > new Date(),
        )
      )
        throw new APIError('Sign in to authorize an MCP client.', 401)

      const { sid, token, refreshToken } = await createAuthToken({
        collectionConfig,
        email: user.email,
        req,
        shouldCreateRefreshToken: true,
        user,
      })
      if (!sid || !refreshToken) throw new Error('MCP OAuth requires session refresh tokens.')
      if ((await policy(payload)).enforced) {
        const result = await tx.execute(sql`
          INSERT INTO admin_totp.verified_sessions (session_id,user_id,policy_epoch,factor_version)
          SELECT ${sid}, assurance.* FROM (${verifiedSession(userId, browserSid)}) assurance
        `)
        if (result.rowCount !== 1)
          throw new APIError('Sign in with 2FA to authorize an MCP client.', 401)
      }
      return {
        accessToken: seal(req, 'access', token),
        expiresIn: collectionConfig.auth.tokenExpiration,
        refreshToken: seal(req, 'refresh', { sid, userId, token: refreshToken }),
      }
    })
  },
  async refreshToken({ req, refreshToken, reuseInterval }) {
    const session = unseal<RefreshSession>(req, 'refresh', refreshToken)
    if (!session) return null
    return withUserSession(req, session.userId, async (tx) => {
      if (
        (await policy(req.payload)).enforced &&
        (await tx.execute(verifiedSession(session.userId, session.sid))).rowCount !== 1
      )
        return null
      const refreshed = await redeemRefreshToken({
        collection: 'users',
        refreshToken: session.token,
        req,
        reuseInterval,
      })
      if (!refreshed || !isActive(refreshed.user)) return null
      return {
        accessToken: seal(req, 'access', refreshed.token),
        expiresIn: refreshed.collectionConfig.auth.tokenExpiration,
        refreshToken: seal(req, 'refresh', { ...session, token: refreshed.refreshToken }),
      }
    })
  },
  async authenticate({ req, token }) {
    const jwt = unseal<string>(req, 'access', token)
    if (!jwt) return null
    const headers = new Headers({ Authorization: `JWT ${jwt}`, DisableAutologin: 'true' })
    return (await executeAuthStrategies({ headers, payload: req.payload, req })).user
  },
}
