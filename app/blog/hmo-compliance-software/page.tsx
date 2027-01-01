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

const post = getBlogPost('hmo-compliance-software')!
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
    question: 'What is HMO compliance software?',
    answer:
      'It is software that keeps track of the certificates, licences and safety checks an HMO has to hold, with the date each one expires, so nothing slips past its renewal. PulseHub lists each item (gas safety, EICR, EPC, fire risk assessment, legionella, HMO licence, insurance and more), shows how many days are left, groups everything into a clear status of overdue, expiring soon, not recorded or up to date, and reminds you daily as a deadline approaches. It tracks the dates and documents you record. It is a tracker, not legal advice, and it does not certify compliance for you.',
  },
  {
    question: 'Does it tell me if I am legally compliant?',
    answer:
      'No, and it says so on the screen: this tool helps you track deadlines, it is not legal advice, and what it shows is based only on the dates and documents you have recorded. It cannot see a certificate you never entered, and it does not interpret the law for your building. The operator stays responsible for actually holding valid certificates and meeting every requirement. Think of it as a reliable prompt and a filing system, not a ruling on your legal position.',
  },
  {
    question: 'Which certificates does it track?',
    answer:
      'The common England HMO items, grouped so they are easy to scan: gas and electrical (gas safety record, renewed about every 12 months; electrical safety report or EICR, at least every 5 years; energy performance certificate or EPC, valid 10 years), fire safety (fire risk assessment, fire alarm system, emergency lighting, fire extinguishers), water and health (such as legionella risk), and licences and insurance (the HMO licence and your insurance). Each item carries a short plain-English note on how often it is needed and a deadline counted in days.',
  },
  {
    question: 'Does it do the Right to Rent check?',
    answer:
      'No. The resident admission record captures each resident\u2019s ID type and number and lets you upload documents, so the evidence you gather sits in one place with the rest of their record. PulseHub does not run the automated online Right to Rent or share-code check for you, and it is not legal advice on immigration status. You still carry out the check itself and keep your own dated evidence; the software is where you store and find it.',
  },
  {
    question: 'Does it work for student accommodation?',
    answer:
      'Yes. The same safety certificates apply to independent and purpose-built student housing and to student HMOs, so student-accommodation operators use the same tracker: gas safety, EICR, EPC, fire risk assessment and the rest, per property, with reminders. Student housing compliance is the same shape of problem as HMO compliance, which is why one tool covers both.',
  },
  {
    question: 'Is there a free trial?',
    answer:
      'Yes. You can start a 14-day free trial with no card required, add your properties and their certificate dates, and see the whole portfolio status before you decide. Book a demo if you would like a walkthrough for your own buildings.',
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
        { '@type': 'ListItem', position: 3, name: 'HMO compliance software', item: url },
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

export default function HmoComplianceSoftwarePost() {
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
              HMO compliance comes down to dates and documents. A short list of certificates, each with an expiry, and the
              evidence to prove you hold them. Nothing clever, until one of those dates slips past unnoticed.
            </strong>{' '}
            A lapsed gas safety record, an EICR that quietly aged out, a fire risk assessment nobody revisited: each is a
            real risk to your residents, your licence and your standing with the council, and each is the kind of thing a
            busy operator forgets precisely because it only comes round once a year or once every few years.
          </P>
          <P>
            HMO compliance software exists to hold those dates for you and keep the paperwork in one place. This guide
            covers what a tracker like PulseHub actually records, how it shows a whole portfolio at a glance, how it warns
            you before a deadline bites, where you attach the certificate and who is responsible for it, how the same tool
            serves student housing compliance, and the honest limits of what any tracker can and cannot do. One point runs
            through all of it: this is a tracker, not legal advice, and the operator stays responsible for the law.
          </P>

          <aside className="mt-10 rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
            <h2 id="key-takeaways" className="scroll-mt-28 font-display text-xl font-medium tracking-tight sm:text-2xl">Key takeaways</h2>
            <ul className="mt-4 space-y-3 text-[1.0625rem] leading-[1.7] text-foreground/85 marker:text-primary [&>li]:ml-5 [&>li]:list-disc sm:text-lg">
              <li>HMO compliance is really about dates and documents: track every certificate deadline and one slipped date stops being a surprise.</li>
              <li>A status rollup (overdue, expiring soon, not recorded, up to date) shows where every property stands in a glance.</li>
              <li>Items cover gas safety, EICR, EPC, fire safety, legionella, the HMO licence and insurance, each with a plain-English note and a deadline.</li>
              <li>Attach the certificate as evidence, assign the item to a staff member, and get daily reminders as a deadline approaches.</li>
              <li>The same certificates apply to student housing, so the tracker serves student-accommodation operators too.</li>
              <li>It is a tracker, not legal advice: it tracks what you record, does not file with a council, and does not certify compliance.</li>
            </ul>
          </aside>

          <H2 id="what-it-tracks">What HMO compliance software tracks</H2>
          <P>
            The core of HMO compliance tracking is a list of items, each one a certificate, check or document with a date
            attached. PulseHub groups them so the list stays readable rather than becoming one long scroll. The groups,
            built for England, are the ones most HMO operators will recognise.
          </P>
          <UL>
            <li>
              <strong>Gas and electrical.</strong> The gas safety record, renewed about every 12 months; the electrical
              safety report, or EICR, at least every 5 years; and the energy performance certificate, or EPC, valid for
              10 years and usually needing at least a rating of E to let.
            </li>
            <li>
              <strong>Fire safety.</strong> The fire risk assessment, the fire alarm system, emergency lighting and fire
              extinguishers, each tracked as its own item with its own review or service date.
            </li>
            <li>
              <strong>Water and health.</strong> Checks such as the legionella risk assessment, so the water-safety side of
              the building is not overlooked.
            </li>
            <li>
              <strong>Licences and insurance.</strong> The HMO licence itself and your insurance, both of which have
              renewal dates that are easy to lose track of among the safety certificates.
            </li>
          </UL>
          <P>
            Each item shows a short plain-English note on how often it is needed, so you are not guessing whether the EICR
            is a yearly or a five-yearly job, next to the deadline for that property. The point is not to teach you the
            rules but to make sure a date you already know about does not disappear.
          </P>

          <H2 id="portfolio">See the whole portfolio at a glance</H2>
          <P>
            Open the Compliance screen and the first thing you see is a status rollup across four tiles: overdue, expiring
            soon, not recorded, and up to date. That single row answers the question you actually care about, which is
            whether anything needs attention right now, before you read a single certificate name. The &ldquo;not
            recorded&rdquo; tile matters as much as the others, because a date you never entered is a gap, not a pass, and
            the tool is honest about the difference.
          </P>
          <P>
            A property switcher moves you between buildings, and a portfolio view shows which properties are compliant on
            the dates you have recorded and which are not, so an operator with ten HMOs is not clicking through ten
            screens to find the one with a problem. The dashboard sits alongside it, giving you the rest of the picture for
            a single building, rent, occupancy and the month, in the same place.
          </P>

          <div className="mt-8">
            <ProductScreenshot src={ukScreenshots.dashboard.src} alt={ukScreenshots.dashboard.alt} width={ukScreenshots.dashboard.width} height={ukScreenshots.dashboard.height} label="Dashboard · one HMO at a glance" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
          </div>

          <H2 id="deadlines">Deadlines and reminders before they bite</H2>
          <P>
            A status that only tells you something is overdue has already failed you. The value of a certificate tracker is
            in the warning beforehand, and every item in PulseHub carries a live countdown, &ldquo;due in 25 days&rdquo;
            rather than a buried date you have to work out for yourself. As a deadline approaches, daily reminders flag it,
            so the gas safety record coming up for renewal is in front of you with time to book the engineer, not
            discovered the week after it lapsed.
          </P>
          <P>
            That lead time is the whole point. Certificates that renew once a year or once every five years are exactly the
            ones a human forgets, because nothing in the daily running of the building prompts them. Letting the software
            carry that memory turns compliance from a scramble into a routine: the item surfaces, you act, you attach the
            new certificate, the countdown resets.
          </P>

          <H2 id="evidence">Evidence files and who is responsible</H2>
          <P>
            A deadline is only half the job; you also need the proof. Each item has an &ldquo;update&rdquo; or
            &ldquo;renew&rdquo; action where you attach the new certificate or evidence file, so the document and its date
            live together. When a council, an insurer or a prospective buyer asks for the current gas safety record, it is
            against that item, not in an inbox or a drawer, and the history of past certificates stays with it.
          </P>
          <P>
            Responsibility is explicit too. You can assign an item to a member of staff, so the fire alarm service belongs
            to the person who books it and the EPC belongs to whoever handles it, rather than everything resting vaguely on
            &ldquo;the office&rdquo;. In a portfolio run by more than one person, that is the difference between a task
            owned and a task assumed. Pair this with <A href="/blog/hmo-maintenance-management-software">HMO maintenance management</A> and
            the reactive repairs and the scheduled compliance work sit in the same system rather than two.
          </P>

          <H2 id="student-housing">Compliance for student housing too</H2>
          <P>
            The same safety certificates that apply to a shared house apply to independent and purpose-built student
            housing and to student HMOs: gas safety, EICR, EPC, fire risk assessment, emergency lighting, the licence and
            the rest. Student housing compliance is not a separate discipline, it is the same list of dates and documents
            against buildings that happen to be let to students, often with a tighter turnover each summer.
          </P>
          <P>
            So a student-accommodation operator uses the same tracker, per property, with the same reminders and the same
            evidence files. If students are your main residents, it pairs naturally with{' '}
            <A href={routes.student}>student accommodation management software</A> for the occupancy, billing and resident
            side of the same buildings, with the compliance tracker keeping the certificates straight underneath.
          </P>

          <H2 id="right-to-rent">Right to Rent and resident data</H2>
          <P>
            Compliance in an HMO is not only about the building; it reaches the residents too, and here it is worth being
            precise about what PulseHub does and does not do. The resident admission record captures each resident&rsquo;s
            ID type and number and lets you upload documents, so the evidence you gather for Right to Rent sits in one place
            with the rest of their record, easy to find when you need it.
          </P>
          <P>
            What it does not do is run the automated online Right to Rent or share-code check for you, and it is not legal
            advice on anyone&rsquo;s immigration status. You carry out the check and keep your own dated evidence; the
            software is the organised place that holds it. On data protection, there is an audit trail of changes, a privacy
            page, and erasure of a resident&rsquo;s record on request, so the GDPR side of holding resident data is handled
            properly rather than ignored.
          </P>

          <div className="mt-8">
            <ProductScreenshot src={screenshots.residents.src} alt={screenshots.residents.alt} width={screenshots.residents.width} height={screenshots.residents.height} label="Residents · IDs and documents on file" sizes="(max-width: 820px) calc(100vw - 2rem), 50rem" />
          </div>

          <H2 id="honest-line">The honest line: a tracker, not legal advice</H2>
          <P>
            This matters enough to say plainly, and the product says it on the screen: &ldquo;This tool helps you track
            deadlines. It is not legal advice. Based on the dates and documents you&rsquo;ve recorded.&rdquo; Read that as
            written. PulseHub tracks the dates and documents you record, and nothing else. It does not file anything with a
            council, it does not inspect your building, it does not certify or guarantee compliance, and it is not legal
            advice.
          </P>
          <P>
            The consequence is simple. If a certificate is not entered, the tool cannot warn you about it, so the rollup is
            only as complete as what you have recorded. And a green &ldquo;up to date&rdquo; status means the date you
            recorded has not passed, not that a court or a council agrees you are compliant. The operator stays responsible
            for actually holding valid certificates, carrying out the checks and meeting the law. A good tracker makes that
            responsibility easier to carry; it never takes it off your shoulders. This tracker is also built for England
            specifically, so it is not presented as a global compliance tool.
          </P>

          <H2 id="pulsehub">How PulseHub fits</H2>
          <P>
            <A href={routes.hmo}>HMO management software</A> from PulseHub carries this compliance tracker alongside the
            occupancy, billing and resident records for the same buildings, so the certificates are not a spreadsheet off
            to one side. It is built for <A href={routes.uk}>UK accommodation operators</A> running shared houses and
            student lets. If you want the rules rather than the software, our{' '}
            <A href="/blog/hmo-compliance">HMO compliance checklist for England</A> walks through what each certificate is
            and when it is due; this page is about the tool that tracks those dates, that one is the checklist of the dates
            themselves. For the day-to-day, see how to{' '}
            <A href="/blog/manage-multiple-hmo-properties-without-spreadsheets">manage multiple HMO properties without
            spreadsheets</A>, the wider view in{' '}
            <A href="/blog/how-to-manage-an-hmo">how to manage an HMO</A>, and the repairs side in{' '}
            <A href="/blog/hmo-maintenance-management-software">HMO maintenance management</A>.
          </P>

          <Box title="In short">
            <P>
              HMO compliance software turns a scatter of renewal dates into one list with a status, a countdown and the
              certificate attached. Look for a status rollup across your portfolio, plain-English notes and deadlines on
              each item, reminders before a date bites, evidence files and an owner per item, and support for student
              housing on the same tool. And be clear what it is: a tracker, not legal advice. PulseHub tracks the dates and
              documents you record for your England properties; you stay responsible for holding valid certificates and
              meeting the law.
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
        heading="Track every certificate and deadline, before it slips."
        text="Gas safety, EICR, EPC, fire and licences in one tracker, with a portfolio status, evidence files and reminders. Start a 14-day free trial with no card required."
        secondaryHref={routes.hmo}
        secondaryLabel="HMO management software"
      />
    </SiteShell>
  )
}
