import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { BookDemoForm } from '@/components/book-demo-form'
import SiteShell from '@/components/site-shell'
import { routes } from '@/lib/navigation'
import { jsonLdScript, pageMetadata } from '@/lib/seo'
import { AUTHOR_IMAGE_PATH, FOUNDER_LINKEDIN, FOUNDER_NAME, SITE_URL } from '@/lib/site'

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export const metadata = pageMetadata({
  title: 'Book a Demo',
  description:
    'Book a 15-minute PulseHub walkthrough. See how it handles enquiries, rooms, residents, rent and payments for your accommodation. No card required.',
  path: routes.bookDemo,
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Book a PulseHub demo',
      url: `${SITE_URL}${routes.bookDemo}`,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Book a demo', item: `${SITE_URL}${routes.bookDemo}` },
      ],
    },
  ],
}

const expectations = [
  'See the WhatsApp AI receptionist reply to enquiries 24/7 with prices and availability',
  'A live walkthrough built around your own rooms, residents and rent setup',
  'Straight answers on pricing and getting started',
  'No obligation, and no card required',
]

// Real, user-provided proof points shown in the stats bar.
const STATS = [
  { value: '60+', label: 'Properties signed up' },
  { value: '1,500+', label: 'Beds managed' },
  { value: '10,000+', label: 'Users' },
  { value: '< 5 sec', label: 'AI WhatsApp reply' },
]

// Founder shown for trust.
const FOUNDER = {
  name: FOUNDER_NAME,
  title: 'Founder',
  photo: AUTHOR_IMAGE_PATH,
  linkedin: FOUNDER_LINKEDIN,
}

export default function BookDemoPage() {
  return (
    <SiteShell focus>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <section className="px-4 pb-16 pt-16 sm:px-6 sm:pt-28 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Top: intro on the left, booking form on the right. */}
          <div className="grid gap-5 sm:gap-10 lg:grid-cols-2 lg:items-center lg:gap-x-16">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Book a demo</p>
              <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.25rem)] font-medium leading-[1.06] tracking-tight sm:mt-4">
                See PulseHub with your properties in mind
              </h1>
              {/* Short on phones so the whole form fits one screen; full copy from md up. */}
              <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg md:hidden">
                15-min walkthrough for hostels, dorms, guesthouses, boarding houses &amp; HMOs.
              </p>
              <p className="mt-5 hidden text-lg leading-relaxed text-muted-foreground md:block">
                In 15 minutes, we&rsquo;ll show you how PulseHub automates enquiries, rooms, rent, and payments
                for hostels, dorms, guesthouses, boarding houses, and HMOs like yours.
              </p>
            </div>

            <div className="min-w-0">
              <div className="rounded-2xl border border-border bg-muted/30 p-4 sm:p-7">
                <BookDemoForm />
              </div>
            </div>
          </div>

          {/* Social proof stats, right under the hero. */}
          <dl className="mt-10 grid grid-cols-2 gap-6 rounded-2xl border border-border bg-muted/30 px-6 py-6 sm:mt-12 sm:grid-cols-4 sm:gap-4 sm:px-8 sm:py-7">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col text-center">
                <dd className="order-1 font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </dd>
                <dt className="order-2 mt-1 text-xs uppercase tracking-wide text-muted-foreground sm:text-[13px]">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>

          {/* Proof band: what they get + who they meet on the left, a large, readable
              desktop product screenshot on the right. */}
          <div className="mt-14 grid gap-10 border-t border-border pt-10 md:grid-cols-[35fr_65fr] md:items-start md:gap-12 lg:mt-16">
            {/* Left (~35%): what you'll see + your host, stacked */}
            <div className="min-w-0 space-y-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">What you will see</p>
                <ul className="mt-5 space-y-3.5">
                  {expectations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] leading-snug text-foreground/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Your host</p>
                <div className="mt-5 flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-1 ring-border sm:h-[4.5rem] sm:w-[4.5rem]">
                    <Image src={FOUNDER.photo} alt={FOUNDER.name} fill sizes="72px" className="object-cover object-top" />
                  </div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 font-medium text-foreground">
                      {FOUNDER.name}
                      <Link
                        href={FOUNDER.linkedin}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        aria-label={`${FOUNDER.name} on LinkedIn`}
                        className="text-muted-foreground transition-colors hover:text-[#0a66c2]"
                      >
                        <LinkedInIcon className="h-4 w-4" />
                      </Link>
                    </p>
                    <p className="text-sm text-muted-foreground">{FOUNDER.title}, PulseHub</p>
                  </div>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  You will meet the person who builds PulseHub, not a sales rep reading a script.
                </p>
              </div>
            </div>

            {/* Right (~65%): the real desktop dashboard, large and readable */}
            <figure className="min-w-0">
              <div className="overflow-hidden rounded-xl border border-border bg-[#0b0f17] shadow-[0_30px_60px_-24px_rgb(11_31_75/0.6)] ring-1 ring-foreground/10">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src="/screenshots/booking-dashboard-desktop.png"
                    alt="The PulseHub dashboard, showing net profit, rent collected, outstanding balances, active residents and a revenue versus expenses chart"
                    fill
                    sizes="(min-width: 768px) 62vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Profit, rent collected, outstanding balances and costs for every property, at a glance.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
