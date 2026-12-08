import { notFound } from 'next/navigation'
import { getLocationBySlug, getLocations } from '@/lib/data'
import LocationPageClient from '@/components/LocationPageClient'
import JsonLd from '@/components/JsonLd'

export const dynamic = 'force-dynamic'


interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const location = await getLocationBySlug(slug)

  if (!location) {
    return {
      title: 'Location Not Found - Atidi NRI Care',
    }
  }

  const isIndia = location.type === 'treatment'
  const locationName = location.stateCode
    ? `${location.city}, ${location.stateCode}`
    : location.city

  const title = location.meta?.title || `${locationName} ${isIndia ? 'Dental Care' : 'Follow-up Care'} - Atidi NRI Care`
  const description = location.meta?.description || location.tagline || `Explore ${isIndia ? 'dental treatment' : 'follow-up care'} in ${locationName}.`
  const ogTitle = location.meta?.ogTitle || title
  const ogDescription = location.meta?.ogDescription || description
  const imageUrl = location.meta?.image?.url || location.image || undefined

  return {
    title,
    description,
    keywords: location.meta?.keywords || undefined,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
    alternates: { canonical: `/locations/${slug}` },
  }
}

/* export async function generateStaticParams() {
  try {
    const { all } = await getLocations()
    return all.map((location: any) => ({
      slug: location.id,
    }))
  } catch {
    return []
  }
} */

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params
  const location = await getLocationBySlug(slug)

  if (!location) {
    notFound()
  }

  return (
    <>
      <JsonLd data={location.meta?.schema} />
      <LocationPageClient location={location} />
    </>
  )
}
