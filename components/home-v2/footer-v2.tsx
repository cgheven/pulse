import Link from 'next/link'
import { C } from '@/components/home-v2/data'
import { audienceLinks, featureLinks, routes } from '@/lib/navigation'
import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  LINKEDIN_URL,
  PRIVACY_URL,
  SITE_NAME,
  TERMS_URL,
  WHATSAPP_DISPLAY,
  YOUTUBE_URL,
} from '@/lib/site'

const MARKETS = [
  { href: routes.uk, label: 'United Kingdom' },
  { href: routes.us, label: 'United States' },
  { href: routes.australia, label: 'Australia' },
  { href: routes.canada, label: 'Canada' },
  { href: routes.india, label: 'India' },
  { href: routes.pakistan, label: 'Pakistan' },
]

const COMPANY = [
  { href: routes.about, label: 'About' },
  { href: routes.contact, label: 'Contact' },
  { href: routes.pricing, label: 'Pricing' },
  { href: routes.lifetime, label: 'Lifetime deal' },
  { href: routes.blog, label: 'Blog' },
  { href: routes.guide, label: 'Guide' },
]

// De-duplicate audience entries (Dormitories reuses the student page).
const audience = audienceLinks.filter((item, index, all) => all.findIndex((other) => other.href === item.href) === index)

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="flex min-w-[150px] flex-col gap-2.5">
      <h2 className="font-gabarito text-[15px] font-bold tracking-wide text-white">{title}</h2>
      <ul className="flex flex-col gap-2 text-[15px]">
        {links.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <Link href={item.href} className="no-underline hover:text-white" style={{ color: C.onNavy }}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** v2 homepage footer. Keeps the mockup's navy look but carries the full internal-link
 *  map (product, audiences, company, markets) for SEO equity, plus real contact and legal. */
export default function FooterV2() {
  return (
    <footer className="text-[16px]" style={{ background: C.N, color: C.onNavy }}>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-5 py-14">
        <div className="flex flex-wrap gap-10">
          <div className="flex max-w-xs flex-col gap-3">
            <span className="font-gabarito text-xl font-extrabold text-white">{SITE_NAME}</span>
            <p style={{ color: C.onNavy }}>
              {SITE_NAME} is accommodation management software for HMOs, co-living, hostels, PGs and guesthouses. Run it all from WhatsApp.
            </p>
          </div>
          <div className="flex flex-1 flex-wrap gap-x-10 gap-y-8">
            <Column title="Product" links={featureLinks.map((item) => ({ href: item.href, label: item.label }))} />
            <Column title="Who it's for" links={audience.map((item) => ({ href: item.href, label: item.label }))} />
            <Column title="Company" links={COMPANY} />
            <Column title="Markets" links={MARKETS} />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t pt-6" style={{ borderColor: 'rgba(255,255,255,0.14)' }}>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <a href={`mailto:${CONTACT_EMAIL}`} className="no-underline hover:text-white" style={{ color: C.onNavy }}>
              {CONTACT_EMAIL}
            </a>
            <span>{WHATSAPP_DISPLAY}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={PRIVACY_URL} rel="noopener noreferrer" className="no-underline hover:text-white" style={{ color: C.onNavy }}>
              Privacy
            </a>
            <a href={TERMS_URL} rel="noopener noreferrer" className="no-underline hover:text-white" style={{ color: C.onNavy }}>
              Terms
            </a>
            <Link href={routes.cookies} className="no-underline hover:text-white" style={{ color: C.onNavy }}>
              Cookies
            </Link>
            <span>© {new Date().getFullYear()} {SITE_NAME}</span>
          </div>
          <div className="flex gap-4">
            <a href={LINKEDIN_URL} rel="noopener noreferrer" className="no-underline hover:text-white" style={{ color: C.onNavy }}>
              LinkedIn
            </a>
            <a href={YOUTUBE_URL} rel="noopener noreferrer" className="no-underline hover:text-white" style={{ color: C.onNavy }}>
              YouTube
            </a>
            <a href={FACEBOOK_URL} rel="noopener noreferrer" className="no-underline hover:text-white" style={{ color: C.onNavy }}>
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
