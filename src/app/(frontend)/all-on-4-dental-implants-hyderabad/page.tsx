import { getTreatmentBySlug } from '@/lib/data'
import {
  TREATMENT_LANDINGS,
  buildTreatmentFaqSchema,
  buildTreatmentLandingMetadata,
  mergeTreatmentWithLanding,
} from '@/lib/treatment-landings'
import JsonLd from '@/components/JsonLd'
import ServiceLandingClient from '@/components/ServiceLandingClient'

export const dynamic = 'force-dynamic'

const LANDING = TREATMENT_LANDINGS['all-on-4-dental-implants-hyderabad']

async function loadTreatment() {
  for (const s of LANDING.aliases) {
    const doc = await getTreatmentBySlug(s)
    if (doc) return doc
  }
  return null
}

export async function generateMetadata() {
  const treatment = await loadTreatment()
  return buildTreatmentLandingMetadata(treatment, LANDING)
}

export default async function AllOn4DentalImplantsHyderabadPage() {
  const treatment = await loadTreatment()
  const data = mergeTreatmentWithLanding(treatment, LANDING)
  const schema = treatment?.meta?.schema || buildTreatmentFaqSchema(data.faqs || [])

  return (
    <>
      <JsonLd data={schema} />
      <ServiceLandingClient data={data} />
    </>
  )
}
