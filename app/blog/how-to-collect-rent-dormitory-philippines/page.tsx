import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { CtaBand } from '@/components/cta-band'
import { FaqList } from '@/components/faq-list'
import { ProductScreenshot } from '@/components/feature-showcase'
import SiteShell from '@/components/site-shell'
import { BLOG_BASE, formatBlogDate, getBlogPost, postPath } from '@/lib/blog'
import { routes } from '@/lib/navigation'
import { philippinesScreenshots as shots } from '@/lib/screenshots'
import { jsonLdScript, pageMetadata } from '@/lib/seo'
import { SITE_NAME, SITE_URL } from '@/lib/site'

const post = getBlogPost('how-to-collect-rent-dormitory-philippines')!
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
    question: 'How do I collect rent from bedspacers reliably?',
    answer:
      'Make the amount and due date clear with one monthly bill per resident, remind them before the due date, and record every payment the moment it lands. PulseHub automates the bill and the WhatsApp-first reminders, then lets you mark each payment received so a numbered receipt goes out. The bedspacer pays you directly in cash, by bank transfer or by e-wallet, and you keep a clean record of who has paid.',
  },
  {
    question: 'How do bedspacers pay their rent?',
    answer:
      'The resident pays you directly through whatever method you both use, in cash, by bank transfer or by e-wallet, and you mark the bill paid, which issues a numbered receipt. That keeps a clean, accurate record of who has paid and when, with every receipt on file and a shareable link if the resident wants one on their phone.',
  },
  {
    question: 'How are partial payments handled?',
    answer:
      'Partial payments are kept as installments against the bill, and any amount still owed is carried forward as one running balance. So a bedspacer who pays part of the rent now and the rest later always shows a single, accurate figure owed, rather than several loose entries. You can also apply discounts where you choose to, and every recorded payment produces a numbered receipt.',
  },
  {
    question: 'How do I keep track of who still owes rent?',
    answer:
      'The dashboard shows what you have collected, what is outstanding and your occupancy, with arrears visible per resident. That means you can see at a glance which bedspacers are behind and by how much, instead of totting it up by hand. With the multi-branch view you can do this across several dormitories or focus on one at a time.',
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
        { '@type': 'ListItem', position: 3, name: 'How to collect rent for a dormitory in the Philippines', item: url },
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

export default function HowToCollectRentDormitoryPhPost() {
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
              Collecting rent reliably in a dormitory is less about chasing people and more about removing the excuses: a
              clear amount, a known due date, a reminder before it is late, and a receipt the moment it is paid.
            </strong>{' '}
            In a bedspacer setup near schools and BPO offices, where dozens of residents share double-deck rooms, those
            small frictions add up fast. Here is how to collect rent cleanly with{' '}
            <A href={routes.philippines}>PulseHub</A>.
          </P>

          <H2 id="clear">Make the amount and due date clear</H2>
          <P>
            Most late payments start with confusion over how much is owed. PulseHub gives each bedspacer one monthly bill
            that combines bed rent, a metered share of electricity split by join dates, and recurring water into a single
            figure in pesos, for example P6,000. One number, one due date, no arguments about what the extra charges were
            for. Because the bill is the same every month, residents know what to expect and can plan for it.
          </P>

          <H2 id="remind">Remind before it is late</H2>
          <P>
            A reminder a few days before the due date collects far more rent than a reminder after it. PulseHub sends
            automated reminders that are WhatsApp-first, so the nudge reaches residents where they already read messages,
            without you typing each one. Ask Pulse, a paid add-on, can answer resident questions and send reminders for
            you, which takes the repetitive chasing off your plate entirely.
          </P>

          <H2 id="record">Record every payment, including partial ones</H2>
          <P>
            When a bedspacer pays, you mark the bill received and PulseHub issues a numbered receipt, with a single-use
            shareable link if they want it on their phone. Residents pay you directly in cash, by bank transfer or by
            e-wallet, and you log it.
          </P>
          <UL>
            <li><strong>Partial payments</strong> are kept as installments against the bill.</li>
            <li><strong>Remaining dues</strong> carry forward as one running balance.</li>
            <li><strong>Discounts</strong> can be applied where you choose, and every entry still produces a receipt.</li>
          </UL>

          <figure className="mx-auto mt-10 max-w-xs">
            <ProductScreenshot
              src={shots.receipt.src}
              alt={shots.receipt.alt}
              width={shots.receipt.width}
              height={shots.receipt.height}
              label="PulseHub · numbered receipt, in pesos"
              sizes="(max-width: 640px) calc(100vw - 2rem), 20rem"
            />
            <figcaption className="mt-3 text-center font-mono text-xs uppercase tracking-wide text-muted-foreground">
              Every recorded payment produces a numbered receipt
            </figcaption>
          </figure>

          <H2 id="late">Handle late payers fairly</H2>
          <P>
            A reasonable, clearly stated late fee encourages people to pay on time. PulseHub does not add late fees for you,
            but it shows exactly who is overdue and by how much, so you can apply and communicate your own fee consistently.
            As general information, not legal advice, it is worth knowing that courts can treat excessive or punitive
            penalties as unenforceable, so keeping late fees modest and transparent protects you more than a large number
            that may not hold up. For anything contentious, check with a lawyer; PulseHub helps you run the business, it
            does not replace one.
          </P>

          <H2 id="deposits">Keep deposits and running dues straight</H2>
          <P>
            Deposits are recorded per resident when they move in and settled against the final bill at move-out, so the
            closing figure is clear and there is less room for dispute. Meanwhile, any unpaid rent sits in that one running
            balance per resident, so a bedspacer&rsquo;s deposit, installments and outstanding dues are never tangled
            together by accident.
          </P>

          <H2 id="overview">See who owes what at a glance</H2>
          <P>
            The dashboard shows collected, outstanding and occupancy, with arrears visible per resident, so you can see
            exactly who is behind and by how much before it becomes a bigger problem. If you run several dormitories, the
            multi-branch view lets you check them all or focus on one. For the full feature set, see the{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>{' '}
            overview, or the{' '}
            <A href={postPath('best-dormitory-bedspace-software-philippines')}>best dormitory and bedspace software for the Philippines</A>.
            Collecting rent is one piece of the job: see the wider guide to{' '}
            <A href={postPath('how-to-manage-a-dormitory-philippines')}>managing a dormitory</A> and setting{' '}
            <A href={postPath('dormitory-house-rules-philippines')}>house rules</A>.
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
        heading="Collect dormitory rent without the chasing"
        text="See PulseHub bill your bedspacers, send reminders and record every payment. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
