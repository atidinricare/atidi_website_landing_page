import { AdminPasswordReset } from '../../../../components/admin/AdminPasswordReset'
export const metadata = {
  title: 'Reset password | ATIDI CMS',
  robots: { index: false, follow: false },
}
export default async function ResetPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>
}) {
  const { token } = await searchParams
  return <AdminPasswordReset token={typeof token === 'string' ? token : ''} />
}
