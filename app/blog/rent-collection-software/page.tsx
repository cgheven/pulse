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

const post = getBlogPost('rent-collection-software')!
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
    question: 'What is rent collection software?',
    answer:
      'It is software that handles the money side of letting: it bills each resident, records what they pay, keeps a running balance for anyone who is behind, chases late rent, and issues receipts. For shared accommodation it does this per room and per bed rather than per property, so a house full of residents is not collapsed into one figure that hides who has actually paid.',
  },
  {
    question: 'Does PulseHub collect and process the rent, or record it?',
    answer:
      'PulseHub records payments and issues receipts; it is not a payment gateway and does not move money, take direct debits, or link to your bank to pull rent. You collect by your usual method, and log what was paid, so each resident’s balance, arrears and receipts stay correct. The value is the accuracy and the automatic chasing, not holding the money.',
  },
  {
    question: 'How does it handle partial payments?',
    answer:
      'A resident who pays part of the bill is recorded as partially paid, with each installment kept separately by date, method and receipt, and the real balance carried forward. Because shared-living rent so often arrives in pieces across the month, this is the core of getting collection right: the balance is always what is truly owed, not a bill marked all-or-nothing.',
  },
  {
    question: 'Can it chase arrears automatically?',
    answer:
      'Yes. Overdue rent triggers automatic reminders, sent by WhatsApp where that is available and by email otherwise, with a sensible cap so no one is chased endlessly. Arrears are visible per resident and per room, so you can see exactly who is behind and by how much, rather than a single net figure for the whole property.',
  },
  {
    question: 'Does it work across more than one property?',
    answer:
      'Yes. Every property sits in one portfolio view with rent collected, outstanding balances and occupancy per property, and you can scope a manager’s login to a single property. A resident can move between your properties and their payment history follows them.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Yes. You can start a 14-day free trial with no card required, then book a demo if you would like a walkthrough for your properties.',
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
        { '@type': 'ListItem', position: 3, name: 'Rent collection software', item: url },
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

export default function RentCollectionSoftwarePost() {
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
              Rent collection software for shared accommodation bills each resident, records what they pay, tracks arrears
              per room and per bed, chases late rent automatically, and issues a receipt for every payment, across one
              house or a whole portfolio.
            </strong>{' '}
            It is built for the way shared living actually pays: several residents under one roof, each on their own rent,
            each paying in pieces across the month.
          </P>
          <P>
            That is a different problem from a single tenant paying one rent on one date. This guide covers what rent
            collection means when the money arrives in installments from many people, the difference between software that
            records payments and software that processes them, the features that matter, and where PulseHub fits with one
            honest line on what it does with the money.
          </P>

          <aside className="mt-10 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
            <h2 id="key-takeaways" className="scroll-mt-28 font-display text-xl font-medium tracking-tight sm:text-2xl">Key takeaways</h2>
            <ul className="mt-4 space-y-3 text-[1.0625rem] leading-[1.7] text-foreground/85 marker:text-primary [&>li]:ml-5 [&>li]:list-disc sm:text-lg">
              <li>Collection in shared housing is per resident and per bed, not one rent per property.</li>
              <li>Part-payments are the norm, so the balance must always reflect what is truly owed.</li>
              <li>Arrears should be visible per resident, not hidden inside a single net figure.</li>
              <li>Automatic reminders and numbered receipts do the chasing and the paperwork for you.</li>
              <li>PulseHub records payments and keeps balances true; it does not process or move the money.</li>
            </ul>
          </aside>

          <H2 id="what-it-is">What rent collection means in shared accommodation</H2>
          <P>
            In a single let, collection is simple: one tenant, one rent, one date, paid or not. In shared accommodation it
            is a different shape entirely. A house might hold six residents, each on their own rent, each with a different
            start date, some including bills and some not. Rent does not arrive as one clean payment on the first; it
            arrives in pieces, this week from one resident, next week part of another’s, with a deposit here and an arrear
            there. Collection software for this world has to track every one of those pieces and still tell you, at a
            glance, exactly who is paid up and who is behind.
          </P>

          <H2 id="record-vs-process">Record the money, or process it</H2>
          <P>
            It helps to be clear about two different jobs that both get called rent collection. Some tools try to process
            the money: they link to your bank or take payments directly and try to match what lands to each resident.
            Others record the money: you collect by your usual method, and the software keeps every payment, balance,
            arrear and receipt accurate. PulseHub is firmly in the second camp, by design.
          </P>
          <P>
            That matters because processing is where most of the friction and cost sits, and where shared-living
            payments break it: residents pay in cash, by transfer, from a parent’s account, in part, and across markets
            where bank-linking simply is not available. Recording is reliable everywhere and keeps the one thing that
            actually drives chasing and reporting, the true balance per resident, correct. PulseHub does not move money or
            hold it; it makes sure your record of it is right.
          </P>

          <H2 id="features">The features that matter</H2>
          <P>Use this as a checklist when you compare tools:</P>
          <UL>
            <li><strong>One bill per resident,</strong> gathering rent and any shared costs, so each person has their own clear figure.</li>
            <li><strong>Part-payments as installments,</strong> each kept by date, method and receipt, with the real balance carried forward.</li>
            <li><strong>Arrears per resident and per room,</strong> so you see who is behind and by how much, not just a net total.</li>
            <li><strong>Automatic reminders,</strong> sent by WhatsApp where available and email otherwise, with a cap so chasing stays civil.</li>
            <li><strong>Numbered receipts,</strong> issued for every payment, with a safe single-use link to share.</li>
            <li><strong>Deposits and recurring charges,</strong> tracked alongside rent, including metered electricity split between residents by their days.</li>
            <li><strong>A portfolio view,</strong> with collected, outstanding and occupancy per property, and manager access scoped to one property.</li>
          </UL>

          <div className="mt-8">
            <ProductScreenshot src={screenshots.payments.src} alt={screenshots.payments.alt} width={screenshots.payments.width} height={screenshots.payments.height} label="Payments · rent, installments & receipts" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
            <div className="mt-8">
              <ProductScreenshot src={screenshots.properties.src} alt={screenshots.properties.alt} width={screenshots.properties.width} height={screenshots.properties.height} label="Every property · collected, outstanding & occupancy" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
            </div>
          </div>

          <H2 id="pulsehub">How PulseHub fits</H2>
          <P>
            <A href={routes.sharedHousing}>PulseHub</A> is built around the resident and the bed, which is what makes
            collection work in shared housing. Each resident gets one bill, part-payments are recorded as installments with
            a running balance, arrears are chased automatically by WhatsApp or email, and every payment produces a numbered
            receipt with a safe shareable link. Deposits, recurring charges and metered electricity sit on the same bill,
            and every property rolls up into one portfolio view of what has been collected and what is still outstanding.
          </P>
          <P>
            The one honest boundary, stated plainly: PulseHub records payments and keeps your balances, arrears and
            receipts correct, but it is not a payment gateway or direct-debit processor and does not move or hold money.
            You collect your usual way and log what was paid. It fits the shared-living models directly, so collection
            works the same whether you run an <A href={routes.hmo}>HMO</A>, a{' '}
            <A href={routes.hostel}>hostel</A>, a <A href={routes.coliving}>co-living</A> house or{' '}
            <A href={routes.student}>student accommodation</A>. For the specifics, see{' '}
            <A href="/blog/hmo-rent-tracking">HMO rent tracking</A> and{' '}
            <A href="/blog/student-accommodation-rent-collection">student accommodation rent collection</A>.
          </P>

          <Box title="In short">
            <P>
              If you collect rent from several residents who each pay their own share in pieces, you need software built
              around the resident and the bed, not a single-tenant rent tracker. Look for one bill per resident,
              part-payments and arrears handled per room, automatic reminders, clean receipts, and one view across every
              property. Be clear whether a tool processes the money or records it, and pick the one that matches how your
              residents actually pay.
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
        heading="Collect rent across every room and every property."
        text="One bill per resident, part-payments and arrears per room, automatic reminders and receipts. Start a 14-day free trial with no card required."
        secondaryHref={routes.sharedHousing}
        secondaryLabel="Property management software for shared housing"
      />
    </SiteShell>
  )
}
