export const SITE_URL = 'https://www.yourpulse.io'
export const SITE_NAME = 'PulseHub'
export const SITE_TITLE = 'Accommodation Management Software | PulseHub'
export const SITE_DESCRIPTION =
  'Manage rooms, residents, rent, payments, occupancy and multiple properties with PulseHub accommodation management software.'

export const APP_ORIGIN = 'https://app.yourpulse.io'
export const SIGN_IN_URL = `${APP_ORIGIN}/login`
export const SIGN_UP_URL = `${APP_ORIGIN}/signup`

/**
 * Build the signup URL, optionally carrying the chosen plan state so app.yourpulse.io/signup
 * can preselect it. Keys are the agreed contract: track (ai_only | full_pms),
 * plan (ai_receptionist | basic | standard | business), billing (monthly | annual),
 * region (region code, e.g. gb), product (receptionist | hms). `product` sets the trial's
 * conversion content_name in the app (empty / omitted defaults to hms), so receptionist ad
 * traffic must pass product=receptionist. Any omitted key is simply left off. With no params
 * this returns the plain SIGN_UP_URL, so existing callers are unchanged.
 */
export function buildSignupUrl(params?: {
  track?: string
  plan?: string
  billing?: string
  region?: string
  product?: string
}): string {
  if (!params) return SIGN_UP_URL
  const query = new URLSearchParams()
  if (params.track) query.set('track', params.track)
  if (params.plan) query.set('plan', params.plan)
  if (params.billing) query.set('billing', params.billing)
  if (params.region) query.set('region', params.region)
  if (params.product) query.set('product', params.product)
  const qs = query.toString()
  return qs ? `${SIGN_UP_URL}?${qs}` : SIGN_UP_URL
}

export const PRIVACY_URL = `${APP_ORIGIN}/privacy`
export const TERMS_URL = `${APP_ORIGIN}/terms`

/**
 * Book-a-demo lead capture. Lives in the Pulse app; called client-side from the
 * marketing site (CORS is pre-allowed for the yourpulse.io origins). No API key.
 */
export const BOOK_DEMO_ENDPOINT = `${APP_ORIGIN}/api/book-demo`

/**
 * Google Calendar Appointment Schedule. Shown in the demo-form success state so
 * leads self-book a slot (both parties get an automatic calendar invite).
 */
export const BOOK_DEMO_CALENDAR_URL = 'https://calendar.app.google/YuHA1aZFPmEarjhF9'

/** Optional done-for-you data migration / setup service, offered via Upwork. */
export const UPWORK_SETUP_URL =
  'https://www.upwork.com/services/product/admin-customer-support-i-will-set-up-your-hmo-or-accommodation-management-system-2105597103667895891'

export const CONTACT_EMAIL = 'musab.khan@yourpulse.io'

/** Official WhatsApp business line for direct enquiries (click-to-chat). */
export const WHATSAPP_NUMBER = '923327857333'
export const WHATSAPP_DISPLAY = '+92 332 7857333'

/** Build a WhatsApp click-to-chat URL with a pre-filled first message. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_URL = buildWhatsAppUrl('Hi PulseHub, I would like to know more about PulseHub.')

/**
 * Pre-filled guest-style opener for the hero "Try it on WhatsApp" live demo, so a
 * visitor instantly sees the AI Receptionist reply with availability and rates.
 */
export const WHATSAPP_DEMO_MESSAGE = 'Do you have a room this weekend?'
export const WHATSAPP_DEMO_URL = buildWhatsAppUrl(WHATSAPP_DEMO_MESSAGE)

/**
 * Owner-intent opener for "Set up on WhatsApp" CTAs. Unlike the guest-style demo
 * message above, this is what a property owner (the site visitor) sends to start
 * with PulseHub, so the pre-filled text matches the button's intent.
 */
export const WHATSAPP_SETUP_MESSAGE = 'Hi PulseHub, set up my property.'
export const WHATSAPP_SETUP_URL = buildWhatsAppUrl(WHATSAPP_SETUP_MESSAGE)

/** Official brand profiles. Used for Organization sameAs (entity disambiguation) and the footer. */
export const LINKEDIN_URL = 'https://www.linkedin.com/company/yourpulse-io'
export const YOUTUBE_URL = 'https://www.youtube.com/@PulsehubSoftwares'
export const FACEBOOK_URL = 'https://www.facebook.com/getpulsehub'
export const SOCIAL_LINKS = [LINKEDIN_URL, YOUTUBE_URL, FACEBOOK_URL]

