import { notFound } from 'next/navigation'
import {
  getPageBySlug,
  getPageSlugs,
  getTreatments,
  getLocations,
  getFAQs,
  getClinics,
} from '@/lib/data'
import PageBlocks from '@/components/PageBlocks'
import JsonLd from '@/components/JsonLd'

export const dynamic = 'force-dynamic'

// A slug with no published page 404s rather than rendering an empty shell.
export const dynamicParams = true

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const page = await getPageBySlug(slug)

  if (!page) {
    return { title: 'Page Not Found - Atidi NRI Care' }
  }

  const meta = (page as any).meta || {}
  const title = meta.title || `${(page as any).title} - Atidi NRI Care`
  const description = meta.description || undefined
  const ogTitle = meta.ogTitle || title
  const ogDescription = meta.ogDescription || description

  return {
    title,
    description,
    keywords: meta.keywords || undefined,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      ...(meta.image?.url ? { images: [{ url: meta.image.url }] } : {}),
    },
    alternates: { canonical: `/${slug}` },
  }
}

/* export async function generateStaticParams() {
  try {
    const slugs = await getPageSlugs()
    return slugs.map((slug: string) => ({ slug }))
  } catch {
    return []
  }
} */

export default async function CmsPage({ params }: PageProps) {
  const { slug } = await params
  const page = await getPageBySlug(slug)

  if (!page) {
    notFound()
  }

  const layout = ((page as any).layout || []) as any[]
  const blockTypes = new Set(layout.map((block) => block.blockType))

  const isClinicsPage = slug === 'clinics' || slug === 'our-clinics'

  // Only pay for the collections this page's blocks actually reference.
  const [treatments, locations, faqs, clinics] = await Promise.all([
    blockTypes.has('treatmentsBlock') ? getTreatments() : Promise.resolve(null),
    blockTypes.has('locationsBlock') && !isClinicsPage ? getLocations() : Promise.resolve(null),
    blockTypes.has('faqBlock') ? getFAQs() : Promise.resolve(null),
    isClinicsPage || blockTypes.has('clinicsBlock') ? getClinics() : Promise.resolve(null),
  ])

  return (
    <main>
      <JsonLd data={(page as any).meta?.schema} />
      <PageBlocks
        layout={layout}
        treatments={treatments?.all ?? []}
        locations={locations?.all ?? []}
        faqs={faqs ?? []}
        clinics={clinics ?? []}
        isClinicsPage={isClinicsPage}
      />
    </main>
  )
}

