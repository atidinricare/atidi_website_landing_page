import type { CollectionConfig } from 'payload'
import { sql } from '@payloadcms/db-postgres'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    useSessions: true,
    useAPIKey: false,
    maxLoginAttempts: 5,
    lockTime: 900000,
    tokenExpiration: 28800,
    cookies: {
      sameSite: 'Strict',
      secure: (process.env.PAYLOAD_TOTP_ORIGIN || process.env.SITE_URL)?.startsWith('https://') === true,
    },
  },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: ({ req }) => req.user?.role === 'admin',
    update: ({ req }) => req.user?.role === 'admin' ? true : req.user ? { id: { equals: req.user.id } } : false,
    delete: ({ req }) => req.user?.role === 'admin',
    unlock: ({ req }) => req.user?.role === 'admin',
    // Content tools must not expose user records through populated author relationships.
    read: ({ req }) => Boolean(req.user) && req.payloadAPI !== 'MCP',
  },
  hooks: {
    afterChange: [async ({ operation, req, doc }) => {
      if (operation === 'create' && process.env.DISABLE_ADMIN_TOTP !== 'true') {
        const id = await req.transactionID
        const tx = id != null ? req.payload.db.sessions[String(id)]?.db : undefined
        if (!tx || !('execute' in tx)) throw new Error('User creation requires a native transaction.')
        await tx.execute(sql`UPDATE admin_totp.policy SET bootstrapped=true WHERE id=1 AND bootstrapped=false`)
      }
      return doc
    }],
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'viewer',
      access: {
        create: ({ req }) => req.user?.role === 'admin',
        update: ({ req }) => req.user?.role === 'admin',
      },
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Viewer', value: 'viewer' },
      ],
    },
    {
      name: 'firstName',
      type: 'text',
    },
    {
      name: 'lastName',
      type: 'text',
    },
  ],
  versions: false,
  authorship: false,
}
