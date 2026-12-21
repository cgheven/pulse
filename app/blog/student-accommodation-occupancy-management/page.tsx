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

const post = getBlogPost('student-accommodation-occupancy-management')!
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
    question: 'What is student accommodation occupancy management?',
    answer:
      'It is the work of keeping beds filled across an academic-year cycle rather than at a single point in time. A student property runs full through term and empties over summer, so occupancy management means watching every bed, lining up the next cohort before the current one leaves, and deciding what to do with the beds that fall empty between years. Software helps by showing live occupancy per bed and per property, and by giving you a waiting list and a public listing page to fill the gaps.',
  },
  {
    question: 'How do I reduce summer voids in student housing?',
    answer:
      'Start the re-let early: take next year’s residents onto a waiting list or advance booking while the current ones are still in, so a leaving bed has a name against it before it is empty. Keep your own listing page live so enquiries never stop, and over the quiet months consider short summer lets, which PulseHub can bill by the night as well as by the month. The aim is that a bed is advertised, booked or earning, not sitting dark from July to September.',
  },
  {
    question: 'Can I line up returning students for next year?',
    answer:
      'Yes. Returning students and new applicants can go onto the waiting list or be booked in advance with their move-in date and deposit, so next year’s occupancy is building while this year is still running. When they move in they become a normal resident record with their own bed, bill and documents. PulseHub does not auto-renew a tenancy for you; it lets you capture the next stay early so the bed is never idle by surprise.',
  },
  {
    question: 'Does PulseHub work for purpose-built student accommodation (PBSA)?',
    answer:
      'PulseHub is built for independent and mid-size operators who let by the room and the bed. It is not an enterprise nominations system, a channel manager, or a student-records (SIS) integration, which is what large campus and PBSA towers run on. If you manage one building or a small portfolio of student houses and want live occupancy, by-the-bed billing and your own listing page without enterprise overhead, it fits. If you need university nominations feeds or SIS sync, it does not.',
  },
  {
    question: 'Does it handle short summer lets?',
    answer:
      'Yes. PulseHub bills by the night as well as by the month, so a bed that is on an academic-year contract through term can take a short summer booking, a language-school student or an intern, over the quiet period, on the same system. Checkout settles the final dues against the deposit and releases the bed so it is ready to let again.',
  },
  {
    question: 'Is there a free trial?',
    answer:
      'Yes. You can start a 14-day free trial with no card required, then book a demo if you would like a walkthrough for your own properties.',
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
        { '@type': 'ListItem', position: 3, name: 'Student accommodation occupancy management', item: url },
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

export default function StudentOccupancyPost() {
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
              Occupancy in student accommodation is not a steady number you hold through the year, it is a cliff. You run
              near full from September to June, then the same beds empty almost at once over summer.
            </strong>{' '}
            So managing occupancy here is not about nudging a dial up a point or two. It is about managing a cycle: seeing
            every bed honestly, re-booking the next cohort before the last one leaves, and deciding what to do with the
            beds that fall quiet between academic years.
          </P>
          <P>
            This guide is for independent and mid-size operators, people running a handful of student houses or a small
            block, not a thousand-bed tower on an enterprise nominations system. It covers how to see occupancy by bed and
            across a portfolio, how to line up next year early, how to fill gaps from your own listing page, and one honest
            summer strategy. There is also a plain line at the end on where PulseHub fits and where it does not.
          </P>

          <aside className="mt-10 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
            <h2 id="key-takeaways" className="scroll-mt-28 font-display text-xl font-medium tracking-tight sm:text-2xl">Key takeaways</h2>
            <ul className="mt-4 space-y-3 text-[1.0625rem] leading-[1.7] text-foreground/85 marker:text-primary [&>li]:ml-5 [&>li]:list-disc sm:text-lg">
              <li>Student occupancy is a cycle, not a point: full in term, empty over summer, with one big re-let a year.</li>
              <li>Track occupancy by the bed and across every property, so a half-empty house is a number you can see, not a surprise.</li>
              <li>Line up next year early: put returning students and new applicants on a waiting list or advance booking before beds go dark.</li>
              <li>Keep your own listing page live with real availability, so enquiries never stop between cohorts.</li>
              <li>Over summer, short lets billed by the night can earn from beds that would otherwise sit empty.</li>
              <li>PulseHub suits independent operators; it is not an enterprise nominations, channel-manager or SIS system.</li>
            </ul>
          </aside>

          <H2 id="cycle">Why student occupancy is a cycle, not a number</H2>
          <P>
            In open-ended lettings a bed falls empty here and there, and you re-let it when it does. Student accommodation
            does not work like that. Tenancies line up with the academic year, so a whole house or block tends to fill and
            empty together. You spend the year near full, then face one concentrated re-let where almost every bed turns
            over inside a few weeks, with a quiet summer in between.
          </P>
          <P>
            That shape changes the job. A single void in July is not the problem; a building that is 20 percent let for a
            whole summer is. The operators who stay full are the ones who treat occupancy as a pipeline they work all year,
            booking the next intake while the current one is still in residence, rather than starting to advertise once the
            beds are already empty.
          </P>

          <H2 id="see">See occupancy by the bed, across every property</H2>
          <P>
            You cannot manage a cliff you cannot see. The first job is an honest, current picture of who is in which bed,
            which beds are free, and which are about to be. Because PulseHub models a property as floors, rooms and beds
            rather than whole units, occupancy is counted at bed level: a four-bed room with three residents reads as
            three-quarters full, not simply &ldquo;occupied&rdquo;. That count is kept true in the database, so you cannot
            accidentally over-fill a room or lose track of a space.
          </P>
          <P>
            The dashboard shows occupancy for the current month alongside what you have collected and what is still
            outstanding, and the All Branches view puts every property side by side with twelve months of history, so a
            house that is lagging on lettings stands out next to the ones that are full.
          </P>

          <div className="mt-8">
            <ProductScreenshot src={screenshots.dashboard.src} alt={screenshots.dashboard.alt} width={screenshots.dashboard.width} height={screenshots.dashboard.height} label="Dashboard · occupancy, collected & outstanding this month" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
            <div className="mt-8">
              <ProductScreenshot src={screenshots.properties.src} alt={screenshots.properties.alt} width={screenshots.properties.width} height={screenshots.properties.height} label="All Branches · occupancy and profit across every property" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
            </div>
          </div>

          <H2 id="rebook">Re-book the next cohort before this one leaves</H2>
          <P>
            The single biggest lever on a student property is timing the re-let. Every bed that already has next year&rsquo;s
            resident named against it is a bed you do not have to scramble to fill in August. The way to get there is to
            build next year&rsquo;s occupancy while this year is still running.
          </P>
          <P>
            In PulseHub, returning students and new applicants can go onto a waiting list or be booked in advance with their
            move-in date and deposit, so the pipeline for the coming year fills up over the current one. When they arrive
            they activate into a normal resident record with their own bed, bill, deposit and documents. It is worth being
            precise here: PulseHub does not silently auto-renew a tenancy for you, it lets you capture the next stay early
            so a leaving bed has a name against it rather than a question mark.
          </P>
          <P>
            It also helps to know who is leaving sooner than expected. Residents can give notice to vacate from their
            portal, which tells you a bed is coming free in time to re-let it, instead of finding out at the end of the
            month.
          </P>

          <div className="mt-8">
            <ProductScreenshot src={screenshots.residentsWaiting.src} alt={screenshots.residentsWaiting.alt} width={screenshots.residentsWaiting.width} height={screenshots.residentsWaiting.height} label="Waiting list · next intake with move-in dates & deposits" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
          </div>

          <H2 id="listing">Fill the gaps from your own listing page</H2>
          <P>
            Enquiries should never stop just because term has started. Every PulseHub property gets a free public listing
            page on your own web address, with room photos, real monthly prices, amenities and, crucially, live
            availability drawn from the same bed data you manage. A room fills and it drops off; a resident checks out and
            the bed shows as free, without you editing a thing.
          </P>
          <P>
            Prospective students can enquire by WhatsApp or join the waitlist straight from that page, so interest lands in
            your list ready to convert when a bed opens. For a student market that searches year-round and books in waves,
            an always-on page that shows what is actually free is a steady source of the next tenant.
          </P>

          <div className="mt-8">
            <ProductScreenshot src={screenshots.website.src} alt={screenshots.website.alt} width={screenshots.website.width} height={screenshots.website.height} label="Listing page · live availability, prices & waitlist" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
          </div>

          <H2 id="summer">The summer strategy: earn from the quiet months</H2>
          <P>
            The deepest void is summer, when an academic-year model leaves beds empty for weeks. You do not have to accept
            that as dead time. Because PulseHub bills by the night as well as by the month, a bed on an academic-year
            contract through term can take a short booking over summer, a language-school student, an intern on a placement,
            a visiting researcher, on the same system and the same beds.
          </P>
          <P>
            When a short stay ends, checkout settles the final dues against the deposit and releases the bed, so it shows as
            available again on your listing and is ready for the next booking or the new academic year. The point is not to
            become a hostel; it is that a quiet bed can still earn, and the switch between monthly and nightly does not need
            a second tool.
          </P>

          <H2 id="track">Track it so a void does not creep back</H2>
          <P>
            Occupancy slips quietly when no one is watching the numbers. Keep an eye on the dashboard through the year, not
            just at re-let, and use the All Branches view to compare properties so a weaker house gets attention before its
            gap widens. The revenue and collection reports over time tell you whether the beds you are filling are also the
            beds that pay, which for a student operation, where arrears and part-payments are normal, is the number that
            actually matters.
          </P>
          <P>
            For the detail on keeping those staggered student payments straight, our guide to{' '}
            <A href="/blog/student-accommodation-rent-collection">student accommodation rent collection</A> covers
            by-the-bed billing, part-payments and arrears.
          </P>

          <H2 id="honest">The honest line: who this is for</H2>
          <P>
            Occupancy software for student housing splits into two worlds. Large campus halls and thousand-bed PBSA towers
            run on enterprise platforms with university nominations feeds, student-records (SIS) integration and room-lottery
            allocation. PulseHub is not that, and does not pretend to be: there is no nominations system, no channel manager,
            and no SIS sync.
          </P>
          <P>
            What PulseHub is built for is the independent and mid-size operator: a few student houses or a small block, let
            by the room and the bed, where you want live occupancy, a waiting list, your own listing page and clean
            by-the-bed billing without enterprise cost or complexity. And on the money itself, the same honesty applies as
            everywhere on PulseHub: it records payments and issues receipts, it is not a payment gateway and does not move
            money. You collect your usual way and log it, so balances and occupancy both stay true.
          </P>

          <H2 id="pulsehub">How PulseHub fits</H2>
          <P>
            <A href={routes.student}>PulseHub</A> gives student operators occupancy by the bed on the dashboard, an All
            Branches view across properties, a waiting list and advance booking to line up the next cohort, a free listing
            page with live availability, and nightly or monthly billing for summer lets, all on one system. For the product
            in general, see <A href={routes.student}>student accommodation management software</A> and our{' '}
            <A href="/blog/student-accommodation-management">UK guide to student accommodation management</A>. If voids are
            your main worry across any letting model, read <A href="/blog/reduce-void-periods">how to reduce void periods</A>;
            running a purpose-built scheme, see <A href="/blog/pbsa-management-software">PBSA management software</A>; and if
            you are still comparing tools,{' '}
            <A href="/blog/how-to-choose-student-accommodation-management-software">how to choose student accommodation management software</A>{' '}
            walks through it.
          </P>

          <Box title="In short">
            <P>
              Student occupancy is a cycle with one big re-let a year and a summer trough, so the work is to see every bed,
              book the next cohort early, keep an always-on listing page, and let quiet beds earn from short summer stays.
              Look for bed-level occupancy, a waiting list, live availability on your own page and flexible billing, and be
              clear whether a tool is built for enterprise PBSA or, like PulseHub, for the independent operator who just
              wants the beds full.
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
        heading="Keep your student beds full across the year."
        text="Live occupancy by the bed, a waiting list for next year, a listing page with real availability, and nightly or monthly billing for summer. Start a 14-day free trial with no card required."
        secondaryHref={routes.student}
        secondaryLabel="Student accommodation management software"
      />
    </SiteShell>
  )
}
