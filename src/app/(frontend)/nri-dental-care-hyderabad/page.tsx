import { getPageBySlug } from '@/lib/data'
import { buildPageMetadata } from '@/lib/page-meta'
import JsonLd from '@/components/JsonLd'
import ServiceLandingClient from '@/components/ServiceLandingClient'

export const dynamic = 'force-dynamic'

const DEFAULT_FAQS = [
  {
    q: 'Can I start treatment planning before I arrive in India?',
    a: 'Yes. Share your X-rays and photos online and we will prepare a provisional plan and estimate before you travel.',
  },
  {
    q: 'Is dental treatment in India safe and reliable?',
    a: 'Yes, when performed by qualified specialists using proper sterilisation and certified materials, as we do at Atidi NRI Care.',
  },
  {
    q: 'What if I have a problem after I return abroad?',
    a: 'Contact us by WhatsApp or email. We provide remote guidance, share your records with your local dentist and honour warranty terms on your next visit.',
  },
  {
    q: 'How can I pay from abroad?',
    a: 'We accept international cards and bank transfers. Your coordinator will share the payment options.',
  },
]

const DEFAULT_DATA = {
  hero: {
    eyebrow: 'NRI Dental Care & Dental Tourism · Hyderabad',
    headline: 'Dental Treatment in Hyderabad for NRIs – World-Class Care, Planned Around Your Trip',
    subheadline:
      'Online pre-consultation, pre-booked specialist appointments around your travel dates, international-standard care, and 60–80% savings compared to the USA, UK, and UAE.',
    ctaPrimary: {
      label: 'Get a Free Online Pre-Consultation',
      link: '/consultation?type=nri',
    },
    ctaSecondary: {
      label: 'WhatsApp Your X-rays & Travel Dates',
      link: 'https://wa.me/919030991859',
    },
  },
  intro: {
    eyebrow: 'Built for NRIs & International Patients',
    heading: 'Make your trip home count with seamless specialist dental care.',
    content:
      'For many NRIs, the annual trip home is about family, festivals and long-pending errands – and dental treatment is often near the top of that list. Dental care in the USA, UK, Canada, Australia and the Gulf can be expensive and slow to schedule. Hyderabad offers highly qualified specialists, advanced technology and international-grade materials at a fraction of the cost. Atidi NRI Care was created specifically for NRIs and international patients, so your dental treatment fits smoothly into your trip, with clear communication before, during and after your visit.',
  },
  overview: {
    heading: 'Care for Your Parents While You Are Abroad',
    content:
      'Your parents in Hyderabad deserve attentive dental care even when you cannot be there. Our NRI programme includes family coordination: we share appointment updates, reports and invoices with you by email or WhatsApp, accept payments from abroad, and schedule visits that are comfortable for senior citizens.',
  },
  benefits: {
    eyebrow: 'Why Hyderabad',
    heading: 'Why NRIs Choose Dental Treatment in Hyderabad',
    items: [
      {
        title: 'Significant savings (60–80% less)',
        description:
          'Treatments like implants, crowns and aligners often cost 60–80% less than in the USA, UK or Australia, even after travel.',
      },
      {
        title: 'Specialist expertise',
        description:
          'MDS-qualified implantologists, orthodontists, endodontists and cosmetic dentists.',
      },
      {
        title: 'Shorter waiting times',
        description: 'No months-long waiting lists – treatment can begin within days of arrival.',
      },
      {
        title: 'International-standard materials',
        description: 'Globally recognised implant brands, zirconia and E-max ceramics.',
      },
      {
        title: 'Familiar language and culture',
        description: 'Care in English, Telugu and Hindi, close to family.',
      },
    ],
  },
  midCta: {
    heading: 'Planning a trip home?',
    subheading:
      'Send your X-rays and travel dates on WhatsApp to +91 90309 91859 for a free provisional plan.',
    button: {
      label: 'WhatsApp +91 90309 91859',
      link: 'https://wa.me/919030991859',
    },
  },
  optionsSection: {
    eyebrow: 'Most Requested Procedures',
    heading: 'Popular Treatments for NRI Patients',
    items: [
      {
        title: 'Dental implants & full mouth implants',
        description: 'Single implants, full mouth rehabilitation and All-on-4 fixed teeth.',
      },
      {
        title: 'Root canal treatment and crowns',
        description: 'Painless single-sitting RCT and custom zirconia/E-max crowns completed in a few days.',
      },
      {
        title: 'Clear aligners with remote monitoring',
        description: 'Start treatment in Hyderabad and continue smoothly abroad.',
      },
      {
        title: 'Smile makeovers, veneers & whitening',
        description: 'Completed in time for weddings, celebrations and family events.',
      },
      {
        title: 'Dentures & implant-supported dentures',
        description: 'Comfortable, stable restorations for parents and senior citizens.',
      },
      {
        title: 'Family check-ups & preventive care',
        description: 'Comprehensive check-ups, cleaning, fluoride and sealants for the whole family.',
      },
    ],
  },
  pricing: {
    eyebrow: 'Cost Comparison',
    heading: 'Dental Tourism in Hyderabad: Cost Comparison',
    intro:
      'Here is an indicative comparison of typical costs. Prices in Hyderabad are confirmed after your examination.',
    rows: [
      {
        treatment: 'Single dental implant with crown',
        indiaCost: '₹25,000 – ₹80,000',
        usaCost: 'USA US$3,000 – US$5,000',
      },
      {
        treatment: 'Root canal + crown (molar)',
        indiaCost: '₹15,000 – ₹30,000',
        usaCost: 'USA US$1,500 – US$3,000',
      },
      {
        treatment: 'Zirconia crown',
        indiaCost: '₹10,000 – ₹22,000',
        usaCost: 'UK £600 – £1,000',
      },
      {
        treatment: 'All-on-4 (per jaw)',
        indiaCost: '₹2,00,000 – ₹5,00,000',
        usaCost: 'USA US$15,000 – US$25,000',
      },
      {
        treatment: 'Clear aligners',
        indiaCost: '₹60,000 – ₹4,00,000',
        usaCost: 'USA US$3,500 – US$8,000',
      },
    ],
    disclaimer:
      'All estimates are confirmed in writing after clinical examination and digital X-rays or 3D CBCT scan.',
  },
  steps: {
    heading: 'How Our NRI Dental Care Programme Works',
    items: [
      {
        title: 'Online pre-consultation',
        description:
          'Share your dental concerns, recent X-rays (OPG or CBCT), photographs and any treatment plan from your dentist abroad. Our specialist reviews your case and schedules a video call if needed.',
      },
      {
        title: 'Provisional plan and estimate',
        description:
          'You receive a provisional treatment plan, the number of visits required, the expected time in Hyderabad and an estimated cost range – before you book your flights.',
      },
      {
        title: 'Pre-booked appointments',
        description:
          'Your appointments are reserved around your arrival date, so treatment begins as soon as you land. Our patient coordinator stays in touch with you throughout.',
      },
      {
        title: 'Treatment in Hyderabad',
        description:
          'Confirmed diagnosis with digital X-rays and 3D CBCT, final plan and treatment by the relevant specialists – often combining multiple procedures efficiently.',
      },
      {
        title: 'Records and remote follow-up',
        description:
          'You leave with a complete digital record: X-rays, treatment notes, implant and crown warranty cards. Follow-ups happen by video call, and we coordinate with your local dentist if needed.',
      },
    ],
  },
  nriSection: {
    eyebrow: 'Trip Planning',
    heading: 'How Long Do I Need to Stay in Hyderabad?',
    content:
      '• Check-up, cleaning, fillings, whitening: 1 to 3 days.\n• Root canal treatment with crown: 3 to 5 days.\n• Veneers or crowns for a smile makeover: 7 to 10 days.\n• Dental implants: 2 visits – placement on the first trip, crown on the next (or immediate loading where suitable).\n• All-on-4: 7 to 10 days for fixed temporary teeth, then 5 to 7 days for the final bridge 3 to 6 months later.\n• Clear aligners: start in 1 to 2 weeks, continue abroad with remote monitoring.',
  },
  whyChoose: {
    heading: 'Why Choose Atidi NRI Care?',
    items: [
      { title: 'A clinic built specifically for NRIs and international patients.' },
      { title: 'Dedicated patient coordinator for every NRI case.' },
      { title: 'Specialist-led care with transparent, written estimates.' },
      { title: 'Digital records you can carry anywhere in the world.' },
      { title: 'Warranty cards for implants, crowns and veneers.' },
    ],
  },
  faqs: DEFAULT_FAQS,
  closing: {
    heading: 'Plan Your Dental Treatment in Hyderabad Today',
    subheading:
      'Make your next trip home count. Get a free online pre-consultation and a clear plan before you fly — Email contact@atidinricare.com, WhatsApp +91 90309 91859, or call us.',
    button: {
      label: 'Get Your Free NRI Pre-Consultation',
      link: '/consultation?type=nri',
    },
    whatsappLabel: 'WhatsApp +91 90309 91859',
  },
}

