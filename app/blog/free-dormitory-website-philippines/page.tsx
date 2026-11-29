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

const post = getBlogPost('free-dormitory-website-philippines')!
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
    question: 'Is the dormitory website really free?',
    answer:
      'Yes. Every property on PulseHub gets a free public listing website at yourname.hostels.yourpulse.io. It is included, not a paid add-on, and it carries your cover photo, description, amenities, room cards, menu, map and socials, plus a WhatsApp click-to-chat button and an application form.',
  },
  {
    question: 'How do the available beds stay accurate?',
    answer:
      'They update themselves. PulseHub tracks occupancy at the bed, so when a resident moves in or out the count on the public site changes with it automatically. The room cards show live available beds and real prices in pesos, which means the page is right the moment someone moves, not whenever you last remembered to edit it.',
  },
  {
    question: 'Will this website find tenants for me like Booking.com?',
    answer:
      'No, and this is the honest limit. It is your own direct website, not a marketplace or a booking channel, and it does not sync to travel sites such as Airbnb or Booking.com. It advertises the beds you already have to people you send there or who find you in search. It shows your beds, it does not bring you tenants.',
  },
  {
    question: 'What happens when someone fills in the application form?',
    answer:
      'The application form on the site feeds your waiting list inside PulseHub, so an enquiry becomes a record you can act on instead of a message you might lose. When you admit that person, their details flow into one resident record, which is the same digital admission used for a walk-in.',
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
        { '@type': 'ListItem', position: 3, name: 'Free dormitory website in the Philippines', item: url },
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

export default function FreeDormitoryWebsitePhPost() {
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
              Your dormitory can have its own website that shows exactly which beds are open right now, for free, and keeps
              that list correct on its own as residents come and go.
            </strong>{' '}
            Most operators do not have that today, and it costs them enquiries and time. Here is what the page does and,
            just as important, what it does not.
          </P>

          <H2 id="facebook-page">Most dormitories live on a Facebook page</H2>
          <P>
            If someone asks a dormitory in the Philippines where to see the rooms, the answer is usually a Facebook page. It
            works for photos, but it is a poor shop window for beds. A post from three months ago still sits at the top, the
            price in the caption may be out of date, and there is no way for a visitor to tell what is actually free today.
            So every enquiry starts with the same message: &ldquo;is this still available?&rdquo;
          </P>

          <H2 id="free-website">A free website that shows live beds</H2>
          <P>
            With <A href={routes.philippines}>PulseHub</A>, every property gets a free public listing website at your own
            address, yourname.hostels.yourpulse.io. It is included, not an extra, and it is built to sell beds.
          </P>
          <UL>
            <li><strong>Room cards</strong> with live available beds and real prices in pesos, such as P6,000 a month.</li>
            <li><strong>Photos, amenities and the menu</strong>, plus a map so people can find you.</li>
            <li><strong>WhatsApp click-to-chat</strong>, so an interested visitor reaches you in one tap.</li>
            <li><strong>An application form</strong> at /join, so a serious enquiry becomes a record, not a lost message.</li>
          </UL>
          <P>
            The page also carries schema.org data, which helps search engines read what you offer.
          </P>

          <figure className="mx-auto mt-10 max-w-md">
            <ProductScreenshot
              src={shots.website.src}
              alt={shots.website.alt}
              width={shots.website.width}
              height={shots.website.height}
              label="PulseHub · your free public site, in pesos"
              sizes="(max-width: 640px) calc(100vw - 2rem), 28rem"
            />
            <figcaption className="mt-3 text-center font-mono text-xs uppercase tracking-wide text-muted-foreground">
              A free public page with live beds and real prices in pesos
            </figcaption>
          </figure>

          <H2 id="live-beds">Available beds update themselves</H2>
          <P>
            This is the part a Facebook page cannot do. Because PulseHub tracks occupancy at the bed, the website shows what
            is free the moment someone moves in or out. You do not edit it, and you do not field a stream of
            &ldquo;is it still available?&rdquo; messages, because the page already answers that. A resident checks out, the
            bed reopens, and the site reflects it the same day.
          </P>

          <H2 id="takes-applications">It takes applications for you</H2>
          <P>
            When a visitor is ready, the application form feeds your waiting list inside PulseHub. An enquiry turns into a
            booking you can act on, and when you admit that person their details become one resident record. One honest
            limit to keep in mind: this is your <strong>own direct website</strong>, not a marketplace or a booking channel,
            and it does not sync to travel sites such as Airbnb or Booking.com. It advertises your beds to people who find
            you. It does not go out and find tenants for you.
          </P>

          <H2 id="next">Where to go next</H2>
          <P>
            See how the site fits into full{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>, read
            how the{' '}
            <A href={postPath('resident-portal-dormitory-philippines')}>resident portal</A> works for people once they move
            in, or, for student housing,{' '}
            <A href={postPath('student-dormitory-management-software-philippines')}>student dormitory management software</A>.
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
        heading="Give your dormitory a website that shows live beds"
        text="Put your open beds and prices on a free public page that updates itself. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
