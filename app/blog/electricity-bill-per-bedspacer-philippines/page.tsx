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

const post = getBlogPost('electricity-bill-per-bedspacer-philippines')!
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
    question: 'How do you split an electricity bill per bedspacer?',
    answer:
      'Read the room sub-meter, multiply the consumption by your property tariff to get the room total, then divide that total across the residents in the room. The fair way is to split by the days each person was actually in the room during the billing period, not a flat amount per head, because people move in and out mid-month. PulseHub reads the amount from the meter reading and tariff and splits it by join dates automatically.',
  },
  {
    question: 'Flat per head or a metered split, which is fairer?',
    answer:
      'A flat per-head split is simple but it over-charges anyone who joined late or was away, and residents notice. A metered split based on the sub-meter reading charges the room for exactly what it used, and splitting that by days each person was present keeps it fair when occupancy changes. The metered, day-weighted split is fairer and easier to defend when a resident asks why their share is what it is.',
  },
  {
    question: 'How do you handle a bedspacer who moves in mid-month?',
    answer:
      'They should only pay for the days they were in the room. A flat per-head split charges a mid-month arrival the same as someone who was there the whole period, which is unfair. PulseHub splits the room total by each resident&rsquo;s join date, so a person who moved in halfway through pays for roughly half the period and the earlier residents cover the rest.',
  },
  {
    question: 'Does PulseHub calculate the electricity share automatically?',
    answer:
      'Yes. You enter the sub-meter reading and your property tariff, and PulseHub works out the room total and splits it across residents by their join dates, with the meter photo kept on record. It lands the share on each resident&rsquo;s single monthly bill. It records the payment once the resident pays you directly; it does not process the payment itself, so there is no GCash or card processing inside the app.',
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
        { '@type': 'ListItem', position: 3, name: 'Electricity bill per bedspacer in the Philippines', item: url },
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

export default function ElectricityBillPerBedspacerPhPost() {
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
              To bill each bedspacer for electricity fairly, read the room&rsquo;s sub-meter, multiply the consumption by
              your property tariff to get the room total, then split that total by the days each resident was actually in
              the room, not a flat amount per head.
            </strong>{' '}
            That is the whole job, and it is the chore most operators dread every month. Here is how to do it cleanly, and
            how to stop doing it by hand.
          </P>

          <H2 id="painful">Why splitting the kuryente is so painful</H2>
          <P>
            If you run a bedspace or dormitory, the monthly electricity split is where the arguments start. Most operators
            do it in Excel: copy last month&rsquo;s sheet, type in the new meter numbers, work out the room total, then
            divide it across the residents. It is slow, and it breaks the moment anyone moves in or out part-way through the
            month.
          </P>
          <P>
            The usual shortcut, dividing the room bill flat per head, feels fair until you look closely. It over-charges the
            person who joined on the 20th and under-charges the person who was there since the 1st. Residents who do the
            maths feel cheated, and you end up defending a number you half-guessed. A fair split has to account for who was
            actually in the room, and for how long.
          </P>

          <H2 id="read-meter">Read the sub-meter and apply your tariff</H2>
          <P>
            Start with the room, not the person. If each room has its own electricity sub-meter, the room total is simple:
            consumption this period multiplied by your property tariff. Say a room used 120 units and your rate is P12 per
            unit, the room owes P1,440 for the period. Those numbers are illustrative; use your own meter reading and your
            own rate.
          </P>
          <P>
            The tariff is a property-level setting, so you set it once and reuse it for every room. In{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>PulseHub</A> you enter the sub-meter reading and
            the bill is the reading times your property tariff, calculated for you. No per-room formula to copy, no cell to
            fat-finger.
          </P>

          <H2 id="split-by-days">Split by days, not flat per head</H2>
          <P>
            Once you have the room total, the fair split is by days present, not an equal slice per person. Each resident
            pays for the days they were actually in that room during the billing period. Someone there the whole month
            carries a full share; someone who moved in halfway carries roughly half.
          </P>
          <UL>
            <li><strong>Flat per head</strong> ignores move-in dates and over-charges late arrivals.</li>
            <li><strong>Split by days</strong> charges each resident in proportion to the time they occupied the bed.</li>
            <li><strong>PulseHub does this automatically</strong>, splitting the room total across residents by their join dates, so you never work out the proportions by hand.</li>
          </UL>

          <H2 id="proof">Keep proof and fix mistakes</H2>
          <P>
            Disputes end faster when there is evidence. Keep a photo of the sub-meter on record with each reading, so if a
            resident questions their share you can show the number the bill came from. It also protects you: the reading is
            dated and attached, not something you have to remember.
          </P>
          <P>
            Mistakes happen, and a wrong reading should be easy to undo. If you typed a digit wrong or read the wrong meter,
            correct the reading and re-price with &ldquo;Fix readings&rdquo;, and the shares recalculate from the corrected
            number. You are not rebuilding a spreadsheet; you are fixing one value and letting the split redo itself.
          </P>

          <H2 id="one-bill">Put it on one monthly bill</H2>
          <P>
            The electricity share should not be a separate chit the resident has to chase. It belongs on the same monthly
            bill as their rent and water, as one number they owe. PulseHub generates one automatic monthly bill per
            resident that folds in rent, their metered electricity share, water, and meals if the package includes food,
            with a numbered receipt and a shareable receipt link.
          </P>
          <P>
            To be clear about what the software does and does not do: PulseHub computes and splits the electricity share and
            records the payment once the resident pays you directly. It does not process the payment, so there is no GCash,
            Maya or card processing inside the app; the resident pays you, and you mark it paid. For how water fits onto the
            same bill, see{' '}
            <A href={postPath('water-charges-per-resident-dormitory-philippines')}>water charges per resident</A>, and for
            setting your overall rate, read{' '}
            <A href={postPath('how-to-price-a-dormitory-bedspace-philippines')}>how to price a dormitory bedspace</A>.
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
        heading="Stop splitting the electricity bill by hand"
        text="Enter one meter reading and let PulseHub split the share by join dates onto each resident&rsquo;s bill. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
