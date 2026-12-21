import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { CtaBand } from '@/components/cta-band'
import { FaqList } from '@/components/faq-list'
import { ProductScreenshot } from '@/components/feature-showcase'
import SiteShell from '@/components/site-shell'
import { StartTrialButton } from '@/components/tracked-cta'
import { BLOG_BASE, formatBlogDate, getBlogPost, postPath } from '@/lib/blog'
import { routes } from '@/lib/navigation'
import { screenshots } from '@/lib/screenshots'
import { jsonLdScript, pageMetadata } from '@/lib/seo'
import { BLOG_AUTHOR, SITE_NAME, SITE_URL } from '@/lib/site'

const post = getBlogPost('dorm-management-software')!
const url = `${SITE_URL}${postPath(post.slug)}`
const imageUrl = `${SITE_URL}${post.image.src}`

const base = pageMetadata({ title: post.title, description: post.description, path: postPath(post.slug) })

export const metadata: Metadata = {
  ...base,
  openGraph: {
    ...base.openGraph,
    type: 'article',
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified,
    images: [{ url: imageUrl, width: post.image.width, height: post.image.height, alt: post.image.alt }],
  },
  twitter: { ...base.twitter, images: [imageUrl] },
}

const faqs = [
  {
    question: 'What is dorm management software?',
    answer:
      'It is software that runs a dormitory by the bed rather than by the room or the unit. A dorm packs several residents into shared rooms, so the admin is really about beds: who is in each one, which are free, what each resident owes, and when they move in and out. Good dorm software tracks occupancy at bed level, bills each resident on their own, records payments and receipts, and lets you advertise free beds, so one busy building does not turn into a pile of spreadsheets.',
  },
  {
    question: 'Is this for university dorms and residence halls?',
    answer:
      'No, and it is worth being clear. University halls run on enterprise platforms built around student-records (SIS) feeds, nominations, room lotteries and campus systems. PulseHub is not that and does not integrate with them. It is built for private and independent dorm operators: worker and staff dorms, private student dorms, and hostels with dorm beds, where you want bed-level occupancy and billing without campus-scale cost and complexity.',
  },
  {
    question: 'How does billing work for a shared dorm room?',
    answer:
      'Each resident gets their own bill, even when four or six of them share a room. You set a rate once per seat count and room type, so every bed self-prices, and each resident is billed for their own bed plus any food or extras on their package. Part-payments are recorded as installments with receipts, the balance carries forward, and arrears show per resident, so a roommate who is behind does not hide inside a room total.',
  },
  {
    question: 'Can it split electricity and other shared bills?',
    answer:
      'Yes. Where a room is metered, PulseHub takes the reading, prices it at your tariff and splits it between the residents of that room by their join dates, not as a flat share, so someone who arrived mid-month pays their share and no more. Recurring charges like water, gas or broadband can be added too, and meals can be billed as a package or an add-on, which suits worker and staff dorms that provide food.',
  },
  {
    question: 'Does it work for worker and staff dorms?',
    answer:
      'Yes. Worker and staff accommodation is a natural fit: many beds in shared rooms, bills that include electricity and meals, and sometimes an employer paying part of the cost. PulseHub handles bed-level occupancy, per-resident billing, metered electricity split fairly, and meal packages, and it keeps each resident’s record, documents and payment history in one place. It records payments and issues receipts; it is not a payment gateway and does not move the money.',
  },
  {
    question: 'Is there a free trial?',
    answer:
      'Yes. You can start a 14-day free trial with no card required, then book a demo if you would like a walkthrough for your own dorm.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.heading,
      description: post.description,
      image: [imageUrl],
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      author: BLOG_AUTHOR,
      publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/`, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      isPartOf: { '@id': `${SITE_URL}${BLOG_BASE}#blog` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}${BLOG_BASE}` },
        { '@type': 'ListItem', position: 3, name: 'Dorm management software', item: url },
      ],
    },
    { '@type': 'FAQPage', mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) },
  ],
}

