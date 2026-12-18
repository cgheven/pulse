import type { ReactNode } from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { DemoSection } from '@/components/demo-section'
import { FaqList } from '@/components/faq-list'
import { ProductScreenshot } from '@/components/feature-showcase'
import { PageHero } from '@/components/page-hero'
import PricingGrid from '@/components/pricing-grid'
import { PublicWebsiteSection } from '@/components/public-website-section'
import SiteShell from '@/components/site-shell'
import { routes } from '@/lib/navigation'
import { screenshots } from '@/lib/screenshots'
import { jsonLdScript, pageMetadata } from '@/lib/seo'
import { SITE_NAME, SITE_URL } from '@/lib/site'

const PATH = routes.guesthouse

export const metadata = pageMetadata({
  title: 'Guesthouse Management Software with AI Receptionist',
  description:
    'Guesthouse management software that answers and books guests 24/7 on WhatsApp, with one bill per guest and direct bookings. For guesthouses and small hotels.',
  path: PATH,
})

const capabilities = [
  'Rooms let by the night or the stay',
  'AI Receptionist that answers guests 24/7',
  'One bill per guest for the room and extras',
  'Partial payments tracked as installments',
  'Deposits held and settled at check-out',
  'Direct bookings from your own page',
  'Housekeeping, complaints and maintenance',
  'Who has paid, and who still owes',
  'Automatic reminders for dues',
  'Expenses and profit per property',
]

const faqs = [
  {
    question: 'What is guesthouse management software?',
    answer:
      'It is software that runs the day-to-day of a guesthouse: taking bookings and enquiries, keeping rooms and occupancy correct, one bill per guest for the room and any extras, deposits held and settled at check-out, housekeeping and maintenance, and reporting, for a single guesthouse or a small group. PulseHub does all of this, and adds an AI Receptionist that answers and books guests on WhatsApp.',
  },
  {
    question: 'Can PulseHub answer and book guests automatically?',
    answer:
      'Yes. The AI Receptionist answers guest messages on WhatsApp around the clock, shares which rooms are free and your nightly rates, and sends a booking link so the guest can book themselves, with no staff time. You can read the conversation at any point and step in whenever you want to.',
  },
  {
    question: 'Is PulseHub a channel manager that syncs with Booking.com or Airbnb?',
    answer:
      'No, and we want to be clear about it. PulseHub runs your guesthouse operations and takes direct bookings through your own public page and WhatsApp; it does not distribute to or sync inventory with online travel agents such as Booking.com or Airbnb. Many small guesthouses keep a travel site alongside it and use PulseHub to run the rooms, billing and day-to-day, and to win direct bookings that carry no commission.',
  },
  {
    question: 'Can it bill by the night as well as for longer stays?',
    answer:
      'Yes. PulseHub bills a stay by the night or by the month, so short-stay guests and longer-staying guests can run on the same system, even in the same guesthouse, and occupancy and revenue stay correct whichever way a room is let.',
  },
  {
    question: 'Can PulseHub run a small hotel?',
    answer:
      'Yes, for a small or independent hotel that runs without a channel manager. If you take direct bookings and bookings over WhatsApp and the phone, rather than needing live inventory synced across the big travel sites, PulseHub covers the rooms, the front desk, billing, deposits, housekeeping and reporting. If your hotel depends on syncing inventory to OTAs, a dedicated channel manager is the better fit and PulseHub is not a replacement for it.',
  },
  {
    question: 'Does it handle deposits, housekeeping and maintenance?',
    answer:
      'Yes. Deposits are held against each guest and settled against the final bill at check-out. Housekeeping and maintenance jobs are logged and tracked to resolution, and guests can raise an issue by scanning a code rather than downloading an app.',
  },
  {
    question: 'Can I run more than one guesthouse?',
    answer:
      'Yes. Switch between guesthouses on one login, move a guest or a room between them, and see every property together in a portfolio view with occupancy, revenue and costs side by side. A manager can be given access to just their own property.',
  },
  {
    question: 'How much does it cost, and is there a free trial?',
    answer:
      'PulseHub uses property-based plans rather than per-room pricing, so your cost depends on how many guesthouses you run rather than how many rooms you have. Every feature on this page is included on every plan, and there is a 14-day free trial with no card required. See the plans above for current pricing in your local currency.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Guesthouse Management Software',
      url: `${SITE_URL}${PATH}`,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}${PATH}#software`,
      name: SITE_NAME,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: `${SITE_URL}${PATH}`,
      description:
        'Guesthouse management software: rooms let by the night or the stay, an AI Receptionist that books guests on WhatsApp, one bill per guest, direct bookings, housekeeping and portfolio reporting. For guesthouses and small hotels.',
      publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Guesthouse management software', item: `${SITE_URL}${PATH}` },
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
  ],
}

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-[clamp(1.6rem,3.6vw,2.5rem)] font-medium leading-tight tracking-tight">
      {children}
    </h2>
  )
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</p>
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
    >
      {children}
    </Link>
  )
}

