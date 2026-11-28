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

const post = getBlogPost('water-charges-per-resident-dormitory-philippines')!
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
    question: 'How should I charge water in a dormitory or bedspace?',
    answer:
      'Most operators charge water as a flat recurring amount per resident, because household water usage is hard to attribute to one person and a shared bathroom serves everyone. A per-head recurring charge is simple and predictable. If you have a reliable sub-meter per room you can split by the room reading instead, but for water the flat per-resident charge is the common, defensible approach.',
  },
  {
    question: 'Is a flat water charge per resident fair?',
    answer:
      'For water it is usually the fairest practical option. Unlike electricity, where one room can clearly use more than another, water from shared bathrooms and a shared kitchen is hard to pin to individuals. A modest flat charge per resident spreads the cost evenly and is easy to explain. The main exception is someone who was away for most of the month, which you can handle with a discount or by adjusting their charge.',
  },
  {
    question: 'How do I handle a resident who was away for weeks?',
    answer:
      'If a resident was genuinely away for a long stretch, you can apply a discount on their bill for that period rather than charging the full flat water amount. PulseHub supports discounts on a resident&rsquo;s bill, so you can reduce the water line for the time they were not using the dormitory without rewriting the whole charge structure.',
  },
  {
    question: 'Does the water charge show up on the resident&rsquo;s bill?',
    answer:
      'Yes. In PulseHub water is a recurring per-resident charge that is folded into the one automatic monthly bill alongside rent, the metered electricity share and meals if the package includes food. It appears as its own line, and the bill comes with a numbered receipt and a shareable receipt link, so the resident can see exactly what the water charge was.',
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
        { '@type': 'ListItem', position: 3, name: 'Water charges per resident in the Philippines', item: url },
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

export default function WaterChargesPerResidentPhPost() {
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
              For most dormitories and bedspaces, the fairest practical way to charge water is a flat recurring amount per
              resident, because shared bathrooms and a shared kitchen make per-person water usage almost impossible to
              measure.
            </strong>{' '}
            Electricity you can meter per room; water, in practice, you spread. Here is how to set it, keep it fair, and
            keep it off a separate chit.
          </P>

          <H2 id="per-head-or-meter">Per head or by sub-meter?</H2>
          <P>
            The fairness trade-off for water is different from electricity. With electricity a room sub-meter tells you
            exactly what that room burned, so a metered split is clearly fair. Water is messier: it comes from shared
            bathrooms, a shared kitchen and common taps, and there is rarely a clean per-room meter that reflects who used
            what.
          </P>
          <P>
            So two options are on the table. If you happen to have a reliable water sub-meter per room, you can split by the
            room reading the same way you would electricity. For most operators that meter does not exist, and the practical
            choice is a flat recurring charge per resident. It is predictable for residents and simple for you to run.
          </P>

          <H2 id="disputes">What tends to cause disputes</H2>
          <P>
            Water charges rarely blow up over the amount itself, which is usually modest. They blow up over perceived
            unfairness. A couple of patterns come up again and again.
          </P>
          <UL>
            <li><strong>A flat charge when usage clearly differs</strong>, for example a resident who is out at work all day paying the same as someone home all day.</li>
            <li><strong>People who were away</strong> for weeks still being charged the full water amount for the month.</li>
            <li><strong>A charge that appears from nowhere</strong>, with no line on a bill explaining what it is for.</li>
          </UL>
          <P>
            The first is mostly unavoidable with shared water and is why the charge should stay modest. The second you can
            handle with a discount for the time a resident was away. The third is the easiest to fix: make the charge
            visible on the bill.
          </P>

          <H2 id="recurring">Bill water as a recurring charge</H2>
          <P>
            The clean way to run water is as a recurring per-resident charge that is folded into the one monthly bill, not
            collected separately in cash. In{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>PulseHub</A>, water is set up as a recurring charge
            so it lands on each resident&rsquo;s single automatic monthly bill alongside rent and their metered electricity
            share, and meals if the package includes food.
          </P>
          <P>
            Because it is on the one bill, there is no second collection to chase and no handwritten receipt to lose. If a
            resident was genuinely away for a long stretch, you can apply a discount on their bill for that period instead
            of charging the full flat amount. PulseHub records the payment once the resident pays you directly; it does not
            process the payment, so there is no GCash, Maya or card processing inside the app. The resident pays you, and you
            mark it paid.
          </P>

          <H2 id="transparent">Keep it transparent</H2>
          <P>
            Transparency is what keeps the water charge from becoming a monthly argument. When the amount shows as its own
            line on the bill, with a numbered receipt and a shareable receipt link, residents can see exactly what they paid
            for water and stop wondering whether it was invented.
          </P>
          <P>
            That visibility is worth more than shaving a few pesos off the amount. A resident who can see the line, the
            total and the receipt trusts the bill, and a trusted bill gets paid on time. For how electricity is metered and
            split on that same bill, see{' '}
            <A href={postPath('electricity-bill-per-bedspacer-philippines')}>electricity bill per bedspacer</A>, and for the
            wider operation, read{' '}
            <A href={postPath('how-to-manage-a-dormitory-philippines')}>how to manage a dormitory</A>. This is general
            information, not legal advice.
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
        heading="Put water on the one monthly bill"
        text="Charge water as a recurring per-resident line that shows on every bill and receipt. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
