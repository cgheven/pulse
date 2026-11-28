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

const post = getBlogPost('student-dormitory-business-philippines')!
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
    question: 'How much does it cost to start a student dormitory in the Philippines?',
    answer:
      'It varies widely by city, building size and whether you rent or own the property, so there is no single figure. The main costs are the lease or purchase, fitting rooms with double-deck beds and furniture, utility connections, and the government permits every lodging business needs. Treat permits and taxes as general information and confirm the current requirements and fees with the relevant offices, since PulseHub helps you run the business but does not secure permits or file taxes for you.',
  },
  {
    question: 'How do I price beds in a student dormitory?',
    answer:
      'Most operators price per bed per month rather than per room, since each bed is let separately. A common approach is to set a base monthly bed rent, then add a metered share of electricity, recurring water, and meals if you include them. Rooms with air conditioning usually carry a higher rate than non-AC rooms. PulseHub lets you set pricing by seat count and by AC or non-AC, so each bed can carry its own rate.',
  },
  {
    question: 'Can I offer leases that match the academic year?',
    answer:
      'Yes. Many student dormitories run on semester or full academic-year terms so beds empty together and refill before the next intake. You can record each resident&rsquo;s move-in and move-out dates in PulseHub, bill them monthly for the months they stay, carry any dues forward, and settle the deposit at move-out. The software records the terms you agree with each student; it does not replace a written tenancy agreement.',
  },
  {
    question: 'How does PulseHub handle student payments?',
    answer:
      'PulseHub records payments; it is not a payment gateway and does not process GCash, Maya or card transactions. Students pay you directly by whatever method you accept, and you mark each payment as received, which produces a numbered receipt you can share. It supports partial payments and carries any balance forward as dues, so a student who pays in instalments still has a clear running total.',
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
        { '@type': 'ListItem', position: 3, name: 'Student dormitory business in the Philippines', item: url },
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

export default function StudentDormitoryBusinessPhPost() {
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
              A student dormitory business in the Philippines lives or dies on one thing: how close your beds are to the
              campus. Students choose the shortest walk to class, so proximity, not polish, is what fills your rooms.
            </strong>{' '}
            Get the location right and the rest is steady, repeatable operations: let beds by the month on academic-year
            terms, keep one clear bill per student, and keep every bed accounted for. Here is how to build and run it.
          </P>

          <H2 id="why-campus">Why student dormitories near campus work</H2>
          <P>
            Universities draw students from other towns and provinces every year, and many of them need a bed within walking
            distance of class. That demand repeats with each intake, which is why a dormitory a few minutes from the campus
            gates rarely stays empty for long. The pull is simple: a student would rather pay for a nearer bed than lose an
            hour a day to traffic and fares. A bedspace close to the school, safe and clean, with the basics working, is the
            product. You do not need to be fancy to win the student next door; you need to be nearer and more reliable than
            the alternatives.
          </P>

          <H2 id="location">Choose the location and room mix</H2>
          <P>
            Start with walking distance. The nearer you are to campus, the easier every bed is to let, so weigh that above
            almost everything else when you pick a building. Then plan the room mix for the students you want.
          </P>
          <UL>
            <li><strong>Separate female and male rooms</strong>, since many students and their parents will ask for this before anything else.</li>
            <li><strong>Double-deck beds</strong> to fit more beds per room while keeping each student a defined space, locker and outlet.</li>
            <li><strong>A range of room sizes</strong>, from smaller four-bed rooms to larger shared rooms, so you can price for different budgets.</li>
            <li><strong>Air-conditioned and non-AC rooms</strong>, letting students who want to pay more for comfort do so while keeping a cheaper tier.</li>
          </UL>

          <H2 id="leases">Academic-year leases and per-bed pricing</H2>
          <P>
            Price per bed, not per room, because each bed is let on its own. Set a base monthly bed rent (as an illustration
            only, something like P6,000 for a shared non-AC bed, with more for air-conditioned rooms), then decide what sits
            on top of it. Local rates vary a lot by city and campus, so check what comparable beds nearby charge. Many
            operators run semester or full academic-year terms so beds empty together and refill before the next intake,
            which cuts the gaps between residents. In <A href={routes.philippines}>PulseHub</A> you can set pricing by seat
            count and by AC or non-AC, so every bed carries the right rate, and you can record each student&rsquo;s term
            dates to bill only for the months they stay.
          </P>

          <H2 id="bills">Bills, deposits and house rules</H2>
          <P>
            One monthly bill per student keeps collections clean. It can combine bed rent, a metered share of electricity
            split by join dates so a mid-month arrival pays only their share, recurring water, and meals if you provide
            them. Record each student&rsquo;s deposit when they move in and settle it against the final bill at move-out.
            House rules matter in a student dormitory more than in most lets: clear quiet and study hours, visitor rules, and
            curfews if you set them keep the place livable during exams and reassure parents. Permits such as DTI or SEC
            registration, barangay clearance, a Mayor&rsquo;s or BPLO business permit, BFP fire safety inspection and BIR
            registration apply to lodging businesses; treat these as general information and confirm the current rules and
            fees with the relevant offices, since PulseHub does not secure permits or file taxes.
          </P>

          <H2 id="find">Find students</H2>
          <P>
            You do not need a big marketing budget to fill student beds. Use the channels students already check.
          </P>
          <UL>
            <li><strong>A free public listing page</strong> for your property, which shows live bed availability and takes applications, so a student can see what is open and apply without a call.</li>
            <li><strong>University accredited off-campus housing lists</strong>, which some schools keep; this is informational, so ask each school directly what their process and requirements are.</li>
            <li><strong>Facebook groups and pages</strong> for the campus and nearby barangays, where students and parents ask for recommendations every intake.</li>
          </UL>

          <H2 id="run">Run it room by room</H2>
          <P>
            Once beds are filling, the daily work is keeping occupancy honest and money collected. PulseHub organizes a
            property as floors, then rooms, then beds, so a part-full room reads as part-full and a vacancy shows the day it
            happens. Each student gets one monthly bill, a numbered receipt when they pay, and WhatsApp-first reminders when
            rent is due, with partial payments and carried-forward dues handled for you. It records payments rather than
            processing them, so students pay you directly and you mark each one paid. For the full picture of how bed-level
            management works, see{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>, or
            compare options in the{' '}
            <A href={postPath('best-dormitory-bedspace-software-philippines')}>best dormitory and bedspace software for the Philippines</A>{' '}
            guide. New to this? Start with how to{' '}
            <A href={postPath('how-to-start-a-dormitory-business-philippines')}>start a dormitory business</A> and{' '}
            <A href={postPath('how-to-price-a-dormitory-bedspace-philippines')}>price your beds</A>.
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
        heading="Run your student dormitory bed by bed"
        text="Keep occupancy honest and one bill per student, from rent to a metered share of electricity. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
