export const MONTHS_PAID_ANNUALLY = 10
export const MONTHS_INCLUDED_ANNUALLY = 12
export const ANNUAL_MONTHS_SAVED = MONTHS_INCLUDED_ANNUALLY - MONTHS_PAID_ANNUALLY

/** Shown verbatim on pricing: Meta bills WhatsApp service replies above the free tier directly. */
export const META_FREE_REPLIES_NOTE =
  'Meta includes 1,000 free WhatsApp replies per number each month. Above that, Meta bills you directly at its own rates, with no markup from us. Add a payment card in your Meta account so replies keep going out after the first 1,000.'

/**
 * Property count at or above which pricing becomes a custom Enterprise quote (both tracks).
 * Accounts self-serve up to 20 properties (Business + the per-extra-property rate above 5);
 * 21 or more is a custom quote.
 */
export const ENTERPRISE_FROM_PROPERTIES = 21

/**
 * Free-trial length by track, in days. The AI Receptionist-only track (a mini PMS) runs a
 * 7-day trial; the full PMS + AI Receptionist runs 14 days. Single source so copy never drifts.
 */
export const TRIAL_DAYS: Record<TrackId, number> = { ai_only: 7, full_pms: 14 }

/**
 * Two public pricing tracks, aligned with the two signup paths:
 *  - ai_only : the AI Receptionist on its own (answer WhatsApp leads).
 *  - full_pms: the full PMS with the AI Receptionist bundled in (manage the whole property).
 * These string values are passed to app.yourpulse.io/signup as `track`.
 */
export type TrackId = 'ai_only' | 'full_pms'

/** Plan identifiers passed to signup as `plan`. ai_receptionist belongs to the ai_only track. */
export type PlanId = 'ai_receptionist' | 'basic' | 'standard' | 'business'

/** Platform capabilities included on every Full PMS plan. Plans differ by property allowance. */
export const corePlanFeatures = [
  'AI Receptionist: 24/7 WhatsApp auto-replies',
  'Property management',
  'Room and occupancy management',
  'Resident records',
  'Rent and payment tracking',
  'Maintenance management',
  'Utility and bill allocation',
  'Reports and financial insights',
  'Team access',
] as const

/** What the standalone AI Receptionist track does, shown on its single pricing card. */
export const aiReceptionistFeatures = [
  '24/7 WhatsApp auto-replies, text and voice notes',
  'Checks live availability and rates for you',
  'Captures bookings and sends a booking link',
  'Hands off to you when a human is needed',
] as const

export type TierId = 'basic' | 'standard' | 'business'

/** Full PMS tier structure is the same in every tiered market; only the amounts change. */
export const tiers: {
  id: TierId
  name: string
  properties: number
  propertyLabel: string
  description: string
  highlight: boolean
}[] = [
  { id: 'basic', name: 'Basic', properties: 1, propertyLabel: '1 property', description: 'For one accommodation property.', highlight: false },
  { id: 'standard', name: 'Standard', properties: 3, propertyLabel: 'Up to 3 properties', description: 'For a growing portfolio of up to 3 properties.', highlight: true },
  { id: 'business', name: 'Business', properties: 5, propertyLabel: 'Up to 5 properties', description: 'For a larger portfolio of up to 5 properties.', highlight: false },
]

/**
 * The one-time lifetime deal covers more properties per tier than the monthly plans: the
 * lifetime Business tier is up to 10 properties (the monthly Business tier is 5). Lifetime
 * pricing reuses the same per-tier amounts, but shows these allowances/labels instead.
 */
export const lifetimeTierMeta: Record<TierId, { properties: number; propertyLabel: string; description: string }> = {
  basic: { properties: 1, propertyLabel: '1 property', description: 'For one accommodation property.' },
  standard: { properties: 3, propertyLabel: 'Up to 3 properties', description: 'For a growing portfolio of up to 3 properties.' },
  business: { properties: 10, propertyLabel: 'Up to 10 properties', description: 'For a larger portfolio of up to 10 properties.' },
}

export type RegionCode =
  | 'gb' | 'ie' | 'au' | 'ca' | 'nz' | 'sg' | 'my' | 'ae' | 'sa' | 'in' | 'za' | 'bd' | 'np' | 'ph' | 'pk' | 'default'

/** One volume band of a branch-tiered market: rate per branch up to a branch count. */
export type BranchTier = {
  /** Inclusive upper bound of branches for this per-branch rate. */
  upTo: number
  /** Monthly price per branch at this volume, in the region's currency. */
  perBranchMonthly: number
}

/** A paid add-on offered in a specific market only. */
export type PricingAddon = {
  name: string
  perBranchMonthly: number
  description: string
}

/** Standalone AI Receptionist track pricing: a 1-property base plus a per-extra-property rate. */
export type AiOnlyPricing = {
  /** Monthly price for the first property, in the region's currency. */
  base: number
  /** Monthly price for each additional property, in the region's currency. */
  extra: number
}