function H2({ id, children }: { id?: string; children: ReactNode }) {
  return <h2 id={id} className="mt-12 scroll-mt-28 font-display text-[clamp(1.55rem,3.4vw,2.35rem)] font-medium leading-tight tracking-tight">{children}</h2>
}
function P({ children }: { children: ReactNode }) {
  return <p className="mt-6 text-[1.0625rem] leading-[1.8] text-foreground/85 sm:text-lg">{children}</p>
}
function UL({ children }: { children: ReactNode }) {
  return <ul className="mt-6 space-y-3 text-[1.0625rem] leading-[1.75] text-foreground/85 marker:text-primary [&>li]:ml-5 [&>li]:list-disc sm:text-lg">{children}</ul>
}
function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http')
  const className = 'font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary'
  if (external) return <a href={href} className={className} rel="noopener noreferrer" target="_blank">{children}</a>
  return <Link href={href} className={className}>{children}</Link>
}
function Box({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-8 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{title}</p>
      <div className="mt-4 space-y-3 text-[1.0625rem] leading-[1.75] text-foreground/85 sm:text-lg">{children}</div>
    </div>
  )
}

export default function DormManagementSoftwarePost() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <article className="px-4 pb-4 pt-24 sm:px-6 sm:pt-28 lg:px-8">
        <div className="mx-auto max-w-[50rem]">
          <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="px-1.5" aria-hidden="true">/</span>
            <Link href={BLOG_BASE} className="hover:text-primary">Blog</Link>
          </nav>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-primary">{post.category}</p>
          <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.25rem)] font-medium leading-[1.08] tracking-tight">{post.heading}</h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-wide text-muted-foreground">
            <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time> · {post.readingMinutes} min read
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-5xl">
          <ProductScreenshot src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} priority label={post.image.label} sizes="(max-width: 1024px) calc(100vw - 2rem), 64rem" />
        </div>

        <div className="mx-auto mt-10 max-w-[50rem]">
          <P>
            <strong>
              A dorm is a bed business. You are not letting whole rooms to one person each, you are packing several
              residents into shared rooms and running the whole building one bed at a time.
            </strong>{' '}
            That is what makes dorm admin its own problem: occupancy, rent, deposits and bills all have to be tracked per
            bed, per resident, not per room, or the numbers stop adding up the moment a room is half full.
          </P>
          <P>
            This guide is for private and independent dorm operators: worker and staff dorms, private student dorms, and
            hostels with dorm beds. It is not about university residence halls, which run on campus systems of their own.
            It covers managing by the bed, billing residents who share a room, splitting shared costs fairly, filling beds
            and letting residents self-serve, and one honest line on what the software does with the money.
          </P>

          <aside className="mt-10 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
            <h2 id="key-takeaways" className="scroll-mt-28 font-display text-xl font-medium tracking-tight sm:text-2xl">Key takeaways</h2>
            <ul className="mt-4 space-y-3 text-[1.0625rem] leading-[1.7] text-foreground/85 marker:text-primary [&>li]:ml-5 [&>li]:list-disc sm:text-lg">
              <li>A dorm is managed by the bed: occupancy, rent and bills all track per resident, not per room.</li>
              <li>Each resident gets their own bill even when four or six share a room, with part-payments and receipts.</li>
              <li>Metered electricity is split between roommates by join date, not as a flat share.</li>
              <li>A free listing page with live availability and a resident portal keep beds filling and residents self-serving.</li>
              <li>PulseHub suits private and independent operators; it is not a campus residence-hall or SIS system.</li>
              <li>It records payments and issues receipts; it is not a payment gateway and does not move money.</li>
            </ul>
          </aside>

          <H2 id="two-kinds">Two kinds of dorm software, and which this is</H2>
          <P>
            Search for dorm software and you meet two very different worlds. One is campus accommodation: university halls
            running enterprise platforms built around student-records feeds, nominations, room lotteries and the rest of
            the institution. The other is the private operator who owns or runs a dorm as a business, where the job is
            simply to keep beds full, bill the people in them, and keep the books straight.
          </P>
          <P>
            PulseHub is firmly the second. It does not plug into a university SIS or run a nominations process, and it does
            not pretend to. What it does is give an independent operator proper bed-level control without the cost and
            overhead of a campus system, which is exactly what a worker dorm, a private student dorm or a hostel with dorm
            rooms actually needs.
          </P>

          <H2 id="by-the-bed">Manage by the bed, not the room</H2>
          <P>
            The foundation of dorm software is that it counts beds. PulseHub models a property as floors, rooms and beds,
            so a six-bed room with four residents reads as four-sixths full, not just &ldquo;occupied&rdquo;. Occupancy is
            kept true in the database, so you cannot accidentally over-fill a room or let a bed vanish from the count, and
            the dashboard shows how full you are this month next to what you have collected and what is still outstanding.
          </P>
          <P>
            Pricing is built for shared rooms too. You set a rate once per seat count and room type, air-conditioned or
            not, and every room self-prices from there, so a four-bed and an eight-bed down the corridor are priced
            correctly without you keying each bed by hand.
          </P>

          <div className="mt-8">
            <ProductScreenshot src={screenshots.dashboard.src} alt={screenshots.dashboard.alt} width={screenshots.dashboard.width} height={screenshots.dashboard.height} label="Dashboard · bed occupancy, collected & outstanding" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
          </div>

          <H2 id="billing">One bill per resident, paid in parts</H2>
          <P>
            Even when residents share a room, each one gets their own bill. Rent for their bed, plus any food or extras on
            their package, sits on that bill, and every payment is recorded against it with a numbered receipt. Dorm
            residents rarely all pay on the same day or in one go, so part-payments are kept as installments with their own
            dates, the balance carries forward, and arrears are visible per resident across the whole building.
          </P>
          <P>
            That matters most when a room is behind. On a room-level tool a short-paying resident disappears into the room
            total; here they are a name on a short list, and automatic reminders, WhatsApp-first where available, chase the
            overdue rent so you are not doing it by hand. Deposits are tracked per resident with the refundable balance
            visible, ready to settle at checkout.
          </P>

          <div className="mt-8">
            <ProductScreenshot src={screenshots.payments.src} alt={screenshots.payments.alt} width={screenshots.payments.width} height={screenshots.payments.height} label="Payments · rent, part-payments & receipts per bed" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
          </div>

          <H2 id="shared-bills">Split electricity and meals fairly</H2>
          <P>
            Shared bills are where dorm maths gets painful, and where good software earns its keep. Where a room is
            metered, PulseHub records the reading, prices it at your tariff and splits it between that room&rsquo;s
            residents by their join dates rather than a flat share, so someone who moved in halfway through the month pays
            their portion and no more. A meter photo backs up the reading, and if a reading is wrong you can re-price it in
            place.
          </P>
          <P>
            Meals work the same honest way. Food can be billed as part of a package or as an add-on, with kitchen costs
            recorded separately, which fits worker and staff dorms that cook for residents. Recurring charges such as water,
            gas or broadband can sit on the bill too, so the resident&rsquo;s monthly total reflects what they actually use.
          </P>

          <H2 id="fill-beds">Fill beds and let residents self-serve</H2>
          <P>
            A dorm only earns when its beds are full, so filling them should not depend on you answering every message. Each
            PulseHub property gets a free public listing page on your own web address, with room photos, prices, amenities
            and live availability drawn from the same bed data you manage, so a bed fills and drops off, or frees up at
            checkout, without you editing anything. Prospects can enquire by WhatsApp or join the waitlist from that page.
          </P>
          <P>
            Residents get their own portal too. From it they can see their invoices, the WiFi password and the week&rsquo;s
            menu, raise a complaint, add a leave and give notice to vacate. That last one matters for occupancy: notice in
            the portal tells you a bed is coming free in time to re-let it, instead of finding out when they have gone.
          </P>

          <div className="mt-8">
            <ProductScreenshot src={screenshots.website.src} alt={screenshots.website.alt} width={screenshots.website.width} height={screenshots.website.height} label="Listing page · live bed availability & waitlist" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
          </div>

          <H2 id="checkout">Checkout, turnover and short stays</H2>
          <P>
            When a resident leaves, checkout settles their final dues against the deposit and releases the bed, so it shows
            as free on your listing and is ready for the next person without a loose end. Because PulseHub bills by the
            night as well as by the month, a dorm can also take short stays, a seasonal worker, a backpacker, a visitor,
            on the same beds and the same system, so a bed between long-term residents can still earn.
          </P>

          <H2 id="multi">Run several dorms from one login</H2>
          <P>
            If you run more than one dorm, each is a branch under one login, with an All Branches view that puts every
            property side by side with twelve months of history, so you can see which building is full and which is
            lagging. Managers can have their own logins scoped to a single property, and staff records cover the cook,
            guard and cleaner with their pay and any salary advances, so the people side of the dorm is tracked alongside
            the beds.
          </P>

          <H2 id="honest">The honest line</H2>
          <P>
            Two things are worth stating plainly. First, PulseHub records payments and issues receipts; it is not a payment
            gateway and does not move money. You collect by your usual method, cash, bank transfer or a provider you already
            use, and log it, so balances, arrears and receipts stay correct. Second, this is software for private and
            independent dorm operators, not for university residence halls that need SIS integration, nominations or
            room-lottery allocation. Within that lane it does the whole job; outside it, it is the wrong tool, and we would
            rather say so.
          </P>

          <H2 id="pulsehub">How PulseHub fits</H2>
          <P>
            <A href={routes.hostel}>PulseHub</A> gives dorm operators bed-level occupancy, per-resident billing with
            part-payments and receipts, fair splitting of metered electricity and meals, a free listing page with live
            availability, a resident portal, and nightly or monthly billing, across one or many properties. If your dorm is
            really a hostel with nightly guests, see <A href={routes.hostel}>hostel management software</A>; for the
            bedspace and dormitory angle in detail, read{' '}
            <A href="/blog/dormitory-bedspace-management-software">dormitory and bedspace management software</A>. Letting
            mainly to students, see <A href={routes.student}>student accommodation management software</A>; worried about
            empty beds, read <A href="/blog/reduce-void-periods">how to reduce void periods</A>; and for a run of rooms let
            individually, <A href="/blog/boarding-house-management-software">boarding house management software</A> covers
            the same ground for a different shape of property.
          </P>

          <Box title="In short">
            <P>
              Dorm management is a by-the-bed problem: shared rooms, a bill per resident, shared electricity and meals, and
              beds that must stay full. Look for bed-level occupancy, per-resident billing with part-payments, fair
              splitting of shared costs, a listing page with live availability and a resident portal, and be clear whether
              a tool is built for campus halls or, like PulseHub, for the private and independent operator who just runs the
              dorm.
            </P>
          </Box>

          <div className="mt-8">
            <StartTrialButton location="other" size="lg" className="min-h-12 whitespace-normal bg-primary px-6 text-base hover:bg-primary/90" />
          </div>
        </div>
      </article>

      <section className="px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
        <div className="mx-auto max-w-[50rem]">
          <h2 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-8"><FaqList items={faqs} /></div>
        </div>
      </section>

      <CtaBand
        heading="Run your dorm by the bed, not the spreadsheet."
        text="Bed-level occupancy, a bill per resident, electricity and meals split fairly, and a listing page with live availability. Start a 14-day free trial with no card required."
        secondaryHref={routes.hostel}
        secondaryLabel="Hostel management software"
      />
    </SiteShell>
  )
}
