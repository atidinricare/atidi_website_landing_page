import ConsultationFormClient from '@/components/ConsultationFormClient'
import { getPageBySlug } from '@/lib/data'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Book Free Consultation & Estimate | Atidi NRI Care',
  description:
    'Request a free dental teleconsultation or written treatment cost estimate with Atidi NRI Care.',
}

export default async function ConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>
}) {
  const [params, page] = await Promise.all([
    searchParams,
    getPageBySlug('consultation').catch(() => null),
  ])

  const initialType = params?.type === 'estimate' ? 'estimate' : 'consultation'
  const consultationBlock: any = (page?.layout || []).find(
    (b: any) => b.blockType === 'consultationFormBlock',
  )

  return <ConsultationFormClient initialType={initialType} data={consultationBlock} />
}
