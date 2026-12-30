import { notFound } from 'next/navigation'
import { getTreatmentBySlug } from '@/lib/data'
import {
  buildTreatmentFaqSchema,
  buildTreatmentLandingMetadata,
  getTreatmentLandingBySlug,
  mergeTreatmentWithLanding,
} from '@/lib/treatment-landings'
import TreatmentPageClient from '@/components/TreatmentPageClient'
import ServiceLandingClient from '@/components/ServiceLandingClient'
import JsonLd from '@/components/JsonLd'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{ slug: string }>
}

async function resolveTreatment(slug: string, aliases: string[] = []) {
  const candidates = Array.from(new Set([slug, ...aliases]))
  for (const s of candidates) {
    const doc = await getTreatmentBySlug(s)
    if (doc) return doc
  }
  return null
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const landing = getTreatmentLandingBySlug(slug)

  if (landing) {
    const treatment = await resolveTreatment(slug, landing.aliases)
    return buildTreatmentLandingMetadata(treatment, landing)
  }

  const treatment = await getTreatmentBySlug(slug)

  if (!treatment) {
    return {
      title: 'Treatment Not Found - Atidi NRI Care',
    }
  }

  const title = treatment.meta?.title || `${treatment.name} - Atidi NRI Care`
  const description =
    treatment.meta?.description ||
    treatment.tagline ||
    `Learn about ${treatment.name} at Atidi NRI Care.`
  const ogTitle = treatment.meta?.ogTitle || title
  const ogDescription = treatment.meta?.ogDescription || description
  const imageUrl = treatment.meta?.image?.url || treatment.image || undefined

  return {
    title,
    description,
    keywords: treatment.meta?.keywords || undefined,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
    alternates: { canonical: `/treatments/${slug}` },
  }
}

export default async function TreatmentPage({ params }: PageProps) {
  const { slug } = await params
  const landing = getTreatmentLandingBySlug(slug)

  if (landing) {
    const treatment = await resolveTreatment(slug, landing.aliases)
    const data = mergeTreatmentWithLanding(treatment, landing)
    const schema = treatment?.meta?.schema || buildTreatmentFaqSchema(data.faqs || [])

    return (
      <>
        <JsonLd data={schema} />
        <ServiceLandingClient data={data} />
      </>
    )
  }

  const treatment = await getTreatmentBySlug(slug)

  if (!treatment) {
    notFound()
  }

  return (
    <>
      <JsonLd data={treatment.meta?.schema} />
      <TreatmentPageClient treatment={treatment} />
    </>
  )
}
