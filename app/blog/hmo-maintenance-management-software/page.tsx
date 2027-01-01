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
import { screenshots, ukScreenshots } from '@/lib/screenshots'
import { jsonLdScript, pageMetadata } from '@/lib/seo'
import { BLOG_AUTHOR, SITE_NAME, SITE_URL } from '@/lib/site'

const post = getBlogPost('hmo-maintenance-management-software')!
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
    question: 'What is HMO maintenance management software?',
    answer:
      'It is software that keeps every repair and complaint in one HMO in a single list, so nothing is lost across WhatsApp threads and notebooks. Residents or staff log an issue against a room and a resident, you move it from open to in progress to resolved, and a short resolution note records what was done. PulseHub does this and adds the wider operational tasks an HMO carries: safety certificate deadlines, announcements to residents, leave and a visitor log, so the day-to-day of the property sits in one place rather than scattered across people and apps.',
  },
  {
    question: 'Can residents report repairs themselves?',
    answer:
      'Yes. There are three intake paths so a resident can report a fault the moment they notice it. A QR code on the wall (get a printable code from the Complaints screen), a short public code they can type, or the resident portal all open the same form. Staff can also log a complaint directly on a resident\u2019s behalf. Every route lands in the same list, tagged to the room and the resident, so you are not retyping anything or chasing where a message went.',
  },
  {
    question: 'Does it assign jobs to contractors?',
    answer:
      'No, and this is the honest line worth stating plainly. PulseHub is not a CAFM or work-order platform. There are no contractor logins or portals, no job-dispatch or scheduling engine, no planned preventive maintenance (PPM) calendar, and no parts or stock control beyond a simple inventory list. You assign the work to your own staff, get it done, and record the fix with a resolution note. It centralises the requests and their status; it does not dispatch contractors for you.',
  },
  {
    question: 'Can I see all my properties in one list?',
    answer:
      'Yes. If you run more than one HMO, each is a property under one login, and you can see maintenance and status across them rather than opening each building on its own. Manager logins are scoped to a single property, so a manager at one house cannot reach another branch, and an audit trail records who logged, changed or resolved each item. That keeps a portfolio honest without giving every manager the keys to everything.',
  },
  {
    question: 'Does it track safety deadlines too?',
    answer:
      'Yes. Alongside repairs, PulseHub has a Compliance tracker for the certificate deadlines an HMO lives by: gas safety, EICR, EPC and fire. It shows what is overdue, what is expiring soon and what is up to date, so a lapsed certificate does not creep up on you. It is a tracker that surfaces dates, not legal advice, and it does not file anything for you. For the detail, read our HMO compliance software and HMO compliance checklist guides.',
  },
  {
    question: 'Is there a free trial?',
    answer:
      'Yes. You can start a 14-day free trial with no card required, then book a demo if you would like a walkthrough for your own HMO or portfolio.',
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
      author: BLOG_AUTHOR,
      publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/`, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      isPartOf: { '@id': `${SITE_URL}${BLOG_BASE}#blog` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}${BLOG_BASE}` },
        { '@type': 'ListItem', position: 3, name: 'HMO maintenance management software', item: url },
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

export default function HmoMaintenanceManagementSoftwarePost() {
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
          <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.25rem)] font-medium leading-[1.08] tracking-tight">{post.heading}</h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-wide text-muted-foreground">
            <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished)}</time> · {post.readingMinutes} min read
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-5xl">
          <ProductScreenshot src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} priority label={post.image.label} sizes="(max-width: 1024px) calc(100vw - 2rem), 64rem" />
        </div>

        <div className="mx-auto mt-10 max-w-[50rem]">
          <P>
            <strong>
              Maintenance in an HMO is rarely one big job. It is dozens of small ones: a dripping tap in the shared
              bathroom, a hallway light out, mould in an en-suite, the Wi-Fi dropping every evening.
            </strong>{' '}
            Each is minor on its own, but there are a lot of them, they come from different people on different floors,
            and they get lost the moment they land in a WhatsApp thread or a notebook on the hall table. The problem is
            not fixing any single fault, it is keeping track of all of them at once.
          </P>
          <P>
            This guide is about putting every request in one place and moving it to done. It covers logging a repair or
            complaint however the resident reports it, tracking each item from open to resolved by room and resident, who
            actually does the work, the recurring tasks and deadlines that are not repairs at all, running several houses
            from one list, and one honest line on what this software is and is not. PulseHub handles the HMO side of this,
            and the screens here are from a real UK operator setup.
          </P>

          <aside className="mt-10 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
            <h2 id="key-takeaways" className="scroll-mt-28 font-display text-xl font-medium tracking-tight sm:text-2xl">Key takeaways</h2>
            <ul className="mt-4 space-y-3 text-[1.0625rem] leading-[1.7] text-foreground/85 marker:text-primary [&>li]:ml-5 [&>li]:list-disc sm:text-lg">
              <li>Every repair and complaint goes in one list, tagged to a room and a resident, not scattered across messages.</li>
              <li>Residents log issues by a wall QR code, a short public code or the resident portal; staff can log them too.</li>
              <li>You move each item open, in progress, resolved, and a resolution note records what was done.</li>
              <li>PulseHub is not a CAFM platform: no contractor portals, no job dispatch, no PPM calendar. You assign your own people and record the fix.</li>
              <li>The same place also tracks safety certificate deadlines, announcements, leave, visitors and an inventory list.</li>
              <li>Manager logins are scoped to one property, with an audit trail of who changed what.</li>
            </ul>
          </aside>

          <H2 id="log-every-request">Log every request in one place</H2>
          <P>
            The whole point of HMO task management is that there is one list, and everything lands in it. In PulseHub that
            list is the Complaints screen, subtitled &ldquo;Maintenance requests &amp; issues&rdquo;, and it does not mind
            where a report comes from. A resident can scan a QR code on the wall (you print one from the
            &ldquo;Get QR Code&rdquo; button), type a short public code, or open the <A href={routes.residentPortal}>resident
            portal</A> and raise it there. Staff can &ldquo;Log Complaint&rdquo; directly for someone who stops them in the
            corridor. Every route opens the same form and files into the same list.
          </P>
          <P>
            Each item carries what you need to act on it: the issue title, the resident who reported it, the room number,
            a timestamp and a short description. The titles read exactly as the day does:
          </P>
          <UL>
            <li>Heating not working, Room 4, reported this morning.</li>
            <li>Mould in en-suite shower, Room 2, with a photo attached.</li>
            <li>Dripping tap in shared bathroom, first floor.</li>
            <li>Wi-Fi drops in the evening, reported by two residents.</li>
            <li>Hallway light out, communal area.</li>
          </UL>
          <P>
            Because each one is tagged to a room and a resident from the start, you never have to work out which bathroom,
            which floor or who to tell when it is fixed. Nothing sits in a chat history that only one person can see, and
            nothing depends on remembering to write it down later. That tagging is what stops HMO{' '}
            <A href="/blog/hmo-tenant-management">tenant management</A> turning into guesswork about who said what, and it
            is the difference between a complaint you can act on in a week and one you half-remember when the resident asks
            again.
          </P>

          <H2 id="open-to-resolved">Track it from open to resolved</H2>
          <P>
            A request is only useful if you can see where it stands, so every item moves through three states: Open, then
            In Progress, then Resolved. A status rollup at the top counts how many sit in each, and filters (All, Open, In
            Progress, Resolved) let you pull up just the open ones in a morning or everything resolved this quarter. A date
            range (All time by default) and PDF or Excel export mean you can hand a landlord or an agent a clean record of
            what was reported and what was done.
          </P>
          <P>
            When you fix something, you mark it Resolved and add a resolution note: &ldquo;New washer fitted by Tom&rdquo;,
            &ldquo;Bulb replaced&rdquo;. That one line is the difference between a list and a memory. Three months on, when
            a resident says the tap is dripping again, you can see it was fixed in March, by whom, and what was done, rather
            than starting from nothing. Sorting by room shows a house with a recurring problem, and sorting by resident
            shows who reports a lot, both of which are useful before a renewal.
          </P>

          <H2 id="who-does-the-work">Who does the work</H2>
          <P>
            PulseHub is where the request lives and where its status is tracked. The work itself is done by your own
            people: a handyman, a cleaner, a manager, whoever you would normally send. You pick up the open item, get it
            sorted, and record the fix. Staff records, duties and the people side of the house sit in the same system, so
            the person you assigned and the job they closed are in one place rather than two.
          </P>
          <P>
            In a portfolio, access matters. Manager logins are scoped to a single property, so a manager at one house
            cannot see or touch another branch, and an audit trail records who logged, changed or resolved each item.
            Nothing is anonymous and nothing is editable without a trace, which keeps a multi-house operation honest when
            more than one person is working the list. If a resolution note says the washer was fitted and the tap is still
            dripping, you can see who closed it and when, and have that conversation with a fact rather than a hunch.
          </P>
          <Box title="The honest line on dispatch">
            <P>
              PulseHub is <strong>not a CAFM or work-order platform</strong>. There are no contractor logins or contractor
              portals, no job-dispatch or scheduling engine, no planned preventive maintenance (PPM) calendar, and no parts
              or stock control beyond a simple inventory list. You assign work to your own people, record the fix, and mark
              it resolved. It centralises the requests and their status; it does not dispatch contractors. If you need a
              full work-order system with a contractor network, PulseHub is the wrong tool and we would rather say so.
            </P>
          </Box>

          <H2 id="not-repairs">The recurring tasks and deadlines that are not repairs</H2>
          <P>
            Running an HMO is more than repairs, and the rest of the operational load tends to live in the same scattered
            places. PulseHub pulls the recurring tasks in alongside the maintenance list. The Compliance tracker holds the
            certificate deadlines a licensed HMO lives by: gas safety, EICR, EPC and fire, with overdue, expiring soon and
            up to date counts so a lapse does not sneak up on you. It surfaces dates, it is not legal advice, and it does
            not file anything for you.
          </P>

          <div className="mt-8">
            <ProductScreenshot src={ukScreenshots.compliance.src} alt={ukScreenshots.compliance.alt} width={ukScreenshots.compliance.width} height={ukScreenshots.compliance.height} label="Compliance · safety deadlines tracked, not legal advice" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
          </div>

          <P>
            Beyond certificates, the same system carries the day-to-day tasks: announcements to residents when the boiler
            is being serviced or the bins are moving, staff records and duties, leave, a visitor log and a simple inventory
            list of what each house holds. None of these are repairs, but all of them are the kind of thing that otherwise
            lives in a head or a notebook, and all of them are the sort of task that, left to memory, becomes the next
            complaint. An announcement that the water will be off for an hour saves five separate reports of no hot water;
            a logged service date explains why the boiler was touched at all. For the compliance side in depth, read our{' '}
            <A href="/blog/hmo-compliance-software">HMO compliance software</A> guide and the{' '}
            <A href="/blog/hmo-compliance">HMO compliance checklist</A>, and for the wider operation, our guide on{' '}
            <A href="/blog/how-to-manage-an-hmo">how to manage an HMO</A>.
          </P>

          <H2 id="one-list">One list across several HMOs</H2>
          <P>
            If you run more than one house, the same approach holds across the portfolio. Each HMO is a property under one
            login, so you can look at maintenance and status across buildings rather than opening each one in turn, and the
            dashboard gives you each property at a glance. The scoped manager logins mean each house has its own people
            working its own list, while you keep the view across all of them. A manager sees and works only their own
            house, so the lists never bleed into each other, and you still get the portfolio-wide read without logging in
            and out of five accounts.
          </P>

          <div className="mt-8">
            <ProductScreenshot src={ukScreenshots.dashboard.src} alt={ukScreenshots.dashboard.alt} width={ukScreenshots.dashboard.width} height={ukScreenshots.dashboard.height} label="Dashboard · one property at a glance" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
          </div>

          <P>
            That is the difference between HMO repairs tracked per house and a portfolio you can actually oversee. If you
            are still running several buildings from tabs and a spreadsheet, our guide on{' '}
            <A href="/blog/manage-multiple-hmo-properties-without-spreadsheets">managing multiple HMO properties without
            spreadsheets</A> walks through moving the whole operation, maintenance included, onto one{' '}
            <A href={routes.hmo}>HMO management software</A> platform.
          </P>

          <H2 id="honest">The honest line</H2>
          <P>
            Two things are worth repeating plainly. First, PulseHub centralises maintenance requests and their status; it
            does not dispatch contractors. There are no contractor portals, no scheduling engine and no PPM calendar. You
            run the work through your own staff and record what was done. Second, it records information, it is not a
            payment gateway, so any costs you log against a repair are a record, not a transaction. Within its lane,
            keeping every request, deadline and task in one list and moving each to done, it does the whole job. Outside it,
            if you need a true CAFM system, it is the wrong fit.
          </P>

          <H2 id="how-pulsehub-fits">How PulseHub fits</H2>
          <P>
            <A href={routes.hmo}>PulseHub</A> gives HMO operators one list for every repair and complaint, logged by QR
            code, public code or the <A href={routes.residentPortal}>resident portal</A>, tracked from open to resolved by
            room and resident, with resolution notes, export and scoped manager logins. Around that it tracks the safety
            certificate deadlines, announcements, leave, visitors and inventory that make up the rest of the operation,
            across one house or many. For the fuller picture, see HMO{' '}
            <A href="/blog/hmo-tenant-management">tenant management</A>,{' '}
            <A href="/blog/hmo-compliance-software">HMO compliance software</A>, the{' '}
            <A href="/blog/hmo-compliance">HMO compliance checklist</A>,{' '}
            <A href="/blog/how-to-manage-an-hmo">how to manage an HMO</A>, and the full{' '}
            <A href={routes.features}>feature list</A>.
          </P>

          <Box title="In short">
            <P>
              HMO maintenance is a tracking problem, not a fixing problem: dozens of small jobs across rooms that get lost
              in messages and notebooks. Look for software that logs every request in one place however the resident
              reports it, tags it to a room and a resident, moves it open to resolved with a note on what was done, and
              carries the safety deadlines and recurring tasks alongside. Be clear what it is not: PulseHub centralises the
              requests and their status, it does not dispatch contractors or replace a full CAFM system.
            </P>
          </Box>

          <div className="mt-8">
            <StartTrialButton location="other" size="lg" className="min-h-12 whitespace-normal bg-primary px-6 text-base hover:bg-primary/90" />
          </div>
        </div>
      </article>

      <section className="px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
        <div className="mx-auto max-w-[50rem]">
          <h2 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-8"><FaqList items={faqs} /></div>
        </div>
      </section>

      <CtaBand
        heading="Keep every HMO repair in one list, not in your messages."
        text="Log repairs and complaints by QR code, public code or the resident portal, track each from open to resolved by room and resident, and keep safety deadlines alongside. Start a 14-day free trial with no card required."
        secondaryHref={routes.hmo}
        secondaryLabel="HMO management software"
      />
    </SiteShell>
  )
}
