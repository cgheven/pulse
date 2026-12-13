import { CtaBand } from '@/components/cta-band'
import { CardGrid } from '@/components/card-grid'
import { DemoSection } from '@/components/demo-section'
import { FaqList } from '@/components/faq-list'
import { PageHero } from '@/components/page-hero'
import { SolutionPageView } from '@/components/solution-page-view'
import SiteShell from '@/components/site-shell'
import { jsonLdScript } from '@/lib/seo'
import { routes } from '@/lib/navigation'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export function SolutionPage({
  path,
  title,
  eyebrow,
  heading,
  text,
  supporting,
  heroVisual,
  problemHeading,
  problem,
  outcomesHeading = 'One platform for the daily work of running your site',
  outcomes,
  faqs,
  ctaHeading,
  ctaText,
  relatedGuide,
  sections,
  demo,
}: {
  path: string
  title: string
  eyebrow?: string
  heading: string
  text: string
  supporting?: string
  heroVisual?: ReactNode
  problemHeading: string
  problem: string
  outcomesHeading?: string
  outcomes: { icon?: LucideIcon; title: string; description: string }[]
  faqs: { question: string; answer: string }[]
  ctaHeading: string
  ctaText: string
  /** Optional related blog guide surfaced below the FAQ. */
  relatedGuide?: { href: string; label: string }
  /** Optional extra content rendered between the outcomes and the FAQ. */
  sections?: ReactNode
  /**
   * Optional feature-specific demo video. When set, the shared DemoSection
   * shows this video (instead of the general product demo) and a VideoObject
   * is added to the page schema.
   */
  demo?: {
    videoId: string
    videoTitle: string
    heading?: string
    subtitle?: string
    /** VideoObject schema fields. */
    name: string
    description: string
    uploadDate: string
  }
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: title,
        url: `${SITE_URL}${path}`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}${path}#software`,
        name: SITE_NAME,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: `${SITE_URL}${path}`,
        description: text,
        publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: title, item: `${SITE_URL}${path}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      ...(demo
        ? [
            {
              '@type': 'VideoObject',
              name: demo.name,
              description: demo.description,
              thumbnailUrl: [`https://i.ytimg.com/vi/${demo.videoId}/hqdefault.jpg`],
              uploadDate: demo.uploadDate,
              contentUrl: `https://www.youtube.com/watch?v=${demo.videoId}`,
              embedUrl: `https://www.youtube.com/embed/${demo.videoId}`,
              publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
            },
          ]
        : []),
    ],
  }

  return (
    <SiteShell>
      <SolutionPageView path={path} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PageHero
        eyebrow={eyebrow}
        heading={heading}
        text={text}
        supporting={supporting}
        visual={heroVisual}
        split={Boolean(heroVisual)}
        secondaryCta="watch"
      />

      {demo ? (
        <DemoSection
          heading={demo.heading ?? 'See PulseHub in Action'}
          subtitle={demo.subtitle ?? undefined}
          videoId={demo.videoId}
          videoTitle={demo.videoTitle}
        />
      ) : (
        <DemoSection />
      )}

      <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-3xl border-l-2 border-primary pl-6 sm:pl-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">The problem</p>
          <h2 className="mt-3 font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-medium leading-[1.1] tracking-tight">
            {problemHeading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{problem}</p>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">How PulseHub helps</p>
          <h2 className="mb-8 max-w-3xl font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium leading-[1.1] tracking-tight">
            {outcomesHeading}
          </h2>
          <CardGrid items={outcomes} columns="two" size="comfortable" />
        </div>
      </section>

      {sections}

      <section className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center font-mono text-sm text-muted-foreground">
          <p>
            Next:{' '}
            <a href={routes.features} className="text-primary hover:underline">
              explore the platform
            </a>
            {' · '}
            <a href={routes.pricing} className="text-primary hover:underline">
              view pricing
            </a>
            {' · '}
            <a href={routes.contact} className="text-primary hover:underline">
              contact the team
            </a>
          </p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium leading-[1.1] tracking-tight">
            Frequently asked questions
          </h2>
          <FaqList items={faqs} />
          {relatedGuide ? (
            <p className="mt-8 text-center text-base text-muted-foreground">
              Related reading:{' '}
              <a href={relatedGuide.href} className="font-medium text-primary hover:underline">
                {relatedGuide.label}
              </a>
            </p>
          ) : null}
        </div>
      </section>

      <CtaBand heading={ctaHeading} text={ctaText} />
    </SiteShell>
  )
}