/**
 * Real company and founder identity. Powers Organization + Person schema for
 * E-E-A-T (entity verification, physical location, author attribution). Every
 * value here must stay true to the registered business and real people.
 */
export const LEGAL_NAME = 'PULSEHUB (SMC-PRIVATE) LIMITED'
export const FOUNDING_YEAR = '2026'
export const TEAM_SIZE = 3
export const ORG_CITY = 'Karachi'
export const ORG_COUNTRY = 'Pakistan'
export const ORG_COUNTRY_CODE = 'PK'

/** Founder and primary content author. Byline shows "Musab"; schema carries the full name. */
export const FOUNDER_NAME = 'Musab Khan'
export const AUTHOR_BYLINE = 'Musab'
export const FOUNDER_LINKEDIN = 'https://www.linkedin.com/in/musab1995'
export const AUTHOR_IMAGE_PATH = '/team/musab-khan.jpg'
/** Stable @id for the author/founder Person entity, anchored on the About page. */
export const AUTHOR_ID = `${SITE_URL}${'/about'}#musab-khan`

/** Topics the brand and founder demonstrably cover. Feeds Organization/Person knowsAbout. */
export const KNOWS_ABOUT = [
  'HMO management',
  'Student accommodation management',
  'Co-living management',
  'Hostel management',
  'PG and paying-guest management',
  'Rent collection',
  'Property and occupancy management',
]

/**
 * Canonical author Person entity, referenced by @id from blog posts and defined
 * in full on the About page. worksFor is inlined so each page's graph is self-contained.
 */
export const BLOG_AUTHOR = {
  '@type': 'Person',
  '@id': AUTHOR_ID,
  name: FOUNDER_NAME,
  url: AUTHOR_ID,
  image: `${SITE_URL}${AUTHOR_IMAGE_PATH}`,
  jobTitle: 'Founder',
  sameAs: [FOUNDER_LINKEDIN],
  knowsAbout: KNOWS_ABOUT,
  worksFor: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
} as const

/**
 * Paid Marketplace add-ons. Each is a separate subscription and is NOT part of the
 * lifetime deal, which covers the core platform only. Keep this in step with the
 * in-app Marketplace so the lifetime page stays honest about what is excluded.
 */
export const MARKETPLACE_ADDONS: { name: string; description: string }[] = [
  { name: 'AI Receptionist', description: '24/7 WhatsApp auto-replies to guest enquiries' },
  { name: 'Ask Pulse', description: 'WhatsApp AI assistant for your business' },
  { name: 'WhatsApp Reminders', description: 'automatic rent reminders to residents' },
  { name: 'Custom Email Domain', description: 'resident emails from your own verified domain' },
  { name: 'Late Return Alerts', description: 'auto-alert an emergency contact on a late return' },
  { name: 'Attendance Terminals', description: 'fingerprint and face check-ins, logged automatically' },
]

/** Sibling products in the Pulse suite (separate subdomains). Surfaced in the footer. */
export const OTHER_PRODUCTS: { name: string; url: string }[] = [
  { name: 'Building Management System', url: 'https://building.yourpulse.io/' },
  { name: 'Gym Management System', url: 'https://gym.yourpulse.io/' },
  { name: 'Poultry Management System', url: 'https://poultry.yourpulse.io/' },
  { name: 'Inventory Management System', url: 'https://inventory.yourpulse.io/' },
  { name: 'Clinic Management System', url: 'https://clinic.yourpulse.io/' },
]

export const DEMO_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Book a PulseHub demonstration')}&body=${encodeURIComponent(
  'Hello PulseHub team,\n\nI would like to book a demonstration of PulseHub for my accommodation operations.\n\nProperty type:\nNumber of properties:\nNumber of rooms or beds:\n\nThank you.',
)}`

/** Public live lifetime-spot count: { total, sold, remaining }. Open CORS, cached ~60s. */
export const LTD_SEATS_API = `${APP_ORIGIN}/api/public/ltd-seats`

/**
 * Where a "Claim this seat" click goes: the billing section in the Pulse app, which
 * shows the lifetime plans ("Pay once, own it forever") with their own Get Lifetime
 * buttons, so no plan or currency needs to be passed from here.
 */
export const LIFETIME_CHECKOUT_URL = `${APP_ORIGIN}/billing`

export const SALES_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('PulseHub sales enquiry')}`
export const SUPPORT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('PulseHub support enquiry')}`
export const GENERAL_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('PulseHub general enquiry')}`
