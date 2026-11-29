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

const post = getBlogPost('bpo-worker-dormitory-philippines')!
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
    question: 'How do I handle workers who move in mid-month?',
    answer:
      'Pro-rate the first month so a worker who arrives mid-month pays only for the nights they stay, then bill a full month from the next cycle. In PulseHub each resident is tracked at the bed level with their own join date, and the metered electricity share is split by those join dates, so a late arrival is not charged for days before they moved in. This matters for worker dormitories because staff start jobs on their own schedule and often arrive between shifts rather than on a fixed calendar.',
  },
  {
    question: 'Does PulseHub collect rent or process GCash and Maya payments?',
    answer:
      'No. PulseHub records payments; it is not a payment gateway and does not process GCash, Maya or card transactions. Workers pay you directly by whatever method you agree, and you mark each payment received, which produces a numbered receipt. Partial payments are allowed and any balance carries forward as dues, so an instalment payer always has a clear running total. WhatsApp-first reminders go out when rent is due, which suits shift workers who check messages between shifts rather than during office hours.',
  },
  {
    question: 'Can one platform run dormitories near several different BPO hubs?',
    answer:
      'Yes. If you operate more than one worker dormitory you can keep them all in a single multi-branch portfolio and switch to an All Branches view to see occupancy and collections across every site at once, or drill into one. Each property stays organized by floors, rooms and beds, so bed-level occupancy stays accurate at each location even as you add sites near new hubs.',
  },
  {
    question: 'What should I expect when billing night-shift workers?',
    answer:
      'One monthly bill per worker keeps it manageable: bed rent, a metered share of electricity split by join dates, recurring water, and meals if you include them, all on a single statement. Quiet hours for daytime sleeping and security at all hours are part of the service, so expect check-ins and payments at odd times. PulseHub helps you run the operation; it does not file taxes, secure permits, or replace a lawyer or accountant, so confirm any requirements that apply to you.',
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
        { '@type': 'ListItem', position: 3, name: 'BPO worker dormitory in the Philippines', item: url },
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

export default function BpoWorkerDormitoryPhPost() {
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
              If you already run a BPO or worker dormitory in the Philippines, the software you choose has to fit the shift,
              not the semester. Workers move in mid-month, sleep by day and pay between shifts, so you need per-bed admission,
              pro-rated first months and reminders that reach them on WhatsApp.
            </strong>{' '}
            This is a look at what changes when the job is housing shift workers, and how <A href={routes.philippines}>PulseHub</A>{' '}
            handles the parts that eat your time: billing, collections and running more than one site.
          </P>

          <H2 id="shift-work">Housing shift workers is a different job</H2>
          <P>
            Worker housing is not student housing with a different sign on the door. Night-shift staff sleep while the rest of
            the city is awake, so quiet hours and room placement matter as much as the rent, and security has to hold at every
            hour because people arrive and leave around the clock. Check-ins happen at odd times, between shifts rather than on
            a fixed calendar, and a worker who starts a new job next week expects to move in next week. The operation that
            wins the bed is the one that can admit, bill and collect on the worker&rsquo;s schedule instead of its own.
          </P>

          <H2 id="admission-billing">Flexible, per-bed admission and billing</H2>
          <P>
            Admit at the bed level and bill per worker. Each resident has their own join date, so a worker who arrives on the
            18th should pay only for the nights they stay that month, then a full month from the next cycle. PulseHub
            pro-rates that first month for you and puts everything a worker owes on one monthly bill: bed rent, a metered
            share of electricity split by join dates so a late arrival carries only their portion, recurring water, and meals
            if you include them. Price per bed and by seater, with air-conditioned rooms set above non-AC, for example a
            non-AC bed at P5,500 and an AC bed at P6,500; set your own rates to your costs and location. Deposits are recorded
            per worker and settled at move-out.
          </P>

          <H2 id="collect">Collect without chasing</H2>
          <P>
            Chasing rent by hand is where worker dormitories lose hours, because the people who owe you are asleep during your
            office day. PulseHub sends WhatsApp-first reminders when rent is due, which lands with staff who check messages
            between shifts, and any unpaid balance carries forward as dues so an instalment payer always has a clear running
            total. One point to be clear on: PulseHub records payments, it is not a GCash, Maya or card gateway. Workers pay
            you directly by whatever method you agree and you mark each payment received, which produces a numbered receipt you
            can share. You keep control of the money; the software keeps the ledger straight.
          </P>

          <H2 id="several-sites">Run several sites at once</H2>
          <P>
            As you add dormitories near different BPO hubs, PulseHub keeps every property in a single multi-branch portfolio.
            Switch to the All Branches view to see occupancy and collections across all your sites at once, or drill into one,
            while each property stays organized by floors, rooms and beds so bed-level occupancy stays accurate everywhere.
            Some employers arrange staff housing in bulk, so it helps to run the whole portfolio from one place when a large
            booking lands. A free listing website and a resident portal come with it. For the wider picture, see{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A> or the{' '}
            <A href={postPath('worker-accommodation-management-software')}>worker accommodation management software</A> guide,
            and for day-to-day running, how to{' '}
            <A href={postPath('how-to-manage-a-dormitory-philippines')}>manage a dormitory in the Philippines</A>. This is
            general information, not legal advice, so confirm any requirements that apply to you.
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
        heading="Run worker dormitories across every site"
        text="One bill per worker, a metered share of electricity, and WhatsApp reminders that land between shifts. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
