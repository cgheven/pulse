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

const post = getBlogPost('how-to-start-a-bedspace-business-philippines')!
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
    question: 'What is the difference between a bedspace and a dormitory business?',
    answer:
      'A bedspace business, or bedspacer, lets individual beds inside shared rooms, usually double-deck beds, with rent charged per bed by the month. A dormitory is the broader building or operation that can contain many such rooms. In practice most bedspace operators run exactly like a small dorm: the key idea is that you earn per occupied bed, not per room, so a shared room can hold several paying bedspacers at once.',
  },
  {
    question: 'How much can I charge per bedspace?',
    answer:
      'Rates depend on location, room type and whether the room is air-conditioned, so any number here is illustrative only. A non-AC bed in a shared room sits lower, while an AC bed or one near a university or BPO hub commands more. Check what nearby bedspaces advertise, then set a rate per seat count and per AC or non-AC room so each room prices itself. Do not copy a figure from another city without checking local demand.',
  },
  {
    question: 'What permits do I need for a bedspace business?',
    answer:
      'As general information, not legal advice, operators typically register with DTI (sole proprietor) or SEC, get a barangay clearance, secure a Mayor&rsquo;s or Business Permit from the local BPLO, pass a BFP fire-safety inspection under the Fire Code, and register with the BIR for taxes and official receipts. Local LGUs may add dormitory or sanitation ordinances, and a Rent Control Act can cap increases on low-rent units. Requirements vary by city, so confirm the current list with each agency.',
  },
  {
    question: 'How do I keep track of bedspacers and payments?',
    answer:
      'Use software made for per-bed letting. PulseHub keeps occupancy true at the bed level, so a six-bed room with three bedspacers reads half full, and it produces one monthly bill per bedspacer covering bed rent plus a metered share of electricity, recurring water, and meals if included. It records payments rather than processing them: bedspacers pay you directly, you mark it paid, and a numbered receipt is issued. There is a 14-day free trial with no card.',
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
        { '@type': 'ListItem', position: 3, name: 'How to start a bedspace business in the Philippines', item: url },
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

export default function HowToStartBedspaceBusinessPhPost() {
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
              To start a bedspace business in the Philippines, fit shared rooms with double-deck beds and let each bed
              separately to one bedspacer by the month, register the business and secure your permits, set your per-bed rent
              and house rules, then advertise and run the beds like a small dorm.
            </strong>{' '}
            The whole model rests on one idea: you earn per occupied bed, not per room. Here is how to set it up and keep it
            running.
          </P>

          <H2 id="what">What a bedspace business is</H2>
          <P>
            A bedspace business rents out individual beds inside shared rooms rather than whole rooms or flats. Each tenant, a
            bedspacer, pays monthly for their bed, usually one bunk on a double-deck. It suits students and workers who want a
            cheap, flexible place near school or the office. Because several bedspacers share one room, a single space earns
            far more than letting it as one unit, as long as you keep the beds filled and the room comfortable.
          </P>

          <H2 id="beds">Set up the beds and rooms</H2>
          <P>
            Lay out each room for the number of beds it can hold without feeling cramped. Double-deck beds are the standard way
            to fit more bedspacers per room while leaving floor space to move.
          </P>
          <UL>
            <li><strong>Personal storage per tenant.</strong> A locker or cabinet for each bedspacer keeps belongings secure and cuts arguments over space.</li>
            <li><strong>Female-only and male-only rooms.</strong> Keep them clearly separated; many tenants and parents expect it.</li>
            <li><strong>AC and non-AC options.</strong> Offer both so budget tenants and those who want aircon each have a room.</li>
            <li><strong>Seater pricing.</strong> Set a rate by seat count and by AC or non-AC, so each room self-prices. A bed might sit around P3,500 to P6,000 a month depending on city and room type, but treat that as illustrative and check local rates.</li>
          </UL>

          <H2 id="compliance">Register and stay compliant</H2>
          <P>
            This is general information, not legal or tax advice. Confirm every requirement with your barangay, city hall and
            the agencies, since rules and fees differ by LGU and change over time.
          </P>
          <UL>
            <li><strong>DTI.</strong> Register your business name with DTI as a sole proprietor, or with SEC for a corporation or partnership.</li>
            <li><strong>Barangay clearance.</strong> Clear the business with the barangay where the beds operate.</li>
            <li><strong>BPLO permit.</strong> Get your Mayor&rsquo;s or Business Permit from the local Business Permits and Licensing Office.</li>
            <li><strong>BFP fire inspection.</strong> Pass the Bureau of Fire Protection check under the Fire Code.</li>
            <li><strong>BIR.</strong> Register with the BIR for taxes and official receipts, and follow any local dormitory or sanitation ordinances.</li>
          </UL>
          <P>
            If your beds are low-rent, a Rent Control Act may limit yearly increases, so check whether it applies to you.
            PulseHub helps you run the operation, but it does not file BIR taxes, secure permits, or replace a lawyer or
            accountant.
          </P>

          <H2 id="price">Price, deposits and house rules</H2>
          <P>
            Set each bed&rsquo;s rent against nearby bedspaces, then decide your advance and deposit. Record a deposit per
            bedspacer so it is clear what each person paid and what is settled at move-out. Write plain house rules on visitors,
            quiet hours, cleaning, cooking and electricity use, and have each bedspacer agree before moving in. Clear terms up
            front save you from most disputes later.
          </P>

          <H2 id="find">Find bedspacers</H2>
          <P>
            You advertise your own beds directly. A{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>free public listing page</A> for the property shows
            live bed availability, photos, prices and an application form, so enquirers see what is open and apply in one place.
            It is not a marketplace and does not sync to booking sites: it is your own shopfront link. Share it in local
            Facebook groups, on campus boards, and with anyone who refers tenants near your schools and offices.
          </P>

          <H2 id="run">Run it</H2>
          <P>
            Once beds spread across rooms and floors, notebooks stop keeping up. Software built for per-bed letting keeps every
            charge and vacancy straight.
          </P>
          <UL>
            <li><strong>One bill per bedspacer</strong> each month: bed rent plus a metered share of electricity (split by join dates), recurring water, and meals if the package includes food.</li>
            <li><strong>Bed-level occupancy</strong> kept true, so a six-bed room with three bedspacers reads half full and open beds show the day they free up.</li>
            <li><strong>Receipts and dues.</strong> PulseHub records payments rather than processing them: bedspacers pay you by cash, bank or e-wallet, you mark it paid, and it issues numbered, shareable receipts. Partial payments, carried-forward dues and discounts are tracked.</li>
            <li><strong>Deposits and WhatsApp reminders</strong> per resident, with a multi-branch view when you grow past one property.</li>
          </UL>
          <P>
            See <A href={routes.philippines}>PulseHub for the Philippines</A>, or read on: starting a full{' '}
            <A href={postPath('how-to-start-a-dormitory-business-philippines')}>dormitory business</A>,{' '}
            <A href={postPath('how-to-price-a-dormitory-bedspace-philippines')}>pricing your beds</A>, and our guide to the{' '}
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
        heading="Run your bedspaces the easy way"
        text="See PulseHub on your own beds: one bill per bedspacer, a metered electricity share and true bed-level occupancy. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