export type Region = {
  code: RegionCode
  /** Label shown in the country selector. */
  label: string
  currency: string
  /** Display symbol/prefix used in front of the amount (matches the app's pricing). */
  symbol: string
  /**
   * 'tiered' markets carry the two-track pricing below.
   * 'branch-tiered' markets price per branch, with the rate dropping as branch count grows
   * (Pakistan only; left on its bespoke model and not part of the two-track rollout).
   */
  model: 'tiered' | 'branch-tiered'
  /** Full PMS + AI Receptionist track: monthly amount per tier (property allowance). */
  monthly?: Record<TierId, number>
  /** Full PMS track: monthly price for each property beyond the Business allowance. */
  fullPmsExtra?: number
  /** AI Receptionist-only track pricing. */
  aiOnly?: AiOnlyPricing
  /** One-time founder lifetime-deal price per tier, in the region's currency. Present only on markets in the LTD. */
  lifetime?: Record<TierId, number>
  branchTiers?: BranchTier[]
  /** Branch count at or above which pricing becomes a custom Enterprise quote. */
  enterpriseFrom?: number
  /** Optional paid add-ons available in this market only. */
  addons?: PricingAddon[]
}

function tiered(
  code: RegionCode,
  label: string,
  currency: string,
  symbol: string,
  /** Full PMS monthly prices [basic, standard, business]. */
  pms: [number, number, number],
  /** Full PMS monthly price per extra property (6+). */
  pmsExtra: number,
  /** AI Receptionist-only track [base (1 property), per extra property]. */
  ai: [number, number],
  /** Optional one-time lifetime-deal prices [basic, standard, business] for this market. */
  lifetime?: [number, number, number],
): Region {
  return {
    code,
    label,
    currency,
    symbol,
    model: 'tiered',
    monthly: { basic: pms[0], standard: pms[1], business: pms[2] },
    fullPmsExtra: pmsExtra,
    aiOnly: { base: ai[0], extra: ai[1] },
    ...(lifetime ? { lifetime: { basic: lifetime[0], standard: lifetime[1], business: lifetime[2] } } : {}),
  }
}

/**
 * Single source of truth for marketing display. Mirrors the app's tier-pricing.
 * Annual is always monthly x 10 (two months free), so only the monthly figure is stored.
 * Lifetime prices are retained (de-emphasized in the UI) so /lifetime keeps working.
 */
export const regions: Region[] = [
  tiered('gb', 'United Kingdom', 'GBP', '£', [35, 69, 119], 18, [25, 15], [499, 899, 1499]),
  tiered('ie', 'Ireland', 'EUR', '€', [39, 79, 139], 22, [29, 17], [549, 999, 1699]),
  tiered('au', 'Australia', 'AUD', 'A$', [65, 129, 229], 35, [39, 25], [899, 1799, 2999]),
  tiered('ca', 'Canada', 'CAD', 'C$', [59, 119, 199], 32, [35, 22], [899, 1699, 2799]),
  tiered('nz', 'New Zealand', 'NZD', 'NZ$', [75, 139, 249], 39, [45, 27], [999, 1899, 3299]),
  tiered('sg', 'Singapore', 'SGD', 'S$', [59, 119, 199], 32, [35, 22], [899, 1699, 2799]),
  // UAE, Saudi Arabia and Malaysia are listed separately but priced in US dollars
  // (Paddle cannot charge AED, SAR or MYR).
  tiered('my', 'Malaysia', 'USD', '$', [39, 79, 139], 22, [23, 13], [569, 1099, 1819]),
  tiered('ae', 'United Arab Emirates', 'USD', '$', [45, 89, 149], 23, [27, 16], [629, 1229, 2049]),
  tiered('sa', 'Saudi Arabia', 'USD', '$', [45, 85, 149], 23, [26, 16], [619, 1199, 1999]),
  tiered('in', 'India', 'INR', '₹', [5499, 10999, 18999], 2999, [2499, 1499], [79999, 149999, 279999]),
  tiered('za', 'South Africa', 'ZAR', 'R', [749, 1399, 2499], 399, [449, 269], [9999, 18999, 32999]),
  tiered('bd', 'Bangladesh', 'USD', '$', [39, 69, 109], 17, [19, 12], [549, 899, 1499]),
  tiered('np', 'Nepal', 'USD', '$', [39, 69, 109], 17, [19, 12], [549, 899, 1499]),
  // Philippines shares BD/NP's PMS and lifetime prices, but the AI Receptionist-only
  // track is priced like the default market ($29 base / $19 per extra), not BD/NP's $19/$12.
  tiered('ph', 'Philippines', 'USD', '$', [39, 69, 109], 17, [29, 19], [549, 899, 1499]),
  {
    code: 'pk',
    label: 'Pakistan',
    currency: 'PKR',
    symbol: 'PKR ',
    model: 'branch-tiered',
    branchTiers: [
      { upTo: 1, perBranchMonthly: 6000 },
      { upTo: 4, perBranchMonthly: 5500 },
      { upTo: 8, perBranchMonthly: 5000 },
      { upTo: 15, perBranchMonthly: 4500 },
      { upTo: 20, perBranchMonthly: 4000 },
    ],
    enterpriseFrom: 21,
    addons: [
      {
        name: 'AI Receptionist',
        perBranchMonthly: 5000,
        description: 'Automated 24/7 WhatsApp replies, voice-note understanding and lead capture, per branch.',
      },
    ],
  },
  tiered('default', 'Other countries', 'USD', '$', [45, 89, 149], 22, [29, 19], [649, 1199, 1999]),
]

