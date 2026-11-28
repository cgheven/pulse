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

const post = getBlogPost('dormitory-business-plan-philippines')!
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
    question: 'What should a dormitory business plan in the Philippines include?',
    answer:
      'A clear picture of the beds you will let, the rent per bed, and the occupancy you expect, set against your costs: rent or mortgage, utilities, staff, maintenance and meals if you feed residents. It should also note the permits and taxes you plan to register for, such as DTI or SEC, barangay clearance, a mayor&rsquo;s permit from the BPLO, a BFP fire safety inspection and BIR registration. This is general information, not financial or legal advice.',
  },
  {
    question: 'How do I estimate dormitory revenue without guessing?',
    answer:
      'Revenue is roughly the number of beds times your occupancy times the monthly rent per bed. Build it bottom-up from real seater pricing, for example a non-AC double-deck room priced lower per bed than an AC room, rather than from a single headline figure. Treat any peso number as illustrative, because real rents and occupancy vary by location, nearby schools and BPO offices, and season.',
  },
  {
    question: 'Does occupancy really decide whether a dormitory makes money?',
    answer:
      'Yes. Most dormitory costs are fixed whether a bed is filled or empty, so every empty bed is lost rent you cannot recover. That is why a plan should track occupancy at the bed, not just at the building, and why a few vacant beds can turn a comfortable margin into a thin one.',
  },
  {
    question: 'Can software help me run a dormitory business plan?',
    answer:
      'It can help you measure the plan against reality. PulseHub keeps bed-level occupancy true, records what each resident pays, and shows collected, outstanding, occupancy and profit this month on a dashboard, with reports and an all-branches view. It is not an accounting package and does not file taxes or replace an accountant; it helps you run and measure the business.',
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
        { '@type': 'ListItem', position: 3, name: 'Dormitory business plan in the Philippines', item: url },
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

export default function DormitoryBusinessPlanPhPost() {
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
              A dormitory business plan in the Philippines comes down to a few honest numbers: how many beds you can let,
              what you can charge per bed, how full you keep them, and what it all costs to run.
            </strong>{' '}
            The rest of the plan, from permits to staffing, hangs off those numbers. This guide walks through what goes into
            the plan and the figures that drive it. It is general information, not financial advice, and real results vary
            by location.
          </P>

          <H2 id="needs">What a dormitory business plan needs</H2>
          <P>
            Before any pesos go on paper, a plan should describe the operation plainly: the building and how many floors,
            rooms and beds it holds; whether rooms are AC or non-AC; whether beds are single or double-deck; and who you
            are letting to, whether that is students near a campus or workers near BPO offices. From there the plan needs a
            revenue model, a cost model, an occupancy assumption, and a short section on permits and compliance. Keep every
            number tied to something real you can point to, not a round figure that looks good in a spreadsheet.
          </P>

          <H2 id="revenue">The revenue side: beds, occupancy and rent</H2>
          <P>
            Dormitory revenue is roughly the number of beds times your occupancy times the rent per bed per month. The
            discipline is to build it bottom-up, room by room, rather than from one headline figure. For example, if a room
            holds four double-deck beds and you price each bed at a certain monthly rent, that room earns four times that
            rent when full. Add every room and you have a full-occupancy ceiling; multiply by a realistic occupancy and you
            have a working estimate.
          </P>
          <P>
            As an illustration only, if you had 20 beds and let each for, say, P6,000 a month, a fully let month would
            gross P120,000, and a month at 80 percent would gross P96,000. Those are made-up figures to show the shape of
            the maths, not a market rate. Your real rent per bed depends on the area, the room type and what you include,
            so treat the example as a template to fill with your own numbers.
          </P>

          <H2 id="costs">The cost side</H2>
          <P>
            The cost model is where plans usually go wrong, because fixed costs run whether beds are full or not. List them
            honestly:
          </P>
          <UL>
            <li><strong>Rent or mortgage</strong> on the building, your single largest fixed cost in most plans.</li>
            <li><strong>Utilities</strong>, including electricity and water, which rise with occupancy and with AC rooms.</li>
            <li><strong>Staff</strong>, such as a caretaker, cleaner or security, depending on the size of the dormitory.</li>
            <li><strong>Maintenance and repairs</strong>, from plumbing to beds, plus consumables and internet.</li>
            <li><strong>Meals</strong>, if you feed residents, costed per head so the price you charge covers the food.</li>
          </UL>

          <H2 id="occupancy">Occupancy decides the margin</H2>
          <P>
            Because most of those costs are fixed, occupancy is what turns a plan from paper into profit. An empty bed does
            not just earn nothing; it still carries its share of rent, utilities and staff. A dormitory can look healthy at
            full occupancy and lose money at half, and the gap between the two is often just a handful of beds. That is why a
            serious plan models occupancy at the bed, tracks which beds are vacant and for how long, and treats filling them
            as the main job, not an afterthought.
          </P>

          <H2 id="permits">Permits, taxes and compliance in the plan</H2>
          <P>
            A credible plan budgets time and money for registration and compliance. In general terms, operators in the
            Philippines look at registering the business, for example with the DTI for a sole proprietorship or the SEC for
            a corporation; securing a barangay clearance; obtaining a mayor&rsquo;s or business permit through the local
            BPLO; passing a BFP fire safety inspection; and registering with the BIR for taxes. Requirements and fees differ
            by city and change over time, so confirm them with the relevant offices or a professional. This is general
            information, not legal or tax advice.
          </P>

          <H2 id="track">Track the plan against reality</H2>
          <P>
            A plan is only useful if you check it against what actually happens. <A href={routes.philippines}>PulseHub</A>{' '}
            keeps bed-level occupancy true, records what each resident pays, and shows collected, outstanding, occupancy and
            profit this month on a dashboard, with reports and an all-branches portfolio view and cost-per-person figures.
            It records payments rather than processing them, so it is not a payment gateway, and it is not a full accounting
            package or a tax filer; it helps you run and measure the business against the plan.
          </P>
          <P>
            From here, see how{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>{' '}
            works day to day, or compare options in the guide to the{' '}
            <A href={postPath('best-dormitory-bedspace-software-philippines')}>best dormitory and bedspace software in the Philippines</A>.
            When the plan checks out, see how to{' '}
            <A href={postPath('how-to-start-a-dormitory-business-philippines')}>start the dormitory</A> and{' '}
            <A href={postPath('how-to-price-a-dormitory-bedspace-philippines')}>price the beds</A>.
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
        heading="Build the plan, then measure it"
        text="See real occupancy, collections and costs per branch as the dormitory runs. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
