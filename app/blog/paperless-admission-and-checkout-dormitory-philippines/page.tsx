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

const post = getBlogPost('paperless-admission-and-checkout-dormitory-philippines')!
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
    question: 'How does PulseHub handle the admission fee and deposit?',
    answer:
      'You collect the money the way you already do, then record it against the resident, and PulseHub keeps the deposit on their record. At checkout it settles the final dues against that deposit and shows the refundable balance, and every payment carries a numbered receipt, so the figures are worked out and saved for you.',
  },
  {
    question: 'Does paperless admission mean you verify a resident’s ID?',
    answer:
      'No. PulseHub lets a resident upload documents such as a valid ID during admission and keeps them on the resident record, but it does not verify that an ID is genuine. It stores and organises what you collect so nothing is lost or re-keyed. Checking identity is still your responsibility, the same as it is on paper.',
  },
  {
    question: 'What happens to the bed when a resident checks out?',
    answer:
      'Checkout settles the final bill against the deposit, shows the refundable balance, and then releases the bed. Because occupancy is tracked at the bed, that space reappears as available the moment it is freed, so your records and your public page both show the vacancy the day it happens instead of weeks later.',
  },
  {
    question: 'How does a resident get their login and WiFi password?',
    answer:
      'Both are automatic. On admission the resident is created as one record and receives resident portal login credentials, plus a welcome email with the WiFi password for their room and the week’s menu. You do not hand out passwords by hand or chat them one by one, and the acceptance of your terms is recorded on the same record.',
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
        { '@type': 'ListItem', position: 3, name: 'Paperless dormitory admission and checkout', item: url },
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

export default function PaperlessAdmissionCheckoutPhPost() {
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
              If you already run a dormitory, you can move admission and checkout off paper entirely: one digital record per
              resident, documents uploaded instead of photocopied, and a checkout that settles the deposit by itself.
            </strong>{' '}
            Paper forms and a notebook feel cheap until you add up the hours and the arguments they cost. Here is what going
            paperless changes, honestly, and where it stops.
          </P>

          <H2 id="cost-of-paper">The hidden cost of paper admission</H2>
          <P>
            A paper intake looks free. It is not. Forms go missing or get coffee-stained, the same name and number get
            re-keyed into a logbook and then a spreadsheet, and when a dispute comes up months later nobody can find the
            signed terms or the deposit slip. There is no clean audit trail, so you are left trusting memory. For a busy
            dormitory with residents moving in and out through the term, that quietly leaks both time and money.
          </P>

          <H2 id="paperless-admission">Paperless admission</H2>
          <P>
            With <A href={routes.philippines}>PulseHub</A> a new resident can arrive three ways, as a walk-in, through your
            public application form, or from a waiting list or advance booking, and all three collapse into one digital
            resident record. No duplicate entry.
          </P>
          <UL>
            <li><strong>Document upload</strong>, so a valid ID or school document sits on the record instead of in a drawer.</li>
            <li><strong>Recorded terms</strong>, with your own editable per-property T&amp;C and the resident&rsquo;s acceptance saved against them.</li>
            <li><strong>A welcome email</strong> that sends the WiFi password for their room and the week&rsquo;s menu automatically.</li>
            <li><strong>Portal credentials</strong>, created on admission so the resident can log in to their own portal from day one.</li>
          </UL>
          <P>
            To be clear about one thing: PulseHub keeps the documents a resident uploads, but it does not verify that an ID
            is real. It removes the paperwork, not your duty to check who you are housing.
          </P>

          <H2 id="paperless-checkout">Paperless checkout and settlement</H2>
          <P>
            Move-out is where paper hurts most, because that is where money changes hands. PulseHub handles it as a digital
            checkout: it settles the final dues against the deposit you recorded, shows the refundable balance clearly, and
            then releases the bed. Because occupancy is tracked at the bed, that space reappears as available the day it is
            freed, so a vacancy never hides in a notebook while a new applicant waits.
          </P>
          <P>
            PulseHub records the payment and issues a numbered receipt, and shows the refundable balance to hand back. You
            hand back the balance your way, and the figure and the receipt are already worked out and saved.
          </P>

          <figure className="mx-auto mt-10 max-w-sm">
            <ProductScreenshot
              src={shots.checkout.src}
              alt={shots.checkout.alt}
              width={shots.checkout.width}
              height={shots.checkout.height}
              label="PulseHub · check-out settlement, in pesos"
              sizes="(max-width: 640px) calc(100vw - 2rem), 24rem"
            />
            <figcaption className="mt-3 text-center font-mono text-xs uppercase tracking-wide text-muted-foreground">
              Checkout settles the deposit against any dues and shows the refund due
            </figcaption>
          </figure>

          <H2 id="what-it-saves">What it saves you</H2>
          <UL>
            <li><strong>Time</strong>, because one record replaces a form, a logbook and a spreadsheet.</li>
            <li><strong>Disputes</strong>, because the deposit, the final bill and the signed terms are all on one record.</li>
            <li><strong>A clean history</strong>, a dated record of every stay from the first night to the last.</li>
          </UL>

          <H2 id="next">Where to go next</H2>
          <P>
            See the full picture of{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>, read
            how the{' '}
            <A href={postPath('resident-portal-dormitory-philippines')}>resident portal</A> works, or step back to the
            broader{' '}
            <A href={postPath('how-to-manage-a-dormitory-philippines')}>guide to managing a dormitory</A> in the
            Philippines.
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
        heading="Run admission and checkout without paper"
        text="Move your dormitory intake and move-out onto one digital record. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