export const DEFAULT_REGION_CODE: RegionCode = 'gb'
export const regionCodes = regions.map((region) => region.code)

export function getRegion(code: string): Region {
  return regions.find((region) => region.code === code) ?? regions.find((region) => region.code === DEFAULT_REGION_CODE)!
}

export function annualFor(monthly: number) {
  return monthly * MONTHS_PAID_ANNUALLY
}

export function annualSaving(monthly: number) {
  return monthly * ANNUAL_MONTHS_SAVED
}

/** Format an amount using the region's own symbol, e.g. "£149", "₹1,49,990", "AED 599".
 *  INR uses the Indian (lakh/crore) digit grouping to match how the app shows rupees. */
export function formatPrice(amount: number, region: Region) {
  const locale = region.currency === 'INR' ? 'en-IN' : 'en-US'
  return `${region.symbol}${amount.toLocaleString(locale)}`
}

export type RegionPlan = {
  id: TierId
  name: string
  description: string
  propertyLabel: string
  properties: number
  highlight: boolean
  monthly: number
  annual: number
}

/** The three Full PMS tier plans priced for a given (tiered) region. */
export function regionPlans(region: Region): RegionPlan[] {
  if (region.model !== 'tiered' || !region.monthly) return []
  return tiers.map((tier) => ({
    id: tier.id,
    name: tier.name,
    description: tier.description,
    propertyLabel: tier.propertyLabel,
    properties: tier.properties,
    highlight: tier.highlight,
    monthly: region.monthly![tier.id],
    annual: annualFor(region.monthly![tier.id]),
  }))
}

export type AiOnlyPlan = {
  /** Monthly price for the first property. */
  base: number
  /** Annual price for the first property (base x 10). */
  annualBase: number
  /** Monthly price per extra property. */
  extra: number
  /** Annual price per extra property (extra x 10). */
  annualExtra: number
}

/** AI Receptionist-only track priced for a given (tiered) region. Null for branch-tiered markets. */
export function aiOnlyPlan(region: Region): AiOnlyPlan | null {
  if (region.model !== 'tiered' || !region.aiOnly) return null
  return {
    base: region.aiOnly.base,
    annualBase: annualFor(region.aiOnly.base),
    extra: region.aiOnly.extra,
    annualExtra: annualFor(region.aiOnly.extra),
  }
}

/**
 * Founder lifetime deal: a fixed cap of spots with no time limit. The displayed count is
 * rendered straight from these constants (server-side), so the number is present on first
 * paint with no loading state or flicker. Update LIFETIME_SPOTS_REMAINING by hand as spots
 * sell (there is no live fetch, to keep the count glitch-free).
 */
export const LIFETIME_SPOTS_TOTAL = 20
export const LIFETIME_SPOTS_REMAINING = 20

export type LifetimePlan = {
  id: TierId
  name: string
  description: string
  propertyLabel: string
  properties: number
  highlight: boolean
  /** One-time lifetime price in the region's currency. */
  lifetime: number
  /** Equivalent annual price, kept so the page can show an honest "vs paying yearly" anchor. */
  annual: number
}

/** The three lifetime tiers priced for a region in the LTD. Empty for markets with no lifetime deal. */
export function regionLifetimePlans(region: Region): LifetimePlan[] {
  if (region.model !== 'tiered' || !region.lifetime || !region.monthly) return []
  return tiers.map((tier) => ({
    id: tier.id,
    name: tier.name,
    description: lifetimeTierMeta[tier.id].description,
    propertyLabel: lifetimeTierMeta[tier.id].propertyLabel,
    properties: lifetimeTierMeta[tier.id].properties,
    highlight: tier.highlight,
    lifetime: region.lifetime![tier.id],
    annual: annualFor(region.monthly![tier.id]),
  }))
}

/** Markets that are part of the lifetime deal (every tiered market; excludes branch-tiered Pakistan). */
export function lifetimeRegions(): Region[] {
  return regions.filter((region) => region.lifetime)
}