type Shot = { src: string; width: number; height: number; alt: string }

function BigShot({ shot, label }: { shot: Shot; label: string }) {
  return (
    <div className="mx-auto mt-8 max-w-6xl">
      <ProductScreenshot
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        label={label}
        sizes="(max-width: 1151px) calc(100vw - 2rem), 1152px"
      />
    </div>
  )
}

function DocCard({ shot, alt, caption }: { shot: Shot; alt: string; caption: string }) {
  return (
    <figure className="mx-auto w-full max-w-[20rem]">
      <div className="rounded-xl border border-border bg-card p-3 shadow-sm">
        <ProductScreenshot
          src={shot.src}
          alt={alt}
          width={shot.width}
          height={shot.height}
          frame={false}
          sizes="(max-width: 640px) calc(100vw - 3.5rem), 20rem"
          className="rounded-lg"
        />
      </div>
      <figcaption className="mt-3 text-center font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}

export default function GuesthouseManagementSoftwarePage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        eyebrow="Guesthouse Management Software"
        heading="Guesthouse Management Software, Run From WhatsApp"
        text="Answer and book guests 24/7 on WhatsApp, keep one bill per guest for the room and extras, take direct bookings from your own page, and run housekeeping, deposits and reporting from one place."
        supporting="For guesthouses, B&Bs and small hotels that run without a channel manager."
        visual={
          <ProductScreenshot
            src={screenshots.dashboard.src}
            alt="PulseHub dashboard showing rooms, bookings, revenue and costs for a guesthouse"
            width={screenshots.dashboard.width}
            height={screenshots.dashboard.height}
            priority
            label="Dashboard · rooms, bookings, revenue & costs"
            sizes="(max-width: 1023px) calc(100vw - 2rem), 42rem"
          />
        }
        split
        secondaryCta="watch"
      />

      <DemoSection subtitle="See how PulseHub takes bookings, bills guests and runs the front desk across a guesthouse or a small group." />

      {/* AI Receptionist, the flagship for a small team */}
      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Bookings, answered for you</p>
            <H2>An AI Receptionist that books guests 24/7</H2>
            <Lead>
              A guesthouse rarely has a night desk. The AI Receptionist answers guest messages on WhatsApp at any hour,
              tells them which rooms are free and your nightly rates, and sends a booking link so they can book
              themselves, with no staff time. You see every conversation and can step in whenever you want. It is the
              fastest way to turn a late-night enquiry into a confirmed, commission-free booking.
            </Lead>
            <p className="mt-6 text-base">
              <A href={routes.aiReceptionist}>See how the AI Receptionist works</A>
            </p>
          </div>
          <DocCard
            shot={screenshots.aiReceptionistChat}
            alt={screenshots.aiReceptionistChat.alt}
            caption="A guest books on WhatsApp, start to finish"
          />
        </div>
      </section>

      {/* Rooms, by the night or the stay */}
      <section className="bg-muted/30 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Any length of stay</p>
          <H2>By the night or the whole stay, on one system</H2>
          <Lead>
            A guesthouse mixes short stays with longer ones: a couple in for the weekend, a contractor for a month. PulseHub
            bills a stay by the night or by the month, so both run on the same system, even in the same guesthouse, and
            occupancy and revenue stay correct whichever way a room is let. A room can never be double-booked.
          </Lead>
        </div>
        <BigShot
          shot={screenshots.dashboard}
          label="Dashboard · rooms, occupancy, revenue & costs"
        />
      </section>

      {/* One bill per guest */}
      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-14">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Billing</p>
            <h2 className="mt-4 font-display text-[clamp(1.6rem,3.6vw,2.5rem)] font-medium leading-tight tracking-tight">
              One bill per guest, for the room and the extras
            </h2>
            <Lead>
              Each guest gets one bill that gathers the room fee and any extras, meals, laundry and recurring charges, into
              a single balance. A part-payment is recorded as an installment with its own date and receipt, the real
              balance carries forward with no double-counting, and a numbered receipt is issued when it is paid.
            </Lead>
          </div>
          <DocCard
            shot={screenshots.invoice}
            alt="A PulseHub guest invoice showing a room fee and extras with the total amount due"
            caption="The room and the extras on one bill"
          />
        </div>
      </section>

      {/* Direct bookings from your own site */}
      <PublicWebsiteSection
        eyebrow="Direct bookings"
        heading="Take direct bookings from your own page"
        lead={
          <>
            Every guesthouse gets a public page showing its rooms, photos, prices and real-time availability, with an
            enquiry and booking form built in. It is for building your own direct, commission-free bookings, not a channel
            manager: PulseHub does not sync inventory to travel sites, so you can keep Booking.com or Airbnb alongside it
            and use PulseHub to run the rooms and billing.
          </>
        }
        features={[
          'Live room availability',
          'Photos, amenities and prices',
          'Built-in enquiry and booking form',
          'A web address for every guesthouse',
          'Structured data for search and AI',
          'Your own brand, not a marketplace',
        ]}
        screenshot={{
          src: screenshots.website.src,
          alt: 'A public PulseHub guesthouse website showing rooms with photos, prices, availability, amenities and a booking button',
          width: screenshots.website.width,
          height: screenshots.website.height,
        }}
        imageLabel="Your public page · live room availability"
      />

      {/* Payments and tracking */}
      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Payments</p>
          <H2>Know who has paid, and who still owes</H2>
          <Lead>
            See every guest's balance at a glance: paid, part-paid or outstanding, with each payment kept separately by
            date, method and receipt. Deposits are held and settled against the final bill at check-out, and automatic
            reminders chase what is due so you are not doing it by hand.
          </Lead>
        </div>
        <BigShot
          shot={screenshots.payments}
          label="Payments · each guest's balance, paid & pending"
        />
      </section>

      {/* Housekeeping and front desk */}
      <section className="bg-muted/30 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <ProductScreenshot
              src={screenshots.complaints.src}
              alt="The PulseHub complaints screen showing guest and housekeeping requests with their status and history"
              width={screenshots.complaints.width}
              height={screenshots.complaints.height}
              label="Complaints · status and history"
              sizes="(max-width: 1023px) calc(100vw - 2rem), 40rem"
            />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Front desk, without an app</p>
            <h2 className="mt-4 font-display text-[clamp(1.5rem,3.2vw,2.1rem)] font-medium leading-tight tracking-tight">
              Check-ins, housekeeping and maintenance in one place
            </h2>
            <Lead>
              Guests check in at the desk or book through the guesthouse page, and each becomes one record with their
              details, deposit and ledger. Housekeeping and maintenance jobs are logged and tracked to resolution, guests
              raise them by scanning a code on the wall, and none of it needs the guest to download an app.
            </Lead>
          </div>
        </div>
      </section>

      {/* Small hotels */}
      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Also for small hotels</p>
          <H2>Right-sized for a small or independent hotel</H2>
          <Lead>
            If you run a small or independent hotel on direct and WhatsApp bookings rather than live inventory synced
            across the big travel sites, PulseHub is ready for it: rooms and the front desk, AI-answered bookings, one bill
            per guest, deposits, housekeeping and reporting, without the weight or cost of a full channel-manager suite. If
            your hotel depends on syncing inventory to OTAs, a dedicated channel manager is the better fit, and PulseHub is
            honest that it is not one.
          </Lead>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-muted/30 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <H2>Everything a guesthouse operator needs</H2>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-base text-foreground/85">
                <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing */}
      <PricingGrid
        heading="Plans and pricing"
        subtitle="Property-based plans that grow with you. Every feature on this page is included on every plan. 14-day free trial, no card required."
        geoAware
      />

      {/* Related */}
      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="text-base leading-relaxed text-muted-foreground">
            Want to see the booking assistant in detail? Read about the{' '}
            <A href={routes.aiReceptionist}>AI Receptionist</A>. For a related type of accommodation, see{' '}
            <A href={routes.hostel}>hostel management software</A>,{' '}
            <A href={routes.student}>student accommodation software</A>, or the wider{' '}
            <A href={routes.sharedHousing}>shared-housing platform</A>.
          </p>
        </div>
      </section>

      <section className="px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium leading-[1.1] tracking-tight">
            Frequently asked questions
          </h2>
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand
        heading="Run your guesthouse on one system."
        text="Bookings answered 24/7 on WhatsApp, one bill per guest, direct bookings from your own page and every property in one view. Start a 14-day free trial with no card required."
        secondaryHref={routes.aiReceptionist}
        secondaryLabel="See the AI Receptionist"
      />
    </SiteShell>
  )
}
