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

const post = getBlogPost('dormitory-house-rules-philippines')!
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
    question: 'What house rules should a Philippine dormitory have?',
    answer:
      'Most dormitories and bedspaces set gate or curfew hours, a visitor policy, quiet hours, cleanliness and shared-space duties, rules on cooking and electricity use, a line on smoking and drinking, and clear safety and fire-exit instructions. Keep each rule specific and reasonable. Rules that are too strict drive residents away, while vague rules invite disputes you cannot settle fairly.',
  },
  {
    question: 'Are dormitory house rules legally binding on residents?',
    answer:
      'As general information, house rules are usually treated as part of the agreement once the resident has accepted them, which is why many operators attach the rules to the bedspace agreement and have the resident accept both together. This is not legal advice. A Philippine lawyer should confirm what is enforceable, and local LGU ordinances or the Rent Control Act may affect what you can require, so check what applies to your property.',
  },
  {
    question: 'Can I evict a resident for breaking house rules?',
    answer:
      'Breaking the rules can be grounds to end an agreement, but eviction in the Philippines is a legal process, not something you handle by changing a lock or removing belongings. The fair and lawful path is written warnings, a chance to correct the behaviour, and proper legal steps if it continues. This is general information, not legal advice; consult a Philippine lawyer before acting.',
  },
  {
    question: 'How does PulseHub help with house rules?',
    answer:
      'PulseHub records each resident’s acceptance of your per-property terms and house rules with a recorded timestamp, and stores the agreement and any uploaded documents, so you always know who accepted which version and when. It also runs a complaints channel through a wall QR code or short public code and sends announcements. It does not draft or validate legal documents and is not a legal service.',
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
        { '@type': 'ListItem', position: 3, name: 'Dormitory house rules in the Philippines', item: url },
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

export default function DormitoryHouseRulesPhPost() {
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
              Good dormitory house rules in the Philippines are specific, reasonable and written down, and they work best
              when every resident accepts them as part of the agreement before move-in.
            </strong>{' '}
            This guide covers the rules most bedspaces set, how to make them stick, and how to enforce them without landing
            in a dispute. It is general information, not legal advice.
          </P>

          <H2 id="why">Why house rules matter</H2>
          <P>
            House rules set the day-to-day terms of shared living, and getting the balance right is harder than it looks.
            Rules that are too strict, with harsh penalties or a punishing curfew, push good residents to the dormitory
            down the road, and a bedspace is only profitable when it stays full. Rules that are too lax invite the opposite
            problem: damaged shared rooms, late-night noise, unpaid utilities and arguments between bedspacers that you end
            up refereeing with nothing in writing to lean on. Clear, fair rules protect the resident and the operator at
            once, and they give you a calm, consistent answer when something goes wrong.
          </P>

          <H2 id="rules">The rules most dormitories set</H2>
          <P>
            You do not need a long rulebook. You need the handful of rules that actually prevent the disputes bedspaces run
            into. Most Philippine operators cover:
          </P>
          <UL>
            <li><strong>Gate and curfew hours.</strong> When the gate is locked and how late-arriving residents get in; keep it workable for shift workers.</li>
            <li><strong>Visitors.</strong> Whether guests are allowed, where, until when, and whether overnight stays are permitted at all.</li>
            <li><strong>Quiet hours.</strong> This matters most where night-shift BPO bedspacers sleep during the day, so quiet hours may need to run in the daytime too.</li>
            <li><strong>Cleanliness and shared duties.</strong> Who cleans the shared room, bathroom and kitchen, and how often.</li>
            <li><strong>Cooking and electricity use.</strong> Where cooking is allowed and which appliances are permitted, so one resident&rsquo;s rice cooker and aircon do not blow the load.</li>
            <li><strong>Smoking and drinking.</strong> Where each is allowed, if at all, and any limits inside shared rooms.</li>
            <li><strong>Safety and fire exits.</strong> Keeping exits clear, no tampering with wiring, and what to do in an emergency.</li>
          </UL>

          <H2 id="agreement">Make the rules part of the agreement</H2>
          <P>
            Rules pinned to a wall are easy to ignore. The stronger approach is to incorporate the house rules into the
            bedspace agreement by reference, so the resident accepts the agreement and the rules together. As general
            information, once a resident has accepted them the rules are usually treated as binding, which gives you
            something concrete to point to later. This is where <A href={routes.philippines}>PulseHub</A> helps: it records
            each resident&rsquo;s acceptance of your per-property terms and house rules with a recorded timestamp, and stores
            the agreement, so you always know who accepted which version and when. It does not draft the rules or judge
            whether they are enforceable; that is your call, and your lawyer&rsquo;s.
          </P>

          <H2 id="enforce">Enforce them fairly</H2>
          <P>
            Fair enforcement is what keeps rules credible. Apply them the same way to everyone, and give residents a chance
            to correct behaviour before you move to end an agreement. A sensible pattern is a verbal reminder, then a
            written warning, then, only if the problem continues, the formal steps to end the stay. Eviction in the
            Philippines is a legal process: you cannot simply change a lock, cut power or remove belongings. Due process
            matters, and acting outside it can expose you to liability. This is general information, not legal advice, so
            consult a Philippine lawyer before terminating any agreement, and check whether local LGU ordinances or the
            Rent Control Act apply to your property.
          </P>

          <H2 id="complaints">Handle complaints</H2>
          <P>
            Most rule problems surface first as complaints: noise, a blocked bathroom, a visitor who overstayed. Give
            residents an easy, low-friction way to raise them. PulseHub runs a complaints channel through a wall QR code or
            a short public code a resident can use from their phone, so issues reach you directly instead of turning into
            arguments in the hallway, and you can send announcements back out when a rule changes or a reminder is due. For
            the agreement side, see our guide to the{' '}
            <A href={postPath('dormitory-contract-philippines')}>dormitory contract in the Philippines</A>, and for the
            wider operation, read about{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>.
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
        heading="Record house rules your residents actually accept"
        text="PulseHub records resident acceptance of your house rules with a timestamp and runs your complaints channel. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
