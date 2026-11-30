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
import { SITE_NAME, SITE_URL } from '@/lib/site'

const post = getBlogPost('how-to-set-up-a-hostel')!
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
    question: 'How do you set up a hostel in management software?',
    answer:
      'Work from the building outwards. First model the property down to the bed, so floors, rooms and beds all exist and occupancy can stay true. Then build the packages that say what a bed costs and what is included, set your billing day and deposit rules, choose how residents join, and switch on your public page. Once that is in place you can admit your first resident and the bills, receipts and occupancy look after themselves.',
  },
  {
    question: 'How long does it take to set up a hostel in PulseHub?',
    answer:
      'A single hostel is usually an evening of work: mapping the rooms and beds, adding two or three packages and your deposit rule, and turning on the public page. If you already run a hostel, you can bulk import your rooms and residents from a spreadsheet to move faster, then start billing from your next cycle.',
  },
  {
    question: 'Can I import my existing rooms and residents?',
    answer:
      'Yes. Rooms and residents import separately from a spreadsheet, so you can lift an existing hostel into PulseHub without retyping it. Each resident keeps their room, package and deposit, so you can start billing cleanly from your next cycle.',
  },
  {
    question: 'Can I price dorm beds and private rooms differently?',
    answer:
      'Yes. A package carries its own price, so a shared dorm bed, a female-only dorm bed and a private twin can each have their own rate, and each can be let by the night or by the month. A dorm with three of its six beds taken reads as half full, and a bed can never be double-booked.',
  },
  {
    question: 'Can residents apply from the public page during setup?',
    answer:
      'Your public page takes direct enquiries and applications from the day you switch it on, with live availability and real prices, so residents reach you rather than an online travel agent. PulseHub records each payment against the resident and issues a numbered receipt; residents pay you by your own methods and you mark it recorded, so the balance and the receipts stay right.',
  },
  {
    question: 'Is there a free trial?',
    answer:
      'Yes. You can start a 14-day free trial with no card required, set up your first hostel, and book a demonstration if you would like a walkthrough.',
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
      publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/`, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      isPartOf: { '@id': `${SITE_URL}${BLOG_BASE}#blog` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}${BLOG_BASE}` },
        { '@type': 'ListItem', position: 3, name: 'How to set up a hostel', item: url },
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

export default function HowToSetUpAHostelPost() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <article className="px-4 pb-4 pt-24 sm:px-6 sm:pt-28 lg:px-8">
        <div className="mx-auto max-w-[50rem]">
          <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="px-2">/</span>
            <Link href={BLOG_BASE} className="hover:text-primary">Blog</Link>
          </nav>

          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-primary">{post.category}</p>
          <h1 className="mt-4 text-balance font-display text-[clamp(2rem,5vw,3.25rem)] font-medium leading-[1.05] tracking-tight">
            {post.heading}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Setting a hostel up in software sounds like the hard part, but in the right order it is mostly one
            evening of work. This guide walks the setup from an empty account to your first resident: the building,
            the prices, the billing rules, how people join, and your public page.
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-wide text-muted-foreground">
            {formatBlogDate(post.datePublished)} · {post.readingMinutes} min read
          </p>

          <figure className="mt-10">
            <ProductScreenshot src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} priority label={post.image.label} />
          </figure>

          <H2 id="building">1. Start with the building, down to the bed</H2>
          <P>
            Everything else hangs off an accurate map of the property, so this is where setup begins. In{' '}
            <A href={routes.hostel}>hostel management software</A> you build the hostel the way it really is:
            floors, then rooms, then the beds inside each room. A mixed dorm, a female-only dorm and a private
            twin all sit in the same map, each with its own capacity.
          </P>
          <P>
            Modelling it down to the bed is what keeps occupancy honest. A six-bed dorm with three beds taken reads
            as half full, a bed cannot be double-booked, and when someone checks out the bed frees up on its own.
            You never count beds in your head again.
          </P>

          <H2 id="packages">2. Build your packages and prices</H2>
          <P>
            A package is the thing a resident is actually on. It carries the price and says what is included, so
            you might have a dorm-bed package, a private-room package, and a worker package with meals. You can let
            a bed by the night or by the month, so backpackers staying a few nights and long-stay residents staying
            months can run on the same system, even in the same hostel.
          </P>
          <P>
            Give each room type its own package and rate, add any inclusions such as meals or a share of bills, and
            your price list is done. The bill a resident sees later is built from the package they are on, so this
            is the step that makes billing automatic.
          </P>

          <H2 id="billing">3. Set your billing day and deposit rules</H2>
          <P>
            Next, tell the software when and how to bill. You can bill on the calendar month or on a billing day
            you choose for each hostel. When someone joins mid-month, you decide whether to charge a pro-rated
            amount for the part-month or a full first month, and the software applies your choice every time.
          </P>
          <P>
            Set your deposit here too: how much you hold, that its refundable balance stays visible, and whether a
            fixed monthly maintenance charge is drawn from the deposit instead of billed. With the deposit rule in
            place, check-out can settle final dues against it and show the refund due without a calculator.
          </P>

          <H2 id="admissions">4. Decide how residents join</H2>
          <P>
            A hostel takes residents in more than one way, so setup lets you turn on the paths you use. A walk-in is
            added on the spot, a public application form lets someone apply from your page, and a waiting list holds
            advance bookings until a bed opens. All three land as one admission record.
          </P>
          <P>That record is what you collect once and keep for the whole stay:</P>
          <UL>
            <li>Identity and contact details, a photo, an emergency contact and a guardian or next of kin</li>
            <li>The room and bed, the package they are on, and the deposit taken</li>
            <li>Uploaded documents, and your own terms accepted and recorded against the resident</li>
          </UL>

          <H2 id="public-page">5. Switch on your public page</H2>
          <P>
            Setting up the software also gives you a public listing page, included free, at your own web address.
            It shows your rooms with photos, real prices and live availability that updates itself as residents
            move in and out, plus a WhatsApp button and an application form. Guests enquire with you directly
            rather than through an online travel agent.
          </P>
          <figure className="mx-auto mt-10 max-w-md">
            <ProductScreenshot
              src={screenshots.website.src}
              alt={screenshots.website.alt}
              width={screenshots.website.width}
              height={screenshots.website.height}
              label="Public page · live beds & real prices"
            />
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              A free public page with live availability and real prices, filled from the same data you set up.
            </figcaption>
          </figure>

          <H2 id="bills">6. Set up bills and extras</H2>
          <P>
            With packages and a billing day in place, each resident gets one monthly bill that gathers their rent,
            any meals, a metered share of electricity and recurring charges such as water or broadband. You record
            part-payments as installments, each with its own{' '}
            <A href={postPath('hmo-rent-tracking')}>receipt</A>, and the real balance carries forward with no double
            counting. PulseHub records those payments rather than taking them, so residents pay you by your own
            methods and you keep one clear balance per resident.
          </P>

          <H2 id="team">7. Add your team and any other hostels</H2>
          <P>
            Finally, bring in the people who run the place. Add staff, and give a manager access to just their own
            hostel if you want. If you run more than one, switch between them on a single login and see every
            hostel together in one portfolio view, with occupancy, revenue and costs side by side.
          </P>

          <Box title="Before you start">
            <p>Setup goes fastest if you have these to hand:</p>
            <UL>
              <li>A list of your rooms and how many beds are in each</li>
              <li>Your prices, and what each price includes</li>
              <li>Your deposit amount and refund rule</li>
              <li>The day of the month you want to bill on</li>
            </UL>
          </Box>

          <H2 id="next">Once it is set up</H2>
          <P>
            Setup is a one-time job; running the place is the daily one. When your hostel is configured, our guide
            to <A href={postPath('how-to-run-a-hostel')}>running a hostel day to day</A> picks up where this leaves
            off, and the <A href={routes.hostel}>hostel management software</A> page has the full feature list. You
            can compare plans on the <A href={routes.pricing}>pricing page</A>, or start a free trial and set your
            first hostel up tonight.
          </P>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <StartTrialButton location="other" size="lg" className="min-h-12 bg-primary px-6 text-base hover:bg-primary/90" />
            <A href={routes.hostel}>See hostel management software</A>
          </div>

          <div className="mt-16">
            <FaqList items={faqs} />
          </div>
        </div>
      </article>

      <CtaBand
        heading="Set your first hostel up tonight."
        text="Map the beds, add your prices, and open your public page. Start free, no card required."
      />
    </SiteShell>
  )
}
