import HomeV2 from '@/components/home-v2/home-v2'
import { HOME_V2_FAQS } from '@/components/home-v2/data'
import ShellV2 from '@/components/home-v2/shell-v2'
import { getRegion, regionPlans } from '@/lib/pricing'
import { jsonLdScript, marketHreflang, pageMetadata } from '@/lib/seo'
import {
  APP_ORIGIN,
  AUTHOR_ID,
  CONTACT_EMAIL,
  FOUNDER_LINKEDIN,
  FOUNDER_NAME,
  FOUNDING_YEAR,
  KNOWS_ABOUT,
  LEGAL_NAME,
  ORG_CITY,
  ORG_COUNTRY_CODE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_LINKS,
  TEAM_SIZE,
} from '@/lib/site'

export const metadata = pageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: '/',
  absoluteTitle: true,
  languages: marketHreflang,
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: LEGAL_NAME,
      alternateName: ['YourPulse', 'Pulse Hub', 'PulseHub Accommodation Management Software'],
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      logo: `${SITE_URL}/logo.png`,
      description: SITE_DESCRIPTION,
      foundingDate: FOUNDING_YEAR,
      founder: {
        '@type': 'Person',
        '@id': AUTHOR_ID,
        name: FOUNDER_NAME,
        url: FOUNDER_LINKEDIN,
        sameAs: [FOUNDER_LINKEDIN],
      },
      numberOfEmployees: { '@type': 'QuantitativeValue', value: TEAM_SIZE },
      address: {
        '@type': 'PostalAddress',
        addressLocality: ORG_CITY,
        addressCountry: ORG_COUNTRY_CODE,
      },
      areaServed: { '@type': 'Place', name: 'Worldwide' },
      knowsAbout: KNOWS_ABOUT,
      sameAs: SOCIAL_LINKS,
      contactPoint: {
        '@type': 'ContactPoint',
        email: CONTACT_EMAIL,
        contactType: 'customer support',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: 'YourPulse',
      url: `${SITE_URL}/`,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#software`,
      name: SITE_NAME,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: SITE_DESCRIPTION,
      url: `${APP_ORIGIN}/`,
      image: `${SITE_URL}/opengraph-image.png`,
      provider: { '@id': `${SITE_URL}/#organization` },
      offers: regionPlans(getRegion('gb')).flatMap((plan) => [
        {
          '@type': 'Offer',
          name: `${plan.name} Monthly`,
          price: String(plan.monthly),
          priceCurrency: 'GBP',
          url: `${SITE_URL}/pricing`,
        },
        {
          '@type': 'Offer',
          name: `${plan.name} Annual`,
          price: String(plan.annual),
          priceCurrency: 'GBP',
          url: `${SITE_URL}/pricing`,
        },
      ]),
    },
    {
      '@type': 'FAQPage',
      mainEntity: HOME_V2_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
}

export default function Page() {
  return (
    <ShellV2>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <HomeV2 />
    </ShellV2>
  )
}
