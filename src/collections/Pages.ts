import type { CollectionConfig } from 'payload'
import { createRevalidateHook } from '@/lib/revalidate'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'status', 'updatedAt'],
  },
  versions: {
    drafts: true,
  },
  hooks: createRevalidateHook('pages'),
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description:
          'The URL path for this page, without a leading slash. Entering "our-team" publishes it at /our-team. Changing it moves the page and breaks any existing links to the old address. The "home" record is a special case: the homepage is built from its own sections, so only its SEO tab is used -- its layout blocks are ignored.',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'published',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [
        // Hero block
        {
          slug: 'hero',
          labels: { singular: 'Hero', plural: 'Heroes' },
          fields: [
            { name: 'eyebrow', type: 'text' },
            { name: 'headline', type: 'text', required: true },
            { name: 'subheadline', type: 'textarea' },
            {
              name: 'searchPlaceholder',
              type: 'text',
              label: 'Search Placeholder',
              defaultValue: 'Search treatments, locations...',
            },
            {
              name: 'ctaPrimary',
              type: 'group',
              fields: [
                { name: 'label', type: 'text' },
                { name: 'link', type: 'text' },
              ],
            },
            {
              name: 'ctaSecondary',
              type: 'group',
              fields: [
                { name: 'label', type: 'text' },
                { name: 'link', type: 'text' },
              ],
            },
            {
              name: 'floatingCta',
              type: 'group',
              label: 'Floating CTA (Image Collage)',
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  defaultValue: 'Book an Appointment',
                },
                {
                  name: 'link',
                  type: 'text',
                  defaultValue: 'https://app.atidinricare.com/',
                },
              ],
            },
            {
              name: 'stats',
              type: 'array',
              label: 'Hero Stats',
              fields: [
                { name: 'value', type: 'text', required: true, label: 'Value' },
                { name: 'label', type: 'text', required: true, label: 'Label' },
                { name: 'prefix', type: 'text', label: 'Prefix' },
                { name: 'suffix', type: 'text', label: 'Suffix' },
              ],
            },
            { name: 'backgroundImage', type: 'upload', relationTo: 'media' },
            {
              name: 'backgroundImageAlt',
              type: 'text',
              label: 'Collage / Background Image Alt Text',
              defaultValue: 'Atidi NRI Care — patients, doctors, and clinics',
              admin: {
                description: 'Alt text for the hero collage/background image.',
              },
            },
            {
              name: 'mosaicTiles',
              type: 'array',
              label: 'Hero Mosaic Tiles (Images & Videos)',
              maxRows: 8,
              admin: {
                description:
                  'Add, reorder, or delete up to 8 mosaic tiles displayed around the center logo. Leave empty to use the built-in default tiles.',
              },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Poster / Tile Image (Upload)',
                },
                {
                  name: 'imageUrl',
                  type: 'text',
                  label: 'Or Image Path / URL',
                  admin: {
                    description: 'Optional fallback path (e.g. /hero-mosaic-1.png) if not uploading an image.',
                  },
                },
                {
                  name: 'video',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Video (Upload)',
                },
                {
                  name: 'videoUrl',
                  type: 'text',
                  label: 'Or Video Path / URL',
                  admin: {
                    description: 'Optional video path (e.g. /videos/5356056-uhd_2160_3840_25fps.mp4) if not uploading a video.',
                  },
                },
                {
                  name: 'alt',
                  type: 'text',
                  label: 'Alt Text',
                  defaultValue: 'Atidi NRI Care',
                },
              ],
            },
            {
              name: 'background',
              type: 'select',
              label: 'Background',
              defaultValue: 'dark',
              options: [
                { label: 'Dark', value: 'dark' },
                { label: 'Light', value: 'light' },
              ],
              admin: {
                description: 'Dark matches the Contact Us and About Us heroes. Light sits on the cream page background.',
              },
            },
          ],
        },

        // Rich content block (narrative, approach, intro sections)
        {
          slug: 'richContent',
          labels: { singular: 'Rich Content', plural: 'Rich Content Blocks' },
          fields: [
            { name: 'eyebrow', type: 'text' },
            { name: 'heading', type: 'text' },
            { name: 'content', type: 'richText' },
            {
              name: 'layout',
              type: 'select',
              defaultValue: 'full',
              options: [
                { label: 'Full Width', value: 'full' },
                { label: 'Two Column', value: 'twoColumn' },
                { label: 'With Sidebar Label', value: 'withSidebar' },
              ],
            },
            { name: 'sidebarLabel', type: 'text', admin: { condition: (_, siblingData) => siblingData?.layout === 'withSidebar' } },
          ],
        },

        // Highlight / turning point block
        {
          slug: 'highlight',
          labels: { singular: 'Highlight', plural: 'Highlights' },
          fields: [
            { name: 'text', type: 'richText', required: true },
            {
              name: 'style',
              type: 'select',
              defaultValue: 'borderLeft',
              options: [
                { label: 'Border Left', value: 'borderLeft' },
                { label: 'Centered', value: 'centered' },
                { label: 'Quote', value: 'quote' },
              ],
            },
          ],
        },

        // Stats grid block
        {
          slug: 'statsGrid',
          labels: { singular: 'Stats Grid', plural: 'Stats Grids' },
          fields: [
            {
              name: 'stats',
              type: 'array',
              minRows: 1,
              maxRows: 8,
              fields: [
                { name: 'value', type: 'text', required: true },
                { name: 'label', type: 'text', required: true },
              ],
            },
          ],
        },

        // Principles / numbered list block
        {
          slug: 'principlesList',
          labels: { singular: 'Principles List', plural: 'Principles Lists' },
          fields: [
            { name: 'heading', type: 'text' },
            {
              name: 'items',
              type: 'array',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'richText' },
              ],
            },
          ],
        },

        // Contact cards block
        {
          slug: 'contactCards',
          labels: { singular: 'Contact Cards', plural: 'Contact Cards' },
          fields: [
            {
              name: 'theme',
              type: 'select',
              label: 'Card Style',
              defaultValue: 'light',
              options: [
                { label: 'Light cards on a light section', value: 'light' },
                { label: 'Dark cards on a dark section', value: 'dark' },
              ],
              admin: {
                description: 'Choose Dark to match the cards on the Contact Us page.',
              },
            },
            {
              name: 'cards',
              type: 'array',
              fields: [
                { name: 'icon', type: 'text', admin: { description: 'Lucide icon name, e.g. MapPin, Phone, Mail' } },
                { name: 'title', type: 'text', required: true },
                { name: 'content', type: 'richText', required: true },
                { name: 'link', type: 'text' },
                { name: 'linkLabel', type: 'text' },
              ],
            },
          ],
        },

        // Trust banner & featured in block
        {
          slug: 'trustBanner',
          labels: { singular: 'Trust Banner & Featured In', plural: 'Trust Banners' },
          fields: [
            {
              name: 'items',
              type: 'array',
              label: 'Trust Metrics / Cards',
              labels: { singular: 'Metric Card', plural: 'Metric Cards' },
              fields: [
                {
                  name: 'icon',
                  type: 'text',
                  label: 'Icon (hospital, savings, support, records)',
                  defaultValue: 'hospital',
                  admin: {
                    description: 'Choose icon: hospital, savings, support, or records',
                  },
                },
                { name: 'number', type: 'text', label: 'Number / Stat', required: true },
                { name: 'title', type: 'text', label: 'Title', required: true },
                { name: 'subtitle', type: 'text', label: 'Subtitle / Description' },
              ],
            },
            {
              name: 'mediaHeading',
              type: 'text',
              label: 'Media Section Heading',
              defaultValue: 'As Featured In',
            },
            {
              name: 'mediaLogos',
              type: 'array',
              label: 'Media Publications',
              labels: { singular: 'Publication', plural: 'Publications' },
              fields: [
                { name: 'name', type: 'text', required: true, label: 'Publication Name' },
                { name: 'image', type: 'upload', relationTo: 'media', label: 'Logo Image (Optional)' },
              ],
            },
          ],
        },

        // Treatments reference block
        {
          slug: 'treatmentsBlock',
          labels: { singular: 'Treatments Section', plural: 'Treatments Sections' },
          fields: [
            { name: 'eyebrow', type: 'text', label: 'Eyebrow / Badge', defaultValue: 'Treatments' },
            {
              name: 'heading',
              type: 'textarea',
              label: 'Heading',
              defaultValue: 'World-class\nprocedures,\n*fraction* of the\ncost.',
              admin: {
                description: 'Section heading. Use line breaks for multiple lines. Use *word* for italic highlight.',
              },
            },
            {
              name: 'subheading',
              type: 'textarea',
              label: 'Subheading',
              defaultValue: 'Click on treatment to see full details and procedure information',
            },
            { name: 'showFeaturedOnly', type: 'checkbox', defaultValue: true },
          ],
        },

        // Dental Treatment Cost / Cost Guide block
        {
          slug: 'costGuideBlock',
          labels: { singular: 'Cost Guide Section', plural: 'Cost Guide Sections' },
          fields: [
            {
              name: 'eyebrow',
              type: 'text',
              label: 'Eyebrow / Badge',
              defaultValue: 'Transparent Pricing',
            },
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              defaultValue: 'Dental treatment cost in India, a clear guide for NRIs',
            },
            {
              name: 'intro',
              type: 'textarea',
              label: 'Intro Text',
              defaultValue:
                'Treatment at an Atidi partner dental clinic costs a fraction of US fees, for the same materials and implant brands. The ranges below show typical costs across our partner clinics. Your final quote depends on your X-rays, the materials you choose and how many teeth are treated, and you get it in writing before treatment starts.',
            },
            {
              name: 'rows',
              type: 'array',
              label: 'Cost Comparison Rows',
              labels: { singular: 'Treatment Cost Row', plural: 'Treatment Cost Rows' },
              fields: [
                { name: 'treatment', type: 'text', label: 'Treatment', required: true },
                { name: 'indiaCost', type: 'text', label: 'Indicative Cost at Partner Clinics (INR)', required: true },
                { name: 'usaCost', type: 'text', label: 'Approx. Cost in USA (USD)' },
                { name: 'link', type: 'text', label: 'Treatment Link (Optional)' },
              ],
            },
            {
              name: 'disclaimer',
              type: 'text',
              label: 'Disclaimer Note',
              defaultValue:
                'Indicative ranges only. Prices vary slightly by city and clinic; US figures vary by state and insurance.',
            },
            {
              name: 'notes',
              type: 'array',
              label: 'Pricing Notes / Guides',
              labels: { singular: 'Note', plural: 'Notes' },
              fields: [
                { name: 'title', type: 'text', label: 'Heading', required: true },
                { name: 'description', type: 'textarea', label: 'Description', required: true },
              ],
            },
            {
              name: 'ctaLabel',
              type: 'text',
              label: 'CTA Button Label',
              defaultValue: 'Get My Free Treatment Estimate',
            },
            {
              name: 'ctaLink',
              type: 'text',
              label: 'CTA Button Link',
              defaultValue: 'https://app.atidinricare.com/',
            },
          ],
        },

        // Process / How It Works block
        {
          slug: 'howItWorksBlock',
          labels: { singular: 'Process Section', plural: 'Process Sections' },
          fields: [
            {
              name: 'eyebrow',
              type: 'text',
              label: 'Eyebrow / Badge',
              defaultValue: 'Process',
            },
            {
              name: 'title',
              type: 'textarea',
              label: 'Section Title',
              defaultValue: 'Three\nsimple\nsteps.',
              admin: {
                description: 'Section heading. Use line breaks for multiple lines.',
              },
            },
            {
              name: 'iconImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Travel Icon Image (Upload)',
            },
            {
              name: 'iconImageUrl',
              type: 'text',
              label: 'Icon Image URL (Fallback)',
              defaultValue: '/Suitcase_flight.png',
            },
            {
              name: 'bgNumber',
              type: 'text',
              label: 'Background Watermark Number',
              defaultValue: '03',
            },
            {
              name: 'steps',
              type: 'array',
              label: 'Process Steps',
              labels: { singular: 'Step', plural: 'Steps' },
              fields: [
                {
                  name: 'number',
                  type: 'text',
                  label: 'Step Number',
                  required: true,
                  defaultValue: '01',
                },
                {
                  name: 'title',
                  type: 'text',
                  label: 'Step Title',
                  required: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Step Description',
                  required: true,
                },
                {
                  name: 'icon',
                  type: 'text',
                  label: 'Icon Name',
                  defaultValue: 'Calendar',
                  admin: {
                    description: 'Lucide icon name (e.g. Calendar, Building2, Home, CheckCircle, Shield, Clock, etc.)',
                  },
                },
              ],
            },
          ],
        },

        // Locations reference block
        {
          slug: 'locationsBlock',
          labels: { singular: 'Locations Section', plural: 'Locations Sections' },
          fields: [
            { name: 'eyebrow', type: 'text', label: 'Eyebrow / Badge', defaultValue: 'Our Network' },
            { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Treatment in India, follow-up in America.' },
            { name: 'subheading', type: 'textarea', label: 'Subheading / Description', defaultValue: 'Our network spans 23 South Indian cities and 10 USA states for seamless care continuity' },
            {
              type: 'row',
              fields: [
                { name: 'indiaCount', type: 'text', label: 'India Stat Number', defaultValue: '23' },
                { name: 'indiaLabel', type: 'text', label: 'India Stat Label', defaultValue: 'South Indian Cities' },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'usCount', type: 'text', label: 'USA Stat Number', defaultValue: '10' },
                { name: 'usLabel', type: 'text', label: 'USA Stat Label', defaultValue: 'USA States' },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'indiaTabLabel', type: 'text', label: 'India Tab Subtitle', defaultValue: 'Treatment Hospitals' },
                { name: 'usaTabLabel', type: 'text', label: 'USA Tab Subtitle', defaultValue: 'Follow-up Hospitals' },
              ],
            },
            {
              name: 'stateOrder',
              type: 'text',
              label: 'State Groups Order (comma-separated)',
              defaultValue: 'Andhra Pradesh, Telangana, Karnataka, Tamil Nadu',
              admin: {
                description: 'Comma-separated order for India state groups. Any additional states appear afterward.',
              },
            },
            {
              name: 'cardLinkLabel',
              type: 'text',
              label: 'City Card Link Label',
              defaultValue: 'View dental clinics in [City]',
              admin: {
                description: 'Label shown on each city card. Use [City] as a placeholder for the city name.',
              },
            },
          ],
        },

        // Why Atidi Clinics block
        {
          slug: 'whyClinicsBlock',
          labels: { singular: 'Why Atidi Clinics Section', plural: 'Why Atidi Clinics Sections' },
          fields: [
            {
              name: 'eyebrow',
              type: 'text',
              label: 'Eyebrow / Badge',
              defaultValue: 'Dental Tourism in India',
            },
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              defaultValue: 'Why NRIs choose India for dental treatment',
            },
            {
              name: 'intro',
              type: 'textarea',
              label: 'Intro Text',
              defaultValue:
                'India has become one of the world’s leading destinations for dental tourism. Our partner clinics across South India have specialist dentists, modern equipment such as digital X-rays and 3D CBCT scanning, and are close to international airports with direct and one-stop flights from the USA. Many NRIs also get their dental work done during a trip home to see family.',
            },
            {
              name: 'highlights',
              type: 'array',
              label: 'Key Benefits / Highlights',
              labels: { singular: 'Highlight', plural: 'Highlights' },
              fields: [
                { name: 'title', type: 'text', label: 'Title', required: true },
                { name: 'description', type: 'textarea', label: 'Description', required: true },
              ],
            },
            {
              name: 'vettingHeading',
              type: 'text',
              label: 'Vetting Heading',
              defaultValue: 'How we choose the best dental clinic and the best dentist for you',
            },
            {
              name: 'vettingIntro',
              type: 'textarea',
              label: 'Vetting Intro',
              defaultValue:
                '“Best” means the right specialist for your treatment, not the biggest billboard. Every Atidi partner clinic is checked on:',
            },
            {
              name: 'vettingChecklist',
              type: 'array',
              label: 'Vetting Checklist',
              labels: { singular: 'Checklist Item', plural: 'Checklist Items' },
              fields: [
                { name: 'item', type: 'text', label: 'Checklist Item', required: true },
              ],
            },
            {
              name: 'emergencyTitle',
              type: 'text',
              label: 'Emergency Dentist Heading',
              defaultValue: 'Need an emergency dentist?',
            },
            {
              name: 'emergencyText',
              type: 'textarea',
              label: 'Emergency Dentist Description',
              defaultValue:
                'A broken tooth or sudden toothache during your India trip? Call or WhatsApp the Atidi desk and we will find you an emergency dentist in your city, usually the same day.',
            },
            {
              name: 'nearMeTitle',
              type: 'text',
              label: 'Dentist Near Me Heading',
              defaultValue: 'Searching for a “dentist near me”?',
            },
            {
              name: 'nearMeText',
              type: 'textarea',
              label: 'Dentist Near Me Description',
              defaultValue:
                'Whether you are visiting family or live in one of our partner cities, type your area into the search bar. We show the nearest certified dental clinic, its specialists and open appointment slots, so a “dental clinic near me” search ends with a confirmed booking.',
            },
            {
              name: 'ctaLabel',
              type: 'text',
              label: 'CTA Button Label',
              defaultValue: 'Find a Dental Clinic Near Me',
            },
            {
              name: 'ctaLink',
              type: 'text',
              label: 'CTA Button Link',
              defaultValue: '#locations',
            },
            {
              name: 'images',
              type: 'array',
              label: 'Dental Tourism Showcase Images',
              labels: { singular: 'Image', plural: 'Images' },
              maxRows: 8,
              admin: {
                description:
                  'Upload images for the interactive Spotlight + Filmstrip showcase in the Dental Tourism section.',
              },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                  required: true,
                },
                {
                  name: 'alt',
                  type: 'text',
                  label: 'Alt Text',
                  defaultValue: 'Atidi Dental Tourism in India',
                },
                {
                  name: 'tag',
                  type: 'text',
                  label: 'Optional Tag Badge (e.g. Modern Clinic, 3D CBCT)',
                },
                {
                  name: 'caption',
                  type: 'text',
                  label: 'Optional Caption',
                },
              ],
            },
          ],
        },

        // Clinics reference block
        {
          slug: 'clinicsBlock',
          labels: { singular: 'Clinics Section', plural: 'Clinics Sections' },
          fields: [
            { name: 'heading', type: 'text', defaultValue: 'Partner Dental Hospitals & Clinics' },
            { name: 'subheading', type: 'textarea' },
          ],
        },

        // Testimonials reference block
        {
          slug: 'testimonialsBlock',
          labels: { singular: 'Testimonials Section', plural: 'Testimonials Sections' },
          fields: [
            { name: 'eyebrow', type: 'text', label: 'Eyebrow / Badge', defaultValue: 'Testimonials' },
            { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Their words,\ntheir journey.' },
            { name: 'subheading', type: 'textarea', label: 'Subheading / Description', defaultValue: 'Patients who travelled for treatment, in their own words' },
            { name: 'showFeaturedOnly', type: 'checkbox', label: 'Show Featured Testimonials Only', defaultValue: false },
          ],
        },

        // About / Why Atidi block (Section 10 on Homepage)
        {
          slug: 'aboutAtidiBlock',
          labels: { singular: 'About Atidi Section', plural: 'About Atidi Sections' },
          fields: [
            {
              name: 'eyebrow',
              type: 'text',
              label: 'Eyebrow / Badge',
              defaultValue: 'About Atidi',
            },
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              defaultValue: 'Built for NRIs. Open to everyone.',
            },
            {
              name: 'paragraph1',
              type: 'textarea',
              label: 'First Paragraph',
              defaultValue:
                'Atidi started with one goal: make trusted, high-quality dental care in India simple for NRIs. We soon saw that patients across India face the same problems: knowing which clinic to trust, getting clear prices and getting consistent quality.',
            },
            {
              name: 'paragraph2',
              type: 'textarea',
              label: 'Second Paragraph',
              defaultValue:
                'So Atidi was built to close those gaps for everyone. We bring together vetted clinics, transparent pricing and organised digital records, and for NRIs we add one more thing: follow-up care in the USA. Whether you live in India or fly in from New Jersey, you get the same standard of care.',
            },
            {
              name: 'pillars',
              type: 'array',
              label: 'Key Pillars / Bullet Points',
              labels: { singular: 'Pillar', plural: 'Pillars' },
              fields: [
                { name: 'text', type: 'text', label: 'Pillar Text', required: true },
              ],
            },
            {
              name: 'images',
              type: 'array',
              label: 'Section Images (Why Atidi Gallery)',
              labels: { singular: 'Image', plural: 'Images' },
              maxRows: 4,
              admin: {
                description:
                  'Upload 1 to 4 images to display in a responsive gallery inside the About / Why Atidi section.',
              },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                  required: true,
                },
                {
                  name: 'alt',
                  type: 'text',
                  label: 'Alt Text',
                  defaultValue: 'Atidi NRI Care',
                },
                {
                  name: 'caption',
                  type: 'text',
                  label: 'Optional Caption',
                },
              ],
            },
          ],
        },

        // FAQ reference block
        {
          slug: 'faqBlock',
          labels: { singular: 'FAQ Section', plural: 'FAQ Sections' },
          fields: [
            { name: 'eyebrow', type: 'text', label: 'Eyebrow / Badge', defaultValue: 'FAQ' },
            { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Questions,\nanswered.' },
            { name: 'subheading', type: 'textarea', label: 'Subheading', defaultValue: 'Everything you need to know about your dental journey with us' },
            {
              type: 'row',
              fields: [
                {
                  name: 'bannerLine1',
                  type: 'text',
                  label: 'Care Banner Line 1',
                  defaultValue: 'Every step,',
                },
                {
                  name: 'bannerLine2',
                  type: 'text',
                  label: 'Care Banner Line 2 (Emphasized)',
                  defaultValue: 'cared for.',
                },
              ],
            },
            {
              name: 'bannerSubtitle',
              type: 'textarea',
              label: 'Care Banner Description',
              defaultValue: 'From consultation to return, our Care Manager will coordinate your entire dental journey so you can focus on what matters.',
            },
            {
              name: 'faqs',
              type: 'relationship',
              relationTo: 'faqs',
              hasMany: true,
              admin: { description: 'Select specific FAQs, or leave empty to show all.' },
            },
          ],
        },

        // CTA block
        {
          slug: 'ctaBlock',
          labels: { singular: 'Call to Action', plural: 'Call to Actions' },
          fields: [
            { name: 'eyebrow', type: 'text', label: 'Eyebrow / Badge', defaultValue: 'Start Your Journey' },
            { name: 'heading', type: 'text', required: true, defaultValue: 'Ready to start your dental journey?' },
            { name: 'subheading', type: 'textarea' },
            {
              name: 'button',
              type: 'group',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'link', type: 'text', required: true },
              ],
            },
            {
              name: 'style',
              type: 'select',
              defaultValue: 'premium',
              options: [
                { label: 'Standard', value: 'standard' },
                { label: 'Premium (with mockup)', value: 'premium' },
              ],
            },
            {
              name: 'screens',
              type: 'array',
              label: 'App Screenshots / Mockups',
              labels: {
                singular: 'App Screen',
                plural: 'App Screens',
              },
              admin: {
                condition: (_, siblingData) => siblingData?.style === 'premium',
                description: 'Screenshots displayed on the rotating phone mockup when Style is Premium.',
              },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Screen Image (Upload)',
                  admin: {
                    description: 'Upload screenshot from your device or choose from Media Library',
                  },
                },
                {
                  name: 'imageUrl',
                  type: 'text',
                  label: 'Image URL / Local Path (Fallback)',
                  admin: {
                    description: 'Direct URL or path like /appimage1.jpeg if not uploading to media',
                  },
                },
                {
                  name: 'label',
                  type: 'text',
                  label: 'Screen Label / Step',
                  defaultValue: '01',
                  admin: {
                    description: 'Short indicator label (e.g. 01, 02, or Reports, Booking)',
                  },
                },
                {
                  name: 'caption',
                  type: 'text',
                  label: 'Caption / Alt Text',
                },
              ],
            },
          ],
        },

        // Legal content block (for privacy/terms)
        {
          slug: 'legalContent',
          labels: { singular: 'Legal Content', plural: 'Legal Content Blocks' },
          fields: [
            {
              name: 'sections',
              type: 'array',
              fields: [
                { name: 'icon', type: 'text', admin: { description: 'Lucide icon name' } },
                { name: 'title', type: 'text', required: true },
                {
                  name: 'items',
                  type: 'array',
                  fields: [
                    { name: 'heading', type: 'text', required: true },
                    { name: 'content', type: 'richText', required: true },
                  ],
                },
              ],
            },
          ],
        },

        // Consultation & Free Estimate Form block (/consultation page)
        {
          slug: 'consultationFormBlock',
          labels: { singular: 'Consultation Form Section', plural: 'Consultation Form Sections' },
          fields: [
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              label: 'Brand Logo (Optional)',
              admin: {
                description: 'Leave empty to use the default Atidi NRI Care logo.',
              },
            },
            {
              name: 'eyebrow',
              type: 'text',
              label: 'Eyebrow',
              defaultValue: 'Free Teleconsultation',
            },
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              defaultValue: 'Book your free dental consultation.',
            },
            {
              name: 'subtitle',
              type: 'textarea',
              label: 'Subtitle / Description',
              defaultValue:
                'Share a few details about your dental concern. Our care coordinator will reach out with a clear plan, specialist options, and written cost estimate.',
            },
            {
              name: 'perks',
              type: 'array',
              label: 'Highlights / Bullet Points',
              labels: { singular: 'Highlight', plural: 'Highlights' },
              fields: [
                { name: 'text', type: 'text', label: 'Text', required: true },
              ],
            },
            {
              name: 'phoneLabel',
              type: 'text',
              label: 'Direct Contact Label',
              defaultValue: 'Need immediate help? Call or WhatsApp',
            },
            {
              name: 'phoneNumber',
              type: 'text',
              label: 'Display Phone Number',
              defaultValue: '+91 90309 91859',
            },
            {
              name: 'whatsappNumber',
              type: 'text',
              label: 'WhatsApp Number (digits only with country code)',
              defaultValue: '919030991859',
            },
            {
              name: 'nameLabel',
              type: 'text',
              label: 'Name Field Label',
              defaultValue: 'Name',
            },
            {
              name: 'namePlaceholder',
              type: 'text',
              label: 'Name Field Placeholder',
              defaultValue: 'Enter your full name',
            },
            {
              name: 'emailLabel',
              type: 'text',
              label: 'Email Field Label',
              defaultValue: 'Email',
            },
            {
              name: 'emailPlaceholder',
              type: 'text',
              label: 'Email Field Placeholder',
              defaultValue: 'e.g. name@example.com',
            },
            {
              name: 'locationLabel',
              type: 'text',
              label: 'Location Field Label',
              defaultValue: 'Location',
            },
            {
              name: 'locationPlaceholder',
              type: 'text',
              label: 'Location Field Placeholder',
              defaultValue: 'e.g. New Jersey, USA or Hyderabad, India',
            },
            {
              name: 'phoneFieldLabel',
              type: 'text',
              label: 'Phone Field Label',
              defaultValue: 'Phone Number',
            },
            {
              name: 'phonePlaceholder',
              type: 'text',
              label: 'Phone Field Placeholder',
              defaultValue: 'e.g. +1 (555) 123-4567 or +91 98765 43210',
            },
            {
              name: 'issueLabel',
              type: 'text',
              label: 'Issue Field Label',
              defaultValue: 'What is the issue?',
            },
            {
              name: 'issuePlaceholder',
              type: 'text',
              label: 'Issue Field Placeholder',
              defaultValue:
                'Describe your dental issue or treatment needed (e.g. dental implants, root canal, veneers, aligners...)',
            },
            {
              name: 'submitLabel',
              type: 'text',
              label: 'Submit Button Label',
              defaultValue: 'Book Free Consultation',
            },
            {
              name: 'privacyNote',
              type: 'text',
              label: 'Privacy Note',
              defaultValue:
                'Your information is kept confidential and used only to coordinate your dental care.',
            },
            {
              name: 'successTitle',
              type: 'text',
              label: 'Thank You Heading',
              defaultValue: 'Thank you, {name}!',
              admin: {
                description: 'Shown after form submission. Use {name} to insert the submitted name.',
              },
            },
            {
              name: 'successMessage',
              type: 'textarea',
              label: 'Thank You Message',
              defaultValue:
                "We've received your free consultation request. Our Atidi care coordinator will contact you shortly on {phone}.",
              admin: {
                description:
                  'Shown after form submission. Optional placeholders: {name}, {phone}, {email}.',
              },
            },
            {
              name: 'successButtonLabel',
              type: 'text',
              label: 'Thank You Button Label',
              defaultValue: 'Submit Another Request',
            },
          ],
        },
      ],
    },
  ],
  authorship: false,
}
