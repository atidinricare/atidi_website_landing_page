import type { CollectionConfig } from 'payload'
import { createRevalidateHook } from '@/lib/revalidate'

export const Treatments: CollectionConfig = {
  slug: 'treatments',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'status', 'opensInNewTab', 'updatedAt'],
  },
  hooks: createRevalidateHook('treatments'),
  fields: [
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
    },
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'shortName',
      type: 'text',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Auto-generated from name',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
    },
    {
      name: 'icon',
      type: 'text',
    },
    {
      name: 'tagline',
      type: 'text',
    },
       {
      name: 'description',
      type: 'richText',
      hooks: {
        afterRead: [
          ({ value }) => {
            if (!value) return value
            if (typeof value === 'object' && value.root) return value

            let text = typeof value === 'string' ? value : String(value)
            try {
              const parsed = JSON.parse(text)
              if (parsed && typeof parsed === 'object' && parsed.root) return parsed
              if (typeof parsed === 'string') text = parsed
            } catch {}

            return {
              root: {
                type: 'root',
                format: '',
                indent: 0,
                version: 1,
                direction: 'ltr',
                children: [
                  {
                    type: 'paragraph',
                    format: '',
                    indent: 0,
                    version: 1,
                    direction: 'ltr',
                    children: [
                      {
                        type: 'text',
                        text,
                        version: 1,
                      },
                    ],
                  },
                ],
              },
            }
          },
        ],
      },
    },
    {
      name: 'usaPriceMin',
      type: 'number',
    },
    {
      name: 'usaPriceMax',
      type: 'number',
    },
    {
      name: 'indiaPriceMin',
      type: 'number',
    },
    {
      name: 'indiaPriceMax',
      type: 'number',
    },
    {
      name: 'savingsPercent',
      type: 'number',
    },
    {
      name: 'procedure',
      type: 'array',
      fields: [
        {
          name: 'step',
          type: 'number',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'text',
        },
      ],
    },
    {
      name: 'materials',
      type: 'array',
      fields: [
        {
          name: 'material',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'faqs',
      type: 'array',
      fields: [
        {
          name: 'question',
          type: 'text',
          required: true,
        },
        {
          name: 'answer',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Main hero image for this treatment',
      },
    },
    {
      name: 'gallery',
      type: 'array',
      admin: {
        description: 'Additional images for treatment gallery (procedure photos, before/after, etc.)',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
        },
      ],
    },
    {
      name: 'videos',
      type: 'array',
      admin: {
        description: 'Treatment awareness videos — YouTube links or uploaded videos',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'type',
          type: 'select',
          defaultValue: 'youtube',
          options: [
            { label: 'YouTube', value: 'youtube' },
            { label: 'Uploaded Video', value: 'upload' },
          ],
        },
        {
          name: 'youtubeUrl',
          type: 'text',
          admin: {
            description: 'Full YouTube URL (e.g. https://www.youtube.com/watch?v=...)',
            condition: (data, siblingData) => siblingData?.type === 'youtube',
          },
        },
        {
          name: 'videoFile',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Upload an MP4 or other video file',
            condition: (data, siblingData) => siblingData?.type === 'upload',
          },
        },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'opensInNewTab',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description:
          'If checked, clicking this treatment card opens the dedicated detail page in a new tab. If unchecked, clicking opens the side panel on the home page.',
      },
    },
    {
      name: 'landingPage',
      type: 'group',
      label: 'Landing Page Content',
      admin: {
        description:
          'Rich landing page sections (Hero, Intro, Overview, Benefits, Pricing Table, NRI Care, Why Choose Us, CTAs). Procedure steps and FAQs use the fields above.',
      },
      fields: [
        {
          type: 'collapsible',
          label: 'Hero Section',
          admin: { initCollapsed: true },
          fields: [
            { name: 'heroEyebrow', type: 'text', label: 'Eyebrow' },
            { name: 'heroHeadline', type: 'text', label: 'Headline (H1)' },
            { name: 'heroSubheadline', type: 'textarea', label: 'Subheadline' },
            { name: 'heroPrimaryCtaLabel', type: 'text', label: 'Primary Button Label' },
            { name: 'heroPrimaryCtaLink', type: 'text', label: 'Primary Button Link' },
            { name: 'heroSecondaryCtaLabel', type: 'text', label: 'Secondary Button Label' },
            { name: 'heroSecondaryCtaLink', type: 'text', label: 'Secondary Button Link' },
          ],
        },
        {
          type: 'collapsible',
          label: 'Intro & Overview',
          admin: { initCollapsed: true },
          fields: [
            { name: 'introEyebrow', type: 'text', label: 'Intro Eyebrow' },
            { name: 'introHeading', type: 'text', label: 'Intro Heading' },
            { name: 'introContent', type: 'textarea', label: 'Intro Content' },
            { name: 'overviewHeading', type: 'text', label: 'Overview Card Heading' },
            { name: 'overviewContent', type: 'textarea', label: 'Overview Card Content' },
          ],
        },
        {
          type: 'collapsible',
          label: 'Benefits / Signs & Mid CTA',
          admin: { initCollapsed: true },
          fields: [
            { name: 'benefitsEyebrow', type: 'text', label: 'Benefits Eyebrow' },
            { name: 'benefitsHeading', type: 'text', label: 'Benefits Heading' },
            {
              name: 'benefitsItems',
              type: 'array',
              label: 'Benefits / Signs Cards',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea' },
              ],
            },
            { name: 'midCtaHeading', type: 'text', label: 'Inline CTA Heading' },
            { name: 'midCtaSubheading', type: 'text', label: 'Inline CTA Subheading' },
            { name: 'midCtaButtonLabel', type: 'text', label: 'Inline CTA Button Label' },
            { name: 'midCtaButtonLink', type: 'text', label: 'Inline CTA Button Link' },
          ],
        },
        {
          type: 'collapsible',
          label: 'Optional Callout Card (e.g. Pain Relief)',
          admin: { initCollapsed: true },
          fields: [
            { name: 'calloutEyebrow', type: 'text', label: 'Callout Eyebrow' },
            { name: 'calloutHeading', type: 'text', label: 'Callout Heading' },
            { name: 'calloutContent', type: 'textarea', label: 'Callout Content' },
          ],
        },
        {
          type: 'collapsible',
          label: 'Optional Treatment Options',
          admin: { initCollapsed: true },
          fields: [
            { name: 'optionsEyebrow', type: 'text', label: 'Options Eyebrow' },
            { name: 'optionsHeading', type: 'text', label: 'Options Heading' },
            {
              name: 'optionsItems',
              type: 'array',
              label: 'Treatment Option Cards',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea' },
              ],
            },
          ],
        },
        {
          type: 'collapsible',
          label: 'Pricing Table',
          admin: { initCollapsed: true },
          fields: [
            { name: 'pricingEyebrow', type: 'text', label: 'Pricing Eyebrow' },
            { name: 'pricingHeading', type: 'text', label: 'Pricing Heading' },
            { name: 'pricingIntro', type: 'textarea', label: 'Pricing Intro' },
            {
              name: 'pricingRows',
              type: 'array',
              label: 'Pricing Rows',
              fields: [
                { name: 'treatment', type: 'text', required: true, label: 'Treatment / Option' },
                { name: 'indiaCost', type: 'text', required: true, label: 'Indicative Cost (INR)' },
              ],
            },
            { name: 'pricingDisclaimer', type: 'textarea', label: 'Pricing Note / Disclaimer' },
          ],
        },
        {
          type: 'collapsible',
          label: 'Procedure Section Heading',
          admin: { initCollapsed: true },
          fields: [
            {
              name: 'stepsHeading',
              type: 'text',
              label: 'Steps Section Heading (steps come from Procedure above)',
            },
          ],
        },
        {
          type: 'collapsible',
          label: 'NRI Care & Eligibility / Comparison Cards',
          admin: { initCollapsed: true },
          fields: [
            { name: 'nriEyebrow', type: 'text', label: 'NRI Card Eyebrow' },
            { name: 'nriHeading', type: 'text', label: 'NRI Card Heading' },
            { name: 'nriContent', type: 'textarea', label: 'NRI Card Content' },
            { name: 'candidateEyebrow', type: 'text', label: 'Second Card Eyebrow' },
            { name: 'candidateHeading', type: 'text', label: 'Second Card Heading' },
            { name: 'candidateContent', type: 'textarea', label: 'Second Card Content' },
          ],
        },
        {
          type: 'collapsible',
          label: 'Why Choose Atidi',
          admin: { initCollapsed: true },
          fields: [
            { name: 'whyChooseHeading', type: 'text', label: 'Why Choose Heading' },
            {
              name: 'whyChooseItems',
              type: 'array',
              label: 'Why Choose Points',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea' },
              ],
            },
          ],
        },
        {
          type: 'collapsible',
          label: 'Closing CTA Banner',
          admin: { initCollapsed: true },
          fields: [
            { name: 'closingHeading', type: 'text', label: 'Closing Heading' },
            { name: 'closingSubheading', type: 'textarea', label: 'Closing Subheading' },
            { name: 'closingButtonLabel', type: 'text', label: 'Closing Primary Button Label' },
            { name: 'closingButtonLink', type: 'text', label: 'Closing Primary Button Link' },
            { name: 'closingWhatsappLabel', type: 'text', label: 'Closing WhatsApp Button Label' },
          ],
        },
      ],
    },
  ],
  versions: false,
  authorship: false,
}
