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

const post = getBlogPost('resident-portal-dormitory-philippines')!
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
    question: 'What can residents do in the portal?',
    answer:
      'Six things, and only these six: view their invoices, file complaints, give notice to vacate, add leaves, see the WiFi password, and see the mess menu. It is a self-service window into their own stay, so the questions that used to land in your chat inbox get answered without you lifting a finger. It is not a general chat app and it does not give residents access to anyone else&rsquo;s record.',
  },
  {
    question: 'How do residents get access to the portal?',
    answer:
      'Automatically. The moment you add a resident to PulseHub, the system issues their own login credentials. There is no separate invite step, no extra setup, and nothing for your staff to configure per person. Add the resident, and their account-based login is ready, so they can sign in and see their invoices and the WiFi password straight away.',
  },
  {
    question: 'Can residents see what they owe in the portal?',
    answer:
      'Yes. Residents can view their invoices and the amount owed, with the due date, so it is clear what to pay and when. They pay you directly the way they already do, and you record it, which issues a numbered receipt. Making the balance visible in the portal usually means you chase fewer people.',
  },
  {
    question: 'Is there a separate app or an extra cost for the portal?',
    answer:
      'The resident portal is part of PulseHub and is included, so there is no extra charge to give your residents a login. Residents sign in with the credentials the system creates for them. Ask Pulse, the WhatsApp AI assistant, is a separate paid add-on and is not the same thing as the portal. You can try everything on a 14-day free trial with no card required.',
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
        { '@type': 'ListItem', position: 3, name: 'Dormitory resident portal in the Philippines', item: url },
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

export default function ResidentPortalDormitoryPhPost() {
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
              A resident portal gives every dormitory resident their own login to handle the routine stuff themselves:
              view their invoice, file a complaint, give notice to vacate, add a leave, check the WiFi password and read the
              mess menu.
            </strong>{' '}
            For an operator, that means the same questions stop landing in your chat inbox all day. Here is why it matters
            and exactly what it does.
          </P>

          <H2 id="chat-inbox">Running a dorm from your chat inbox does not scale</H2>
          <P>
            If you run a dormitory, you already know the pattern. &ldquo;How much do I owe this month?&rdquo; &ldquo;What&rsquo;s
            the WiFi password again?&rdquo; &ldquo;Is there rice tonight?&rdquo; &ldquo;I&rsquo;ll be home in the province
            next week, can you note it?&rdquo; One or two of these is nothing. Fifty residents sending them across the week,
            at all hours, on top of actually running the place, is a job in itself. The messages are not hard, they are just
            endless, and every one of them pulls you away from something else.
          </P>
          <P>
            The problem is not the residents. It is that the information they want lives in your head and your phone, so the
            only way to get it is to ask you. Move that information somewhere each resident can reach on their own, and most
            of the traffic simply disappears.
          </P>

          <H2 id="every-resident-login">Every resident gets a login</H2>
          <P>
            In <A href={routes.philippines}>PulseHub</A>, the resident portal is account-based, and the account is created
            for you. The moment you add a resident to the system, PulseHub issues their own login credentials
            automatically. There is no separate invitation to send, no per-person setup, and nothing extra for your staff to
            switch on. Add the resident, and they can sign in that day.
          </P>
          <P>
            Because the login is tied to their record, each person only ever sees their own stay: their invoices, their
            notices, their leaves. You are not handing out a shared password or a group chat; you are giving every resident
            a private, self-service window into exactly their part of the dorm.
          </P>

          <H2 id="self-serve">What residents do for themselves</H2>
          <P>
            The portal covers the handful of things residents ask about most. From their own login, a resident can:
          </P>
          <UL>
            <li><strong>View their invoices</strong>, so they can see the rent, metered electricity share, water and meals on one monthly bill without messaging you.</li>
            <li><strong>File complaints</strong>, so a broken fan or a noisy neighbour reaches you as a logged item, not a lost chat.</li>
            <li><strong>Give notice to vacate</strong>, so a move-out is recorded cleanly instead of mentioned in passing.</li>
            <li><strong>Add leaves</strong>, so you know when someone is away in the province or on a trip.</li>
            <li><strong>See the WiFi password</strong>, which alone removes one of the most repeated questions you get.</li>
            <li><strong>See the mess menu</strong>, where you serve meals, so &ldquo;what&rsquo;s for dinner&rdquo; answers itself.</li>
          </UL>
          <P>
            That is the full list. Residents can view their invoices and what they owe in the portal, and pay you directly
            the way they always have. PulseHub records each payment and issues a numbered receipt, and the portal keeps what
            is owed and when in front of the resident.
          </P>

          <figure className="mx-auto mt-10 max-w-sm">
            <ProductScreenshot
              src={shots.invoice.src}
              alt={shots.invoice.alt}
              width={shots.invoice.width}
              height={shots.invoice.height}
              label="PulseHub · the monthly bill, in pesos"
              sizes="(max-width: 640px) calc(100vw - 2rem), 24rem"
            />
            <figcaption className="mt-3 text-center font-mono text-xs uppercase tracking-wide text-muted-foreground">
              A monthly bill a resident can view in their portal
            </figcaption>
          </figure>

          <H2 id="saves-hours">Why it saves you hours</H2>
          <P>
            The payoff is simple. Fewer messages, because the common questions answer themselves. Clearer records, because
            complaints, notices and leaves arrive as structured entries you can act on instead of scattered chat you have to
            scroll back through. And residents who can serve themselves, at whatever hour suits them, without waiting on you
            to reply.
          </P>
          <P>
            For a small operator, that is time handed back. For a multi-branch portfolio, it is the difference between a dorm
            you manage by phone and one that runs on a system. Either way, you stop being the help desk.
          </P>

          <H2 id="next">Where to go next</H2>
          <P>
            The portal is one part of the wider product. See the full{' '}
            <A href={postPath('dormitory-bedspace-management-software')}>dormitory and bedspace management software</A>, read
            how <A href={postPath('paperless-admission-and-checkout-dormitory-philippines')}>paperless admission and
            checkout</A> works, or compare options in our guide to the{' '}
            <A href={postPath('best-dormitory-bedspace-software-philippines')}>best dormitory and bedspace software in the
            Philippines</A>.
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
        heading="Give your residents a portal, give yourself your evenings back"
        text="Stop running the dorm from your chat inbox. Each resident gets a login the moment you add them. Start a 14-day free trial with no card required."
        secondaryHref={routes.philippines}
        secondaryLabel="PulseHub for the Philippines"
      />
    </SiteShell>
  )
}
