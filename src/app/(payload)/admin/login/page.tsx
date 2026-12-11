import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { AdminLogin } from '../../../../components/admin/AdminLogin'
import { database } from '../../../../plugins/adminTotp/store'
export const metadata = {
  title: 'Sign in | ATIDI CMS',
  robots: { index: false, follow: false },
}
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string | string[] }>
}) {
  const requested = (await searchParams).redirect
  // Payload validates the registered client and callback at the authorization endpoint.
  const continueTo =
    typeof requested === 'string' && /^\/api\/mcp\/oauth\/authorize\/?\?/.test(requested)
      ? requested
      : undefined
  const disableTotp = process.env.DISABLE_ADMIN_TOTP === 'true'
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (user) {
    if (disableTotp) redirect(continueTo ?? '/admin')
    const pending = (
      await database(payload).query(
        'SELECT recovery_delivery IS NOT NULL AS pending FROM admin_totp.factors WHERE user_id=$1',
        [user.id],
      )
    ).rows[0]?.pending
    redirect(pending ? '/secure-admin-setup' : (continueTo ?? '/admin'))
  }
  if (!disableTotp && !(await database(payload).query('SELECT 1 FROM users LIMIT 1')).rowCount)
    redirect('/secure-admin-setup')
  return <AdminLogin continueTo={continueTo} disableTotp={disableTotp} />
}
