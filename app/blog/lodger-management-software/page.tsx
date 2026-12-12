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

const post = getBlogPost('lodger-management-software')!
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
    question: 'What is lodger management software?',
    answer:
      'It is software for a live-in landlord who lets one or more rooms in their own home. Each lodger is one record with their room, rent, deposit, any bills you include, and a history of what they have paid. It keeps balances and receipts straight and chases late rent, so you are not running a spare-room let on a notepad or a spreadsheet.',
  },
  {
    question: 'Is a lodger the same as a tenant?',
    answer:
      'No. A lodger lives in your home and shares space with you, which is a different arrangement from a tenant who rents a self-contained place of their own. That difference is why ordinary landlord software, which assumes one tenant renting a whole property, rarely fits a live-in landlord letting rooms. This is general background, not legal advice; check your own position before you let a room.',
  },
  {
    question: 'Do I really need software for a single lodger?',
    answer:
      'For one lodger on a simple arrangement, a basic record may be enough. Software earns its place once you let two or more rooms, include bills in the rent, want automatic reminders and numbered receipts, or simply want every payment and deposit in one place rather than in your head. You can start small and let it grow with the rooms you let.',
  },
  {
    question: 'Does it collect the rent, or just record it?',
    answer:
      'PulseHub records payments and issues receipts; it is not a payment gateway and does not move money or take it from a bank. Your lodger pays you the usual way, by transfer or cash, and you log it, so each person’s balance, arrears and receipts stay correct. Part-payments are recorded as installments against one bill, with the balance carried forward.',
  },
  {
    question: 'Can it handle rent with bills included?',
    answer:
      'Yes. If you let a room on an all-inclusive rent, the bill can carry the rent plus recurring charges such as broadband, gas or water, and metered electricity can be split between residents by the days they were there. The lodger sees one clear figure, and you keep the detail behind it.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Yes. You can start a 14-day free trial with no card required, then book a demo if you would like a walkthrough for the rooms you let.',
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
        { '@type': 'ListItem', position: 3, name: 'Lodger management software', item: url },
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

export default function LodgerManagementSoftwarePost() {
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
              Lodger management software lets a live-in landlord run the rooms in their own home from one place: each
              lodger is one record with their room, rent, deposit and any included bills, with reminders for late rent and
              a numbered receipt for every payment.
            </strong>{' '}
            It is the middle ground between a notepad, which stops working the moment you let a second room, and a full
            property system built for landlords who never live where they let.
          </P>
          <P>
            A lodger is not a tenant renting a place of their own; a lodger shares your home. That one fact is why
            spreadsheets and ordinary landlord tools fit so badly, and it shapes everything below: what the software
            should do, the features that matter for a spare-room let, and one honest line on what it does with the money.
          </P>

          <aside className="mt-10 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
            <h2 id="key-takeaways" className="scroll-mt-28 font-display text-xl font-medium tracking-tight sm:text-2xl">Key takeaways</h2>
            <ul className="mt-4 space-y-3 text-[1.0625rem] leading-[1.7] text-foreground/85 marker:text-primary [&>li]:ml-5 [&>li]:list-disc sm:text-lg">
              <li>Built for letting rooms in a home you live in, not whole properties let to one tenant each.</li>
              <li>One record per lodger: room, rent, deposit, included bills, and the full history of what they paid.</li>
              <li>Automatic reminders chase late rent, and every payment gets a numbered receipt.</li>
              <li>All-inclusive rent is handled: recurring charges on the bill and metered electricity split by days.</li>
              <li>It records payments and keeps balances true; it is not a payment gateway and does not move money.</li>
            </ul>
          </aside>

          <H2 id="what-it-is">What lodger management software does</H2>
          <P>
            At its simplest, it keeps everything about each lodger in one place instead of scattered across your phone and
            a spreadsheet. You add the lodger with their room, deposit and start date, set the monthly rent and anything
            you include, and from then on the software raises the bill, records what they pay, carries forward any
            balance, and reminds them when rent is due. When they give notice and leave, the deposit is settled and the
            room is free for the next person, with the history kept.
          </P>
          <P>
            For one lodger that is a tidy habit. For two or three rooms it is the difference between knowing exactly who is
            paid up and guessing from your bank statement.
          </P>

          <H2 id="lodger-vs-tenant">Why ordinary landlord software does not fit a live-in landlord</H2>
          <P>
            Most landlord software is built on one assumption: a landlord who does not live at the property lets a whole
            self-contained home to one tenant who pays one rent. A live-in landlord letting rooms breaks that on every
            count. You have more than one person under your roof, each in their own room, often on an all-inclusive rent,
            and you share the kitchen and bathrooms with them. A whole-property tool cannot bill a room, cannot show a
            house as part full, and has nowhere sensible to put a second or third lodger.
          </P>
          <P>
            Software built for letting by the room starts from the room instead. Each lodger is a record with their own
            rent and deposit, the house shows how many rooms are filled, and a lodger leaving simply frees their room.
            That is the same shape used by{' '}
            <A href={routes.hmo}>HMO</A> and <A href={routes.coliving}>co-living</A> operators, scaled down to the rooms
            in your own home.
          </P>

          <H2 id="features">The features that matter for a spare-room let</H2>
          <P>Use this as a short checklist when you look at tools:</P>
          <UL>
            <li><strong>A record per lodger,</strong> with room, deposit, documents, start date and the full history of their stay.</li>
            <li><strong>One bill per lodger,</strong> with rent and any included bills together, and part-payments recorded as installments with the real balance carried forward.</li>
            <li><strong>Deposit tracking,</strong> held against each lodger and settled when they leave.</li>
            <li><strong>Automatic reminders,</strong> so late rent is chased for you by message or email rather than by an awkward conversation over breakfast.</li>
            <li><strong>Bills-included handling,</strong> with recurring charges such as broadband or water on the bill, and metered electricity split between residents by their days.</li>
            <li><strong>Numbered receipts,</strong> issued for every payment, with a safe shareable link so there is never a question about who paid what.</li>
            <li><strong>A resident portal,</strong> so a lodger can see their own invoices, the WiFi password and house notices without asking you.</li>
          </UL>

          <div className="mt-8">
            <ProductScreenshot src={screenshots.payments.src} alt={screenshots.payments.alt} width={screenshots.payments.width} height={screenshots.payments.height} label="Payments · rent, bills & receipts per lodger" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
            <div className="mt-8">
              <ProductScreenshot src={screenshots.residents.src} alt={screenshots.residents.alt} width={screenshots.residents.width} height={screenshots.residents.height} label="Lodgers · deposits, notice & history" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
            </div>
          </div>

          <H2 id="pulsehub">How PulseHub fits</H2>
          <P>
            <A href={routes.sharedHousing}>PulseHub</A> is built for letting by the room, which is exactly what a live-in
            landlord does on a smaller scale. Each lodger is one record with their room, deposit, documents and history.
            Each gets one monthly bill that can carry rent, recurring charges and metered electricity split between
            residents, with part-payments recorded as installments and the balance carried forward. Reminders chase late
            rent automatically, every payment gets a numbered receipt, and each lodger gets a portal login to see their own
            invoices and house notices.
          </P>
          <P>
            One honest boundary: PulseHub records payments and keeps your balances, arrears and receipts correct, but it is
            not a payment gateway and does not move money or take rent from a bank. Your lodger pays you the usual way and
            you log it. Anything to do with the tax on the rent you receive, such as the UK Rent a Room allowance, is your
            own matter to handle with your accountant; it is not a feature of the software. If your spare-room let grows
            into several rooms, the same system scales up to a full{' '}
            <A href={routes.hmo}>HMO</A> or <A href={routes.coliving}>co-living</A> setup without changing tools. New to
            this kind of software? Read <A href="/blog/what-is-a-property-management-system">what a property management system is</A>{' '}
            and our guide to <A href="/blog/room-rental-management-software">room rental management software</A>.
          </P>

          <Box title="In short">
            <P>
              If you let one or more rooms in your own home, you need something built around the room and the lodger, not a
              whole-property landlord tool and not a spreadsheet. Look for a record per lodger, one bill with included
              bills handled, deposits tracked, automatic reminders, clean receipts, and a system that can grow if you add
              rooms.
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
        heading="Run your lodgers on one simple system."
        text="One record per lodger, one bill with bills included, deposits, reminders and receipts. Start a 14-day free trial with no card required."
        secondaryHref={routes.sharedHousing}
        secondaryLabel="Property management software for shared housing"
      />
    </SiteShell>
  )
}
