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

const post = getBlogPost('how-to-manage-a-dormitory-philippines')!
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
    question: 'How do I track which beds are occupied in my dormitory?',
    answer:
      'Set up your property as floors, then rooms, then individual beds, and mark each bed occupied or vacant as residents move in and out. Because occupancy is kept at the bed level, a double-deck room that is half full reads as half full, and a vacancy shows the day it happens. That means you always know the real number of beds you can still let, instead of guessing from a notebook or a group chat.',
  },
  {
    question: 'Can PulseHub bill each bedspacer separately every month?',
    answer:
      'Yes. Every resident gets one automatic monthly bill that can combine bed rent, a metered share of electricity split by join dates, recurring water, and meals when they are included. Marking a payment as received issues a numbered receipt. PulseHub records payments, it does not process them, so the bedspacer still pays you directly in cash, by bank transfer or by e-wallet, and you mark it paid.',
  },
  {
    question: 'How does PulseHub handle house rules and complaints?',
    answer:
      'You attach your house rules to each property and record that a resident has accepted them, so there is a clear log of who agreed to what. Residents can raise complaints through a QR code or short code, which gives you one place to see issues instead of scattered messages. This helps you run the dormitory consistently, but it does not replace a lawyer or a formal legal process.',
  },
  {
    question: 'Do I need separate software for each dormitory branch?',
    answer:
      'No. PulseHub supports a multi-branch portfolio, so several dormitories sit under one account with an All Branches view across them. You can still open a single branch to work on its beds, residents and bills. There is a 14-day free trial with no card required, so you can set up one property and see how it fits before you add the rest.',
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
        { '@type': 'ListItem', position: 3, name: 'How to manage a dormitory in the Philippines', item: url },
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

export default function HowToManageADormitoryPhPost() {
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
              Managing a dormitory well comes down to three habits: knowing exactly which beds are filled, billing each
              bedspacer the right amount on time, and chasing dues without the awkward back-and-forth.
            </strong>{' '}
            A dormitory near schools and BPO offices can turn over dozens of double-deck beds in a month, and a notebook
            rarely keeps up. Here is how to run the day-to-day with <A href={routes.philippines}>PulseHub</A> doing the
            repetitive parts for you.
          </P>

          <H2 id="beds">Keep every bed accounted for</H2>
          <P>
            Set your property up the way it physically exists: floors, then rooms, then individual beds. A room with
            double-deck beds is simply a room with several beds, each with its own resident. When someone moves out, you
            mark that bed vacant and the vacancy shows the day it happens, so you are never letting a bed you have already
            promised to someone else.
          </P>
          <UL>
            <li><strong>Bed-level occupancy</strong>, so a half-full room reads as half-full, not just &ldquo;a room with space&rdquo;.</li>
            <li><strong>Seater pricing per seat count</strong> and AC or non-AC, so a four-bed room and a six-bed room carry their own rates.</li>
            <li><strong>A clear count</strong> of how many beds are still open across the whole building.</li>
          </UL>

          <H2 id="bill">Bill each bedspacer every month</H2>
          <P>
            Instead of writing out separate charges by hand, PulseHub produces one automatic monthly bill per resident. It
            can combine bed rent, a metered share of electricity split by join dates, and recurring water into a single
            amount in pesos, for example P6,000, with meals added when they are included. Because the electricity share is
            split by when each person joined, a bedspacer who moved in mid-month is not charged as if they were there the
            whole time.
          </P>
          <P>
            When a resident pays, you mark the bill paid and PulseHub issues a numbered receipt. You can share a single-use
            receipt link if they want proof on their phone. It is worth being clear: PulseHub records payments, it is not a
            payment gateway, so the money still comes to you directly.
          </P>

          <H2 id="dues">Chase dues without the awkwardness</H2>
          <P>
            The hardest part of running a dormitory is often reminding people to pay without souring the relationship.
            PulseHub sends automated reminders that are WhatsApp-first, so the nudge goes out on its own instead of you
            texting each bedspacer. Ask Pulse, a paid add-on, can go further and answer resident questions and send
            reminders on your behalf.
          </P>
          <P>
            Partial payments are kept as installments, and any remaining dues are carried forward as one running balance,
            so a resident who pays half now and half next week still shows a single, accurate figure owed. The reminders
            record the payment story; they do not process the payment.
          </P>

          <H2 id="rules">Set and enforce house rules</H2>
          <P>
            Quiet hours, visitors, cooking and cleanliness all go smoother when the rules are written down and agreed to
            up front. You attach per-property house rules and record each resident&rsquo;s acceptance, so there is a log of
            who agreed to what. When something goes wrong, residents raise it through a QR code or short code, giving you
            one complaints channel instead of a dozen private chats. This keeps the house running fairly, but it is general
            help, not legal advice.
          </P>

          <H2 id="movement">Handle move-ins and move-outs</H2>
          <P>
            Bedspacers come and go constantly, and deposits are where disputes usually start. PulseHub records a deposit
            per resident when they move in and settles it against their final bill at move-out, so the closing figure is
            transparent. The moment a bed frees up, it reads as vacant and is ready to advertise again, which keeps your
            turnover tight.
          </P>

          <H2 id="overview">See the whole business</H2>
          <P>
            A dashboard shows what you have collected, what is still outstanding, and your occupancy, with arrears visible
            per resident so you know exactly who to follow up. If you run more than one dormitory, the multi-branch
            portfolio and All Branches view let you see every property at once or drill into a single one. For the full
            picture of what the platform does, see the{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>{' '}
            overview, or the{' '}
            <A href={postPath('best-dormitory-bedspace-software-philippines')}>best dormitory and bedspace software for the Philippines</A>.
            For the parts that trip operators up most, see how to{' '}
            <A href={postPath('electricity-bill-per-bedspacer-philippines')}>split the electricity bill per bedspacer</A>,{' '}
            <A href={postPath('water-charges-per-resident-dormitory-philippines')}>charge water per resident</A>, run{' '}
            <A href={postPath('paperless-admission-and-checkout-dormitory-philippines')}>paperless admission and checkout</A>,{' '}
            <A href={postPath('how-to-collect-rent-dormitory-philippines')}>collect rent</A>, give residents a{' '}
            <A href={postPath('resident-portal-dormitory-philippines')}>resident portal</A>, and set{' '}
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
        heading="Run your dormitory without the paperwork"
        text="See PulseHub manage your beds, bills and residents in one place. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
