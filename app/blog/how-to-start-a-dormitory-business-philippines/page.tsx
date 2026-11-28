import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { CtaBand } from '@/components/cta-band'
import { FaqList } from '@/components/faq-list'
import { ProductScreenshot } from '@/components/feature-showcase'
import SiteShell from '@/components/site-shell'
import { BLOG_BASE, formatBlogDate, getBlogPost, postPath } from '@/lib/blog'
import { routes } from '@/lib/navigation'
import { jsonLdScript, pageMetadata } from '@/lib/seo'
import { SITE_NAME, SITE_URL } from '@/lib/site'

const post = getBlogPost('how-to-start-a-dormitory-business-philippines')!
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
    question: 'How much capital do I need to start a dormitory in the Philippines?',
    answer:
      'It varies widely with location, building size and whether you rent or own the property, so treat any figure as illustrative only. The main cost blocks are the same everywhere: a lease deposit or the property itself, double-deck beds and mattresses, fans or aircon units, basic furniture and storage, electrical and water fitouts, fire-safety equipment, and your permit fees. Build a simple spreadsheet for your own numbers and add a buffer for the months before every bed fills. Do not rely on a generic amount you read online.',
  },
  {
    question: 'What permits do I need to run a dormitory?',
    answer:
      'As general information, not legal advice, operators usually register the business name with DTI (sole proprietor) or SEC (corporation or partnership), then get a barangay clearance, a Mayor&rsquo;s or Business Permit from the local BPLO, a BFP fire-safety inspection under the Fire Code, and BIR registration for taxes and official receipts. Many LGUs also have dormitory and sanitation ordinances. Requirements and fees differ by city and change over time, so confirm the exact list with your barangay, city hall and the agencies before you open.',
  },
  {
    question: 'Is a dormitory business profitable?',
    answer:
      'It can be a steady monthly-income business when beds stay full and costs are controlled, but profitability depends entirely on your rent, occupancy, utility costs and location, so avoid any fixed ROI promise. The levers that matter most are keeping beds occupied, pricing each room correctly for AC or non-AC, and not losing money to uncollected dues or wrong electricity splits. Run your own numbers on real local rents before committing.',
  },
  {
    question: 'What software should I use to run a dormitory?',
    answer:
      'Use software built for bed-level letting rather than a hotel booking tool. PulseHub tracks occupancy down to each bed, produces one automatic monthly bill per resident (bed rent plus a metered share of electricity, recurring water, and meals if included), records payments with numbered receipts, and gives each property a free public listing page. It records payments rather than processing them, so residents pay you directly and you mark it paid. There is a 14-day free trial with no card.',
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
      author: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      isPartOf: { '@id': `${SITE_URL}${BLOG_BASE}#blog` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}${BLOG_BASE}` },
        { '@type': 'ListItem', position: 3, name: 'How to start a dormitory business in the Philippines', item: url },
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

function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-12 scroll-mt-28 font-display text-[clamp(1.55rem,3.4vw,2.35rem)] font-medium leading-tight tracking-tight">
      {children}
    </h2>
  )
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-6 text-[1.0625rem] leading-[1.8] text-foreground/85 sm:text-lg">{children}</p>
}

function UL({ children }: { children: ReactNode }) {
  return <ul className="mt-6 space-y-3 text-[1.0625rem] leading-[1.75] text-foreground/85 marker:text-primary [&>li]:ml-5 [&>li]:list-disc sm:text-lg">{children}</ul>
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
      {children}
    </Link>
  )
}

export default function HowToStartDormitoryBusinessPhPost() {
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
          <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.25rem)] font-medium leading-[1.08] tracking-tight">
            {post.heading}
          </h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-wide text-muted-foreground">
            <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time> · {post.readingMinutes} min read
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-5xl">
          <ProductScreenshot
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            priority
            label={post.image.label}
            sizes="(max-width: 1024px) calc(100vw - 2rem), 64rem"
          />
        </div>

        <div className="mx-auto mt-10 max-w-[50rem]">
          <P>
            <strong>
              To start a dormitory business in the Philippines, pick a location near schools or BPO offices, fit out rooms
              with double-deck beds priced per bed, register the business and secure your permits, then set rent, deposits
              and house rules before you take in your first bedspacers.
            </strong>{' '}
            A dorm is a monthly-income business, so the real work is keeping beds full and the books clean. Here is a
            practical step-by-step.
          </P>

          <H2 id="market">Pick your market and location</H2>
          <P>
            Dormitories live or die on foot traffic from the right tenants. The strongest demand sits near universities and
            colleges, and around BPO and call-centre offices where shift workers want a cheap bed close to work. Walk the
            area, count the nearby campuses and offices, and check how far the competition sits from the gate. A building ten
            minutes from a school fills faster than one that needs two jeepney rides.
          </P>
          <P>
            Decide early who you serve: students, workers, or both. That choice shapes your room mix, your quiet hours and
            whether you lean female-only, male-only, or a split of each.
          </P>

          <H2 id="rooms">Set up rooms and bedspaces</H2>
          <P>
            Most dorms maximise beds with double-deck beds in shared rooms, each bed let separately to one bedspacer. Give
            every tenant a locker or personal storage, and keep female-only and male-only rooms clearly separated. Offer both
            AC and non-AC rooms so budget tenants and comfort-seekers both have an option.
          </P>
          <UL>
            <li><strong>Price per seat count and room type.</strong> A non-AC six-bed room might sit lower per bed, while a smaller AC room commands more. Setting a rate by seat count and AC or non-AC lets each room self-price.</li>
            <li><strong>Think in beds, not rooms.</strong> Your income is the sum of occupied beds, so plan the layout around how many bedspacers each room holds comfortably.</li>
            <li><strong>Keep example prices illustrative.</strong> A bed might be advertised at something like P4,000 to P6,000 a month depending on city and room type, but set yours against real local rents.</li>
          </UL>

          <H2 id="permits">Register and get your permits</H2>
          <P>
            This is general information, not legal or tax advice, so confirm every item with the relevant agency or your LGU.
            Most operators move through a similar sequence.
          </P>
          <UL>
            <li><strong>DTI or SEC.</strong> Register your business name with DTI as a sole proprietor, or with SEC for a corporation or partnership.</li>
            <li><strong>Barangay clearance.</strong> Secure clearance from the barangay where the dorm operates.</li>
            <li><strong>Mayor&rsquo;s or Business Permit.</strong> Apply through the city or municipal Business Permits and Licensing Office (BPLO).</li>
            <li><strong>BFP fire inspection.</strong> Pass the Bureau of Fire Protection inspection under the Fire Code.</li>
            <li><strong>BIR registration.</strong> Register with the BIR for your taxes and official receipts, and follow local dormitory and sanitation ordinances.</li>
          </UL>
          <P>
            If your beds fall under low-rent thresholds, a Rent Control Act may cap how much you can raise rent in a year.
            Check whether it applies to your units before you price. PulseHub helps you run the business, but it does not file
            your BIR taxes, secure permits, or replace a lawyer or accountant.
          </P>

          <H2 id="rent">Set rent, deposits and house rules</H2>
          <P>
            Price each room against local rates, then decide your deposit and advance. Record a deposit per resident so it is
            clear what each person paid and what gets settled at move-out. Write house rules on visitors, quiet hours,
            cleaning, cooking and electricity use, and have every bedspacer agree before they move in. Clear rules up front
            prevent most disputes later.
          </P>

          <H2 id="tenants">Find your first bedspacers</H2>
          <P>
            You advertise your own beds; you do not need a marketplace. A{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>free public listing page</A> for the property shows
            live bed availability, photos, prices and an application form, so enquirers can see what is open and apply in one
            place. Pair that with local Facebook groups, campus boards and word of mouth near the schools and offices you
            targeted. Share the listing link anywhere your tenants already look.
          </P>

          <H2 id="run">Run it without notebooks</H2>
          <P>
            Spreadsheets and notebooks break down once you pass a dozen beds across floors and rooms. Software built for
            bed-level letting keeps the operation honest.
          </P>
          <UL>
            <li><strong>One bill per bedspacer</strong> each month: bed rent plus a metered share of electricity (split by join dates), recurring water, and meals if the package includes food.</li>
            <li><strong>Bed-level occupancy</strong> so a six-bed room with three bedspacers reads half full, and a vacancy shows the day it opens.</li>
            <li><strong>Payments recorded, not processed.</strong> Residents pay you directly by cash, bank or e-wallet, you mark it paid, and PulseHub issues a numbered, shareable receipt. Partial payments and carried-forward dues are tracked.</li>
            <li><strong>WhatsApp-first reminders</strong> and a multi-branch view once you run more than one property.</li>
          </UL>
          <P>
            See <A href={routes.philippines}>PulseHub for the Philippines</A>, or read on: starting a{' '}
            <A href={postPath('how-to-start-a-bedspace-business-philippines')}>bedspace business</A>, building a{' '}
            <A href={postPath('dormitory-business-plan-philippines')}>dormitory business plan</A>,{' '}
            <A href={postPath('how-to-price-a-dormitory-bedspace-philippines')}>pricing your beds</A>, and the{' '}
            <A href={postPath('best-dormitory-bedspace-software-philippines')}>best dormitory and bedspace software</A>.
          </P>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">Frequently asked questions</h2>
            <div className="mt-6">
              <FaqList items={faqs} />
            </div>
          </section>
        </div>
      </article>

      <CtaBand
        heading="Run your dormitory without the notebook"
        text="See PulseHub on your own beds: one bill per bedspacer, true bed-level occupancy and numbered receipts. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
