import Image from 'next/image'
import SiteShell from '@/components/site-shell'
import { CtaBand } from '@/components/cta-band'
import { jsonLdScript, pageMetadata } from '@/lib/seo'
import { routes } from '@/lib/navigation'
import {
  AUTHOR_ID,
  AUTHOR_IMAGE_PATH,
  FOUNDER_LINKEDIN,
  FOUNDER_NAME,
  KNOWS_ABOUT,
  LEGAL_NAME,
  ORG_CITY,
  ORG_COUNTRY,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site'

export const metadata = pageMetadata({
  title: 'About PulseHub | Accommodation Management Software',
  description: 'PulseHub builds practical software that helps accommodation operators manage properties, rooms, residents, payments and daily operations.',
  path: routes.about,
  absoluteTitle: true,
})

const founderBio = `${FOUNDER_NAME} is the founder of ${SITE_NAME}. He builds practical accommodation management software for HMO, student, co-living, hostel and paying-guest operators, focused on bringing rooms, residents, rent and daily operations into one connected platform.`

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${SITE_URL}${routes.about}#aboutpage`,
      name: 'About PulseHub',
      url: `${SITE_URL}${routes.about}`,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'Person',
      '@id': AUTHOR_ID,
      name: FOUNDER_NAME,
      givenName: 'Musab',
      familyName: 'Khan',
      url: `${SITE_URL}${routes.about}`,
      image: `${SITE_URL}${AUTHOR_IMAGE_PATH}`,
      jobTitle: 'Founder',
      description: founderBio,
      sameAs: [FOUNDER_LINKEDIN],
      knowsAbout: KNOWS_ABOUT,
      worksFor: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export default function AboutPage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <section className="mx-auto max-w-3xl px-4 pb-10 pt-24 sm:px-6 sm:pt-28">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-primary">About PulseHub</p>
        <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.06] tracking-tight">
          Practical software for better accommodation operations
        </h1>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            PulseHub helps accommodation operators bring property, room, resident, payment and operational information together in one connected platform. Our goal is to reduce administrative work and make everyday accommodation management clearer and easier.
          </p>
          <p>
            Operators often start with spreadsheets, messaging threads and disconnected records. PulseHub gives teams one place to organise rooms and occupancy, keep resident information up to date, track rent and payments, record maintenance, and review how each property is performing.
          </p>
          <p>
            PulseHub is designed for HMO operators, co-living businesses, student accommodation providers and other room-based accommodation operators who need practical software rather than a generic property system.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-muted/30 p-6 sm:p-8">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-primary">Who builds PulseHub</p>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <Image
              src={AUTHOR_IMAGE_PATH}
              alt={`${FOUNDER_NAME}, founder of ${SITE_NAME}`}
              width={96}
              height={96}
              className="h-24 w-24 shrink-0 rounded-full object-cover object-[center_15%]"
            />
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-lg font-semibold text-foreground">{FOUNDER_NAME}</span>
                <span className="text-sm text-muted-foreground">Founder</span>
              </div>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{founderBio}</p>
              <a
                href={FOUNDER_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center text-sm font-medium text-primary hover:underline"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
          {SITE_NAME} is operated by {LEGAL_NAME}, based in {ORG_CITY}, {ORG_COUNTRY}.
        </p>
      </section>
      <CtaBand
        heading="See PulseHub in your workflow"
        text="Start a free trial, or contact the team if you would like a demonstration."
      />
    </SiteShell>
  )
}
