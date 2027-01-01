import { Check } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { CardGrid } from '@/components/card-grid'
import { ProductScreenshot, PhoneShot } from '@/components/feature-showcase'
import { featureGroups } from '@/components/features'
import { PageHero } from '@/components/page-hero'
import { ProductVideo } from '@/components/product-video'
import { PublicWebsiteSection } from '@/components/public-website-section'
import SiteShell from '@/components/site-shell'
import { jsonLdScript, pageMetadata } from '@/lib/seo'
import { routes } from '@/lib/navigation'
import { screenshots, ukScreenshots } from '@/lib/screenshots'
import { SITE_URL } from '@/lib/site'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

export const metadata = pageMetadata({
  title: 'Accommodation Management Features',
  description:
    'Explore PulseHub features for property, room, resident, rent, occupancy, maintenance, utilities and multi-property management.',
  path: routes.features,
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Accommodation Management Features',
      url: `${SITE_URL}${routes.features}`,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Features', item: `${SITE_URL}${routes.features}` },
      ],
    },
  ],
}

const screenshotSizes = '(max-width: 1152px) calc(100vw - 2rem), 1152px'

const groupVisuals: Record<string, ReactNode> = {
  residents: (
    <div className="space-y-6 sm:space-y-10">
      <ProductScreenshot
        src={screenshots.residents.src}
        alt={screenshots.residents.alt}
        width={screenshots.residents.width}
        height={screenshots.residents.height}
        sizes={screenshotSizes}
      />
      <div id="member-timeline" className="scroll-mt-24">
        <h3 className="text-xl font-bold sm:text-2xl">Member Timeline</h3>
        <p className="mt-2 mb-4 max-w-3xl text-base leading-relaxed text-foreground/70 sm:mb-5 sm:text-lg">
          A member’s history: admissions, room changes, charges, payments, deposits and complaints. Not the rent-collection screen.
        </p>
        <ProductVideo
          src="/videos/member-ledger.mp4"
          width={2026}
          height={1080}
          ariaLabel="PulseHub member timeline showing admissions, room changes, charges, payments, deposits, complaints and other member records"
        />
        <p className="sr-only">
          A short product recording of the PulseHub member timeline. It shows a complete record of member activity, including admissions, room changes, charges, payments, deposits and complaints, looping silently without playback controls.
        </p>
      </div>
    </div>
  ),
  payments: (
    <ProductScreenshot
      src={screenshots.payments.src}
      alt={screenshots.payments.alt}
      width={screenshots.payments.width}
      height={screenshots.payments.height}
      sizes={screenshotSizes}
    />
  ),
  operations: (
    <div>
      <ProductScreenshot
        src={screenshots.complaints.src}
        alt={screenshots.complaints.alt}
        width={screenshots.complaints.width}
        height={screenshots.complaints.height}
        sizes={screenshotSizes}
      />
      <p className="mt-3 text-sm leading-relaxed text-foreground/60 sm:text-base">
        The complaints screen includes QR-based submission for resident issues.
      </p>
    </div>
  ),
  portfolio: (
    <div>
      <ProductVideo
        src="/videos/property-switcher.mp4"
        width={3024}
        height={1576}
        ariaLabel="PulseHub property switcher: changing the selected property in the dashboard header and reviewing the All Properties portfolio view"
      />
      <p className="sr-only">
        A short product recording of the PulseHub property switcher. It shows changing the selected property from the dashboard header, then opening All Properties to compare occupancy, collections, costs and profit.
      </p>
    </div>
  ),
}

export default function FeaturesPage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PageHero
        split
        eyebrow="The platform"
        heading="Every accommodation management feature, in one platform"
        text="Rooms, residents, rent, maintenance, accounts and multiple properties, plus a WhatsApp AI receptionist, for HMO, student, co-living and hostel operators."
        visual={
          <figure className="relative m-0 min-w-0 pb-10 pr-2 sm:pb-12">
            <ProductScreenshot
              src={ukScreenshots.dashboard.src}
              alt={ukScreenshots.dashboard.alt}
              width={ukScreenshots.dashboard.width}
              height={ukScreenshots.dashboard.height}
              priority
              label="Portfolio · collections, occupancy & profit"
              sizes="(max-width: 1023px) calc(100vw - 2rem), 40rem"
            />
            <PhoneShot
              src={ukScreenshots.mobileDashboard.src}
              alt={ukScreenshots.mobileDashboard.alt}
              width={ukScreenshots.mobileDashboard.width}
              height={ukScreenshots.mobileDashboard.height}
              priority
              className="absolute -bottom-2 right-0 w-[40%] max-w-[11.5rem] sm:-bottom-4"
              sizes="(max-width: 1023px) 36vw, 11.5rem"
            />
            <figcaption className="absolute bottom-0 left-0 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
              The same dashboard, desktop and phone
            </figcaption>
          </figure>
        }
      />

      <section aria-label="What is in the platform" className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Seven connected modules, one login
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {featureGroups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="flex h-full items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3.5 text-sm font-semibold leading-snug shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{group.heading}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {featureGroups.map((group, index) => {
        const visual = groupVisuals[group.id]
        return (
          <section
            key={group.id}
            id={group.id}
            className={cn('scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8', index % 2 === 1 && 'bg-muted/40')}
          >
            <div className="mx-auto max-w-7xl">
              <div className="mb-7 max-w-3xl sm:mb-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-[1.08] tracking-tight">{group.heading}</h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">{group.subtitle}</p>
              </div>
              <CardGrid items={group.items} columns={group.columns} size="comfortable" />
              {visual ? <div className="mx-auto mt-8 max-w-6xl min-w-0">{visual}</div> : null}
            </div>
          </section>
        )
      })}
      <div className="border-t border-border">
        <PublicWebsiteSection
          lead="PulseHub gives each property a public page where people can browse rooms, beds, rent and amenities, then join the waitlist or message you directly. It stays in sync with your live occupancy, so what people see is always current."
          features={[
            'Live room and bed availability',
            'Rent shown in your local currency',
            'Amenities like WiFi, laundry, gym and security',
            'Packages and menu',
            'Join-waitlist enquiries in your dashboard',
            'One-tap WhatsApp or direct enquiries',
          ]}
          screenshot={screenshots.website}
        />
      </div>
      <CtaBand
        heading="Use these tools with your properties"
        text="Start a 14-day free trial with no card required, or book a walkthrough of rooms, residents, rent and daily operations."
      />
    </SiteShell>
  )
}
