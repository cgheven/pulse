import { AskPulseSection } from '@/components/ask-pulse'
import Cta from '@/components/cta'
import { DemoSection } from '@/components/demo-section'
import Hero from '@/components/hero'
import HomeFaq, { homeFaqs } from '@/components/home-faq'
import MemberLedgerShowcase from '@/components/member-ledger-showcase'
import Portfolio from '@/components/portfolio'
import PricingGrid from '@/components/pricing-grid'
import { RegionSuggestion } from '@/components/region-suggestion'
import SiteShell from '@/components/site-shell'
import { ThreePillars, TwoWaysToStart } from '@/components/three-pillars'
import UseCases from '@/components/use-cases'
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
      mainEntity: homeFaqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
}

export default function Page() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <Hero />
      <ThreePillars />
      <DemoSection />
      <UseCases />
      <MemberLedgerShowcase />
      <AskPulseSection />
      <Portfolio />
      <PricingGrid
        heading="Pricing that grows with your portfolio"
        subtitle="Two ways to buy: the AI Receptionist on its own, or the full PMS with it built in. Free trial, no card required. Annual billing saves 2 months."
        geoAware
      />
      <TwoWaysToStart />
      <HomeFaq />
      <Cta />
      <RegionSuggestion />
    </SiteShell>
  )
}
