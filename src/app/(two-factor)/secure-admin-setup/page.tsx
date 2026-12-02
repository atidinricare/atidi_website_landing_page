import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import { AdminSetup } from '../../../components/admin/AdminSetup'
import { database } from '../../../plugins/adminTotp/store'
export const metadata = {
  title: 'Set up two-factor authentication | ATIDI CMS',
  robots: { index: false, follow: false },
}
export default async function SetupPage() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (user) {
    const row = (
      await database(payload).query(
        'SELECT enabled,recovery_delivery IS NOT NULL AS pending FROM admin_totp.factors WHERE user_id=$1',
        [user.id],
      )
    ).rows[0]
    return (
      <AdminSetup resumeRecovery={row?.pending === true} alreadyEnrolled={row?.enabled === true} />
    )
  }
  const hasUsers = !!(await database(payload).query('SELECT 1 FROM users LIMIT 1')).rowCount
  const sealed =
    (await database(payload).query('SELECT bootstrapped FROM admin_totp.policy WHERE id=1')).rows[0]
      ?.bootstrapped !== false
  if (!hasUsers && sealed)
    return (
      <main className="atidi-login">
        <div className="atidi-login__card">
          <h1>Administrator recovery required</h1>
          <p>
            Initial setup has already been completed. Contact the installation owner to restore
            administrator access.
          </p>
        </div>
      </main>
    )
  return <AdminSetup firstUser={!hasUsers && !sealed} />
}
