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

const post = getBlogPost('student-dormitory-management-software-philippines')!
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
    question: 'What makes student dormitory software different from general property software?',
    answer:
      'Student dormitories let beds, not units, and they turn over on the school calendar rather than one lease at a time. So the software has to track occupancy down to each bed, handle a whole batch of students moving out at the end of a term and refilling before the next intake, and record each student&rsquo;s term dates. PulseHub is built around floors, rooms and beds, which fits a student dorm far better than unit-based tools.',
  },
  {
    question: 'How does billing work for a student dormitory?',
    answer:
      'Each student gets one automatic monthly bill. It combines rent, a metered share of electricity split fairly by join dates, water, and meals if you include them. You can set seater pricing, a rate per seat count with an AC or non-AC rate. PulseHub records payments and issues numbered receipts, carries dues forward and accepts partial payments. It is not a payment gateway, so students pay you directly in whatever way you already accept.',
  },
  {
    question: 'Can the software handle guardian or parent contacts?',
    answer:
      'Yes. A guardian contact can be kept on each student&rsquo;s record, which matters when the student is young and a parent is the one sorting out the bed, the paperwork and the payments. The student still gets their own resident-portal login to see their invoices and the house information, while the guardian stays reachable on the record.',
  },
  {
    question: 'Does it help me fill beds for the next intake?',
    answer:
      'Every property gets a free public listing website that shows your live available beds and carries an application form. It is your own site, not a marketplace or OTA, so incoming students and their parents can see what is open and apply directly before the term starts. Admission is digital, with an application form, document upload, a welcome email and recorded terms acceptance.',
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
        { '@type': 'ListItem', position: 3, name: 'Student dormitory management software in the Philippines', item: url },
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

export default function StudentDormitorySoftwarePhPost() {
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
              Student dormitory software has to do two things a general property tool does not: track occupancy down to the
              individual bed, and move with the school calendar, where a whole batch of students leaves at the end of a term
              and the beds have to refill before the next intake.
            </strong>{' '}
            If you run a student dorm in the Philippines, those two facts shape everything. Here is what to look for.
          </P>

          <H2 id="what-it-handles">What student dormitory software has to handle</H2>
          <P>
            A student dorm is let per bed, not per room or per unit. Four students can share one room, each paying their own
            way, and the right picture of the place is which specific beds are taken and which are free, not just how many
            rooms are occupied. <A href={routes.philippines}>PulseHub</A> is built around floors, then rooms, then beds, and
            it keeps that occupancy true at the bed level, so a half-full room reads as half-full and a vacancy shows the day
            it opens up.
          </P>
          <P>
            Turnover is the other half of the job. Student beds churn hard every term, so the system has to make it easy to
            move a batch of students out and a new batch in without losing track of who owes what along the way.
          </P>

          <H2 id="one-bill">One bill per student, metered utilities</H2>
          <P>
            Students, and the parents paying for them, want one clear number each month. PulseHub produces a single
            automatic monthly bill per student that brings the costs together:
          </P>
          <UL>
            <li><strong>Rent</strong> for the bed, with seater pricing where you charge a rate per seat count at an AC or non-AC rate.</li>
            <li><strong>A metered share of electricity</strong>, split fairly between residents by their join dates so a student who arrived mid-month is not billed for days they were not there.</li>
            <li><strong>Water</strong>, and meals too if your dorm includes a mess.</li>
          </UL>
          <P>
            PulseHub records payments and issues numbered receipts, carries unpaid dues forward and accepts partial
            payments, which is common when a student pays in instalments. It records the money rather than processing it, so
            it is not a payment gateway; students or their parents pay you directly in whatever way you already accept.
          </P>

          <H2 id="school-cycle">Built for the school-year cycle</H2>
          <P>
            A student dorm does not run on rolling one-off leases; it runs on terms. PulseHub lets you record each
            student&rsquo;s term dates, whether you let by the semester or the full academic year, so beds tend to empty
            together at the end of a term and you can plan the refill before the next intake arrives. Knowing when every bed
            is due to free up is how you avoid a dorm that is half empty for a month because move-outs and move-ins were never
            lined up.
          </P>

          <H2 id="guardians-portal-listing">Guardians, the resident portal and a free listing site</H2>
          <P>
            Student housing has a few needs that worker or general housing does not, and the software should cover them:
          </P>
          <UL>
            <li><strong>Guardian contact on the record</strong>, because for younger students it is often a parent who arranges the bed and settles the bills.</li>
            <li><strong>A resident-portal login for each student</strong>, issued automatically when you add them, so they can see their invoices, file a complaint, give notice, add a leave, and check the WiFi password and mess menu.</li>
            <li><strong>A free public listing website</strong> for your property that shows live available beds and carries an application form, so incoming students can find and apply for a bed before the term starts.</li>
          </UL>
          <P>
            That listing site is your own, not a marketplace or OTA, and admission is paperless from there: an application
            form, document upload, a welcome email and recorded terms acceptance. PulseHub keeps the IDs and documents on
            file but does not verify them, and it is general software rather than a full accounting suite or legal advice.
          </P>

          <H2 id="next">Where to go next</H2>
          <P>
            For the full picture, see the{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>,
            compare options in our guide to the{' '}
            <A href={postPath('best-dormitory-bedspace-software-philippines')}>best dormitory and bedspace software in the
            Philippines</A>, or read how to{' '}
            <A href={postPath('electricity-bill-per-bedspacer-philippines')}>compute the electricity bill per bedspacer</A>.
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
        heading="Run your student dormitory on one system"
        text="Per-bed occupancy, one bill per student, term dates and a free listing site to fill the next intake. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
