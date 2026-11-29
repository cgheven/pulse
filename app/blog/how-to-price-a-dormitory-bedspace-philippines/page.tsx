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

const post = getBlogPost('how-to-price-a-dormitory-bedspace-philippines')!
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
    question: 'How do I price a dormitory bedspace in the Philippines?',
    answer:
      'Start from your own costs per bed, then check what nearby dormitories and bedspaces charge, and set a rent that covers costs and sits sensibly against the local market. Price each bed on its own merits, so an AC lower-deck bed can cost more than a non-AC upper-deck bed, and be clear about what the rent includes. Market rates vary by area, so this is general guidance, not a fixed figure.',
  },
  {
    question: 'Should I price per room or per bed?',
    answer:
      'Per bed. A bedspace business lets shared rooms by the bed, so pricing per bed is what matches how you earn. With seater pricing you set a price by the number of beds in a room and by AC or non-AC, so each room self-prices. That also lets you charge a little more for a lower deck or an AC room, which residents often prefer.',
  },
  {
    question: 'Should electricity be included in the rent or billed separately?',
    answer:
      'Either works, but be consistent and clear. A flat inclusive rent is simple but can leave you short in hot months when AC use climbs. Metering and splitting electricity by each resident&rsquo;s share, adjusted for join dates, keeps the bill fair and protects your margin. PulseHub can put bed rent and a metered electricity share on one monthly bill per resident.',
  },
  {
    question: 'How much deposit and advance should I ask for?',
    answer:
      'That is your decision and depends on local norms and your risk appetite. Many operators record a deposit plus an advance at move-in, then settle the deposit against the final bill at move-out. PulseHub records deposits per resident and settles them at move-out, and records payments rather than processing them, so the resident pays you directly and it is marked paid with a numbered receipt.',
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
        { '@type': 'ListItem', position: 3, name: 'How to price a dormitory bedspace in the Philippines', item: url },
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

export default function HowToPriceDormitoryBedspacePhPost() {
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
              Price a dormitory bedspace from the bottom up: start with your cost per bed, check the local market, then set
              a rent per bed that covers costs and fits what nearby dormitories charge.
            </strong>{' '}
            Pricing per bed, not per room, and being clear about what is included are what keep the business fair to
            residents and healthy for you. The figures below are illustrative, because real rates vary by area and room type.
          </P>

          <H2 id="costs">Start with your costs</H2>
          <P>
            You cannot price a bed until you know what it costs you. Take your monthly costs, rent or mortgage, utilities,
            staff, maintenance and any meals, and work out a rough cost per bed per month. That floor tells you the rent
            below which a filled bed still loses money. Everything above it is margin, and it is the number you defend when a
            prospect asks for a discount. Costs climb with AC rooms and in hot months, so build a little headroom in rather
            than pricing to the bone.
          </P>

          <H2 id="market">Check the local market</H2>
          <P>
            Next, look outward. Visit or call nearby dormitories and bedspaces and note their price per bed in pesos, the
            room types they offer, and what each price includes. Pay attention to location, because beds near schools and
            near BPO offices often command different rents from the same building a few streets away. You are not copying a
            competitor; you are learning the range a resident expects to see, so your price lands as sensible rather than
            surprising.
          </P>

          <H2 id="per-bed">Price per bed, not per room</H2>
          <P>
            A bedspace business lets shared rooms by the bed, so your pricing should follow the bed. With seater pricing you
            set rates by the number of beds in a room and by AC or non-AC, and each room self-prices from there. That lets
            you reflect what residents actually value:
          </P>
          <UL>
            <li><strong>AC versus non-AC</strong>, with AC rooms priced higher to cover the extra electricity.</li>
            <li><strong>Upper versus lower deck</strong>, since a lower deck on a double-deck bed is usually preferred.</li>
            <li><strong>Room density</strong>, so a less crowded room can carry a higher per-bed rent than a packed one.</li>
          </UL>

          <H2 id="included">Decide what is included</H2>
          <P>
            Half of pricing is deciding what the rent covers. The common choices are a flat inclusive rate or a base rent
            plus metered extras. Electricity is the one to think hardest about: a flat rate is simple but risky when AC use
            spikes, while metering and splitting the cost by each resident&rsquo;s share, adjusted for join dates, keeps it
            fair. Water is often a small recurring charge, WiFi is usually included, and meals, if you provide them, should
            be priced to cover the food. Write down what is in and what is extra so there are no arguments later.
          </P>

          <H2 id="deposit">Deposit and advance</H2>
          <P>
            Most operators ask for a deposit and an advance at move-in. The deposit protects you against damage and unpaid
            dues; the advance covers the first period. Set the amounts to local norms and your own risk appetite, state them
            clearly, and record each deposit against the resident so it can be settled at move-out. Clear terms here prevent
            most of the disputes that happen when someone leaves.
          </P>

          <H2 id="occupancy">Adjust with occupancy</H2>
          <P>
            Pricing is not set once. Watch your occupancy and respond to it. When a room is consistently full with a
            waitlist, you may be underpricing and leaving money on the table. When beds sit empty for weeks, a high price is
            costing you more than a small discount would. The goal is the rent that keeps beds filled at the best rate the
            market will bear, reviewed as the seasons and local demand shift.
          </P>
          <P>
            <A href={routes.philippines}>PulseHub</A> supports seater pricing and the metered electricity split, puts bed
            rent and a metered share on one monthly bill per resident, and records deposits and payments with numbered
            receipts. It records payments rather than processing them, so there is no GCash, Maya or card gateway; the
            resident pays you directly and it is marked paid. See how{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>{' '}
            handles this, or compare tools in the{' '}
            <A href={postPath('best-dormitory-bedspace-software-philippines')}>best dormitory and bedspace software in the Philippines</A> guide.
            Pricing works hand in hand with your utility costs: see how to split the{' '}
            <A href={postPath('electricity-bill-per-bedspacer-philippines')}>electricity bill per bedspacer</A>.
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
        heading="Price per bed, bill it cleanly"
        text="Set seater pricing, split metered electricity and put it on one bill per resident. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
