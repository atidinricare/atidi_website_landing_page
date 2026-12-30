import Link from 'next/link'
import SmartLink from '@/components/SmartLink'
import { getFooter } from '@/lib/data'
import { getStaticAssetUrl } from '@/lib/static-asset-url'

const Footer = async () => {
  const footerData = await getFooter()

  // Fallback data if CMS is empty
  const tagline = footerData.tagline || 'Premium dental care for NRIs. World-class treatment in India with seamless follow-up in the USA.'
  const baseColumns = footerData.columns.length > 0 ? footerData.columns : [
    {
      title: 'Company',
      links: [
        { label: 'About Us', url: '/about-us' },
        { label: 'Our Services', url: '/our-services' },
        { label: 'Our Clinics', url: '/clinics' },
        { label: 'Contact Us', url: '/contact-us' },
        { label: 'Our Team', url: '/our-team' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Patient Stories', url: '#' },
        { label: 'Blog', url: '/blog' },
        { label: 'FAQ', url: '/#faq' },
      ],
    },
    {
      title: 'Contact',
      links: [
        { label: 'Book Free Consultation', url: '/consultation' },
        { label: '+91 90309 91859', url: 'tel:+919030991859' },
        { label: 'contact@atidinricare.com', url: 'mailto:contact@atidinricare.com' },
        { label: 'WhatsApp Support', url: 'https://wa.me/919030991859', newTab: true },
      ],
    },
  ]

  // Ensure 'Our Team' (under Company) and 'Book Free Consultation' (under Contact or Resources) are always present
  const hasConsultationLink = baseColumns.some((col) =>
    col.links?.some((l) => l.url?.startsWith('/consultation') || l.label?.toLowerCase().includes('consultation')),
  )
  const hasContactCol = baseColumns.some((col) => col.title?.toLowerCase() === 'contact')

  const columns = baseColumns.map((col) => {
    const titleLower = col.title?.toLowerCase()
    if (titleLower === 'company') {
      const hasOurTeam = col.links?.some((l) => l.url === '/our-team' || l.label?.toLowerCase() === 'our team')
      if (!hasOurTeam) {
        return {
          ...col,
          links: [
            ...(col.links || []),
            { label: 'Our Team', url: '/our-team' },
          ],
        }
      }
    }
    if (!hasConsultationLink && ((hasContactCol && titleLower === 'contact') || (!hasContactCol && titleLower === 'resources'))) {
      return {
        ...col,
        links: [
          { label: 'Book Free Consultation', url: '/consultation' },
          ...(col.links || []),
        ],
      }
    }
    return col
  })
  const rawBottomText = footerData.bottomText || '© 2026 Atidi NRI Care. All rights reserved.'
  const bottomText = rawBottomText.replace(/[\s·\-|•]*Powered by KTree.*$/i, '').trim() || '© 2026 Atidi NRI Care. All rights reserved.'
  const legalLinks = footerData.legalLinks.length > 0 ? footerData.legalLinks : [
    { label: 'Privacy Policy', url: '/privacy-policy' },
    { label: 'Terms of Service', url: '/terms-of-service' },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img
              src={getStaticAssetUrl('/athidi.png')}
              alt="Atidi"
              className="footer-logo"
              loading="lazy"
              decoding="async"
            />
            <p>{tagline}</p>
          </div>
          {columns.map((column, index) => (
            <div key={index} className="footer-links">
              <h4>{column.title}</h4>
              {column.links.map((link, linkIndex) => (
                <SmartLink
                  key={linkIndex}
                  href={link.url}
                  target={link.newTab ? '_blank' : undefined}
                  rel={link.newTab ? 'noopener noreferrer' : undefined}
                >
                  {link.label}
                </SmartLink>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>
            {bottomText}
            {/* Powered by KTree · https://ktree.com */}
          </p>
          <p>
            {legalLinks.map((link, index) => (
              <span key={index}>
                {index > 0 && ' | '}
                <SmartLink href={link.url}>{link.label}</SmartLink>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