const DEFAULT_FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: DEFAULT_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

function mergeWithCms(page: any) {
  if (!page || !Array.isArray(page.layout) || page.layout.length === 0) {
    return DEFAULT_DATA
  }

  const heroBlock = page.layout.find((b: any) => b.blockType === 'hero')
  const richBlocks = page.layout.filter((b: any) => b.blockType === 'richContent')
  const listBlocks = page.layout.filter((b: any) => b.blockType === 'principlesList')
  const costBlock = page.layout.find((b: any) => b.blockType === 'costGuideBlock')
  const ctaBlocks = page.layout.filter((b: any) => b.blockType === 'ctaBlock')
  const legalBlock = page.layout.find((b: any) => b.blockType === 'legalContent')

  const cmsFaqs =
    legalBlock?.sections?.[0]?.items?.length > 0
      ? legalBlock.sections[0].items.map((item: any) => ({
          q: item.heading,
          a: item.content,
        }))
      : DEFAULT_DATA.faqs

  return {
    hero: heroBlock
      ? {
          eyebrow: heroBlock.eyebrow || DEFAULT_DATA.hero.eyebrow,
          headline: heroBlock.headline || DEFAULT_DATA.hero.headline,
          subheadline: heroBlock.subheadline || DEFAULT_DATA.hero.subheadline,
          ctaPrimary: heroBlock.ctaPrimary?.label ? heroBlock.ctaPrimary : DEFAULT_DATA.hero.ctaPrimary,
          ctaSecondary: heroBlock.ctaSecondary?.label
            ? heroBlock.ctaSecondary
            : DEFAULT_DATA.hero.ctaSecondary,
        }
      : DEFAULT_DATA.hero,
    intro: richBlocks[0]
      ? {
          eyebrow: richBlocks[0].eyebrow || DEFAULT_DATA.intro.eyebrow,
          heading: richBlocks[0].heading || DEFAULT_DATA.intro.heading,
          content: richBlocks[0].content || DEFAULT_DATA.intro.content,
        }
      : DEFAULT_DATA.intro,
    overview: richBlocks[1]
      ? {
          heading: richBlocks[1].heading || DEFAULT_DATA.overview.heading,
          content: richBlocks[1].content || DEFAULT_DATA.overview.content,
        }
      : DEFAULT_DATA.overview,
    benefits: listBlocks[0]?.items?.length
      ? {
          eyebrow: DEFAULT_DATA.benefits.eyebrow,
          heading: listBlocks[0].heading || DEFAULT_DATA.benefits.heading,
          items: listBlocks[0].items,
        }
      : DEFAULT_DATA.benefits,
    midCta: ctaBlocks[0]
      ? {
          heading: ctaBlocks[0].heading || DEFAULT_DATA.midCta.heading,
          subheading: ctaBlocks[0].subheading || DEFAULT_DATA.midCta.subheading,
          button: ctaBlocks[0].button?.label ? ctaBlocks[0].button : DEFAULT_DATA.midCta.button,
        }
      : DEFAULT_DATA.midCta,
    optionsSection: listBlocks[1]?.items?.length
      ? {
          eyebrow: DEFAULT_DATA.optionsSection.eyebrow,
          heading: listBlocks[1].heading || DEFAULT_DATA.optionsSection.heading,
          items: listBlocks[1].items,
        }
      : DEFAULT_DATA.optionsSection,
    pricing: costBlock?.rows?.length
      ? {
          eyebrow: costBlock.eyebrow || DEFAULT_DATA.pricing.eyebrow,
          heading: costBlock.heading || DEFAULT_DATA.pricing.heading,
          intro: costBlock.intro || DEFAULT_DATA.pricing.intro,
          rows: costBlock.rows,
          disclaimer: costBlock.disclaimer || DEFAULT_DATA.pricing.disclaimer,
        }
      : DEFAULT_DATA.pricing,
    steps: listBlocks[2]?.items?.length
      ? { heading: listBlocks[2].heading || DEFAULT_DATA.steps.heading, items: listBlocks[2].items }
      : DEFAULT_DATA.steps,
    nriSection: richBlocks[2]
      ? {
          eyebrow: DEFAULT_DATA.nriSection.eyebrow,
          heading: richBlocks[2].heading || DEFAULT_DATA.nriSection.heading,
          content: richBlocks[2].content || DEFAULT_DATA.nriSection.content,
        }
      : DEFAULT_DATA.nriSection,
    whyChoose: listBlocks[3]?.items?.length
      ? { heading: listBlocks[3].heading || DEFAULT_DATA.whyChoose.heading, items: listBlocks[3].items }
      : DEFAULT_DATA.whyChoose,
    faqs: cmsFaqs,
    closing: ctaBlocks[1]
      ? {
          heading: ctaBlocks[1].heading || DEFAULT_DATA.closing.heading,
          subheading: ctaBlocks[1].subheading || DEFAULT_DATA.closing.subheading,
          button: ctaBlocks[1].button?.label ? ctaBlocks[1].button : DEFAULT_DATA.closing.button,
          whatsappLabel: DEFAULT_DATA.closing.whatsappLabel,
        }
      : DEFAULT_DATA.closing,
  }
}

export async function generateMetadata() {
  return buildPageMetadata('nri-dental-care-hyderabad', {
    title: 'Dental Treatment in Hyderabad for NRI | Dental Tourism',
    description:
      'NRI dental care in Hyderabad – online pre-consultation, treatment planned around your trip, international-standard care and big savings vs USA/UK/UAE.',
    keywords:
      'dental treatment in hyderabad for nri, dental tourism in hyderabad, nri dental care hyderabad, dental treatment in india for nri, dental tourism india cost, affordable dental treatment india',
    canonical: '/nri-dental-care-hyderabad',
  })
}

export default async function NriDentalCareHyderabadPage() {
  const page = await getPageBySlug('nri-dental-care-hyderabad')
  const data = mergeWithCms(page)
  const schema = (page as any)?.meta?.schema || DEFAULT_FAQ_SCHEMA

  return (
    <>
      <JsonLd data={schema} />
      <ServiceLandingClient data={data} backHref="/" backLabel="Back to Home" />
    </>
  )
}
