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

const post = getBlogPost('dormitory-contract-philippines')!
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
    question: 'Is a bedspace agreement the same as a lease?',
    answer:
      'As general information, if the occupant pays to use the space, the arrangement is usually treated as a lease even when you call it a bedspace or dormitory agreement. The label does not change the substance. That matters because tenant protections can apply, and local LGU rules and the Rent Control Act may too. This is not legal advice, so have a Philippine lawyer confirm how your specific arrangement is classified.',
  },
  {
    question: 'What should a dormitory contract include?',
    answer:
      'At a minimum: the parties, the specific bed or room let, the term, the rent amount and due date, the deposit and the terms for refunding it, how utilities are handled, the house rules incorporated by reference, and the grounds and process for ending the agreement. Keep the figures specific and leave nothing important to a verbal understanding. A lawyer should review the finished document before you use it.',
  },
  {
    question: 'How much deposit and advance can I ask for?',
    answer:
      'Many operators ask for a deposit plus an advance, but the amounts you can charge, and the terms for returning the deposit, can be affected by the Rent Control Act for lower-rent units and by local rules. This is general information, not legal advice. Do not rely on a figure from another property; confirm what applies to your rent level and location, and set the deposit and refund terms in writing in the agreement.',
  },
  {
    question: 'Does PulseHub create the contract for me?',
    answer:
      'No. PulseHub does not draft or validate legal documents and is not a contract-drafting or legal service. What it does is record each resident’s acceptance of your per-property terms and conditions with a recorded timestamp, and store the agreement and any uploaded documents, so you keep a clear, dated record of who accepted what. Your contract itself should be prepared and reviewed with a Philippine lawyer.',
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
        { '@type': 'ListItem', position: 3, name: 'Dormitory contract in the Philippines', item: url },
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

export default function DormitoryContractPhPost() {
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
              A dormitory or bedspacer agreement should put the whole arrangement in writing: who, which bed, for how long,
              at what rent and deposit, on what rules, and how it ends.
            </strong>{' '}
            Below is what a solid agreement usually covers, and why having a Philippine lawyer review it is worth the cost.
            This is general information, not legal advice.
          </P>

          <H2 id="is-it-a-lease">Is a dormitory agreement a lease?</H2>
          <P>
            Operators often assume a bedspace is something lighter than a lease. As general information, that assumption is
            risky. If the occupant pays to use the space, the arrangement is generally treated as a lease even if you call
            it a bedspace agreement, a dormitory agreement or a boarding arrangement. The name on the document does not
            change the substance. The practical consequence is that tenant protections can apply, so you cannot treat a
            resident as a casual guest you can ask to leave at will. Have a lawyer confirm how your specific setup is
            classified.
          </P>

          <H2 id="what-to-include">What to include</H2>
          <P>
            A clear agreement heads off most disputes before they start. Most dormitory agreements cover:
          </P>
          <UL>
            <li><strong>The parties.</strong> The operator or owner and the named resident.</li>
            <li><strong>The specific bed or room.</strong> Exactly what is being let, not just &ldquo;a space&rdquo; in the dormitory.</li>
            <li><strong>The term.</strong> Start date and whether it runs monthly, for a fixed period, or rolling.</li>
            <li><strong>Rent amount and due date.</strong> How much, in pesos, and the day it falls due each period.</li>
            <li><strong>Deposit and refund terms.</strong> The amount held and the conditions under which it is returned.</li>
            <li><strong>Utilities.</strong> What is included, what is metered or shared, and how a share is worked out.</li>
            <li><strong>House rules by reference.</strong> The rules attached and accepted as part of the agreement.</li>
            <li><strong>Grounds and process for termination.</strong> What ends the agreement and the steps each side follows.</li>
          </UL>

          <H2 id="deposit">Deposit and advance</H2>
          <P>
            The deposit and any advance are where disagreements cluster at move-out, so spell them out. State the amount,
            what the deposit can be used for, and the timeline for returning the balance after the resident leaves. Be
            careful with the figures: the amounts you can charge and the deposit terms can be affected by the Rent Control
            Act for lower-rent units and by local LGU rules. Do not copy a number from another property. Confirm what
            applies to your rent level and location, and write the agreed terms into the document.
          </P>

          <H2 id="attach-rules">Attach the house rules</H2>
          <P>
            The agreement sets the money and the term; the{' '}
            <A href={postPath('dormitory-house-rules-philippines')}>house rules</A> govern daily living. Attach the rules to
            the agreement and have the resident accept both together, so curfew, visitors, quiet hours and the rest are part
            of what they agreed to, not a separate notice they can claim they never saw.
          </P>

          <H2 id="recorded-copy">Keep a recorded, accepted copy</H2>
          <P>
            Whatever your lawyer prepares, you want proof that the resident actually accepted it. This is where{' '}
            <A href={routes.philippines}>PulseHub</A> fits: it records each resident&rsquo;s acceptance of your per-property
            terms with a recorded timestamp and stores the agreement and any uploaded documents, so you keep a clear, dated
            record of who accepted which version. To be plain about the limits, PulseHub does not draft the contract, does
            not validate it, does not verify IDs, and records payments rather than processing them, so it is not a payment
            gateway. For the wider picture, see{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>.
          </P>

          <H2 id="have-it-reviewed">Have it reviewed</H2>
          <P>
            None of the above is legal advice. A Philippine lawyer should review your agreement before you use it, because
            the details that make a contract enforceable, and the protections that apply to residents, depend on facts this
            guide cannot see. Remember too that the Rent Control Act can cap increases on lower-rent units and that local
            LGU ordinances may apply, so confirm what covers your property rather than assuming. The small cost of a review
            is cheaper than a dispute over a contract that does not hold up.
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
        heading="Keep a dated record of every accepted agreement"
        text="PulseHub records resident acceptance of your per-property terms with a timestamp and stores the documents. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
