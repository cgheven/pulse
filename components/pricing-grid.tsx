'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Check } from 'lucide-react'
import { StartTrialButton } from '@/components/tracked-cta'
import { trackCountrySelected, trackPricingViewed, trackUpworkSetupClicked } from '@/lib/analytics'
import { routes } from '@/lib/navigation'
import { UPWORK_SETUP_URL } from '@/lib/site'
import {
  aiOnlyPlan,
  aiReceptionistFeatures,
  ANNUAL_MONTHS_SAVED,
  annualFor,
  annualSaving,
  corePlanFeatures,
  DEFAULT_REGION_CODE,
  ENTERPRISE_FROM_PROPERTIES,
  formatPrice,
  getRegion,
  META_FREE_REPLIES_NOTE,
  MONTHS_INCLUDED_ANNUALLY,
  MONTHS_PAID_ANNUALLY,
  regionPlans,
  regions,
  TRIAL_DAYS,
  type RegionCode,
  type TrackId,
} from '@/lib/pricing'

/**
 * Relabels the "property / properties" noun in shared plan copy when a region calls
 * its locations something else (e.g. "branch" in the Philippines and India). No-op
 * unless a unitLabel is passed, so UK and other default markets are untouched.
 * Case-preserving.
 */
function relabelUnit(text: string, unit?: { singular: string; plural: string }) {
  if (!unit) return text
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
  return text
    .replace(/Properties/g, cap(unit.plural))
    .replace(/properties/g, unit.plural)
    .replace(/Property/g, cap(unit.singular))
    .replace(/property/g, unit.singular)
}

export default function PricingGrid({
  heading,
  subtitle,
  initialRegionCode = DEFAULT_REGION_CODE,
  showSelector = true,
  geoAware = false,
  topPadded = false,
  unitLabel,
}: {
  heading?: string
  subtitle?: string
  initialRegionCode?: RegionCode
  showSelector?: boolean
  /** When this grid is the first section on a page, add top padding to clear the fixed header. */
  topPadded?: boolean
  /**
   * Show a price immediately in a sensible default currency, then auto-refine the
   * selector to the visitor's region from GEO-IP (never an empty "choose a country"
   * state). It only changes which currency is shown; it never redirects.
   */
  geoAware?: boolean
  /**
   * Overrides the "property/properties" noun in the shared plan copy for a region that
   * names its locations differently (the Philippines and India use "branch"). Omit to
   * keep the default wording.
   */
  unitLabel?: { singular: string; plural: string }
}) {
  const [track, setTrack] = useState<TrackId>('full_pms')
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly')
  // geoAware grids show a real price immediately (default market), then refine to the
  // visitor's region from GEO-IP. They never show an empty "choose a country" state.
  const [regionCode, setRegionCode] = useState<RegionCode | ''>(geoAware ? DEFAULT_REGION_CODE : initialRegionCode)
  const isAnnual = cycle === 'yearly'
  const billing = isAnnual ? 'annual' : 'monthly'
  const pathname = usePathname()
  const sectionRef = useRef<HTMLElement>(null)
  // Once the visitor picks a country, GEO-IP must not override their choice.
  const userPickedRef = useRef(false)

  const chosen = regionCode !== ''
  const region = getRegion(regionCode)
  const plans = regionPlans(region)
  const ai = aiOnlyPlan(region)
  const branchTiers = region.branchTiers ?? []
  const isBranchTiered = region.model === 'branch-tiered'
  const unitPlural = unitLabel?.plural ?? 'properties'

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        trackPricingViewed(pathname)
        observer.disconnect()
      },
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!geoAware) return
    let cancelled = false
    fetch('/api/geo')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { country?: string | null } | null) => {
        if (cancelled || !data?.country || userPickedRef.current) return
        const code = data.country.toLowerCase()
        // Region codes are ISO country codes; only auto-select a market we actually price.
        // Refine the default currency to the visitor's region unless they already picked one.
        if (regions.some((item) => item.code === code)) {
          setRegionCode(code as RegionCode)
        }
      })
      .catch(() => {
        // Soft enhancement: if GEO-IP is unavailable, the visitor picks their country.
      })
    return () => {
      cancelled = true
    }
  }, [geoAware])

  function onRegionChange(code: RegionCode | '') {
    userPickedRef.current = true
    setRegionCode(code)
    if (code !== '') trackCountrySelected(code)
  }

  // The two-track toggle only applies to tiered markets. Pakistan keeps its bespoke
  // branch-tiered table and the Full PMS track implicitly.
  const showTrackToggle = chosen && !isBranchTiered && ai !== null
  const aiActive = track === 'ai_only' && !isBranchTiered

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className={`scroll-mt-20 bg-muted/30 px-4 sm:px-6 lg:px-8 ${
        topPadded ? 'pt-24 pb-8 sm:pt-28 sm:pb-12' : 'py-8 sm:py-12'
      }`}
    >
      <div className="mx-auto max-w-7xl">
        {heading || subtitle ? (
          <div className="mx-auto mb-6 max-w-3xl space-y-3 text-center sm:mb-8 sm:space-y-4">
            {heading ? (
              <h2 className="font-display text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.1] tracking-tight">{heading}</h2>
            ) : null}
            {subtitle ? <p className="text-base text-muted-foreground sm:text-lg">{subtitle}</p> : null}
          </div>
        ) : null}

        <div className="mb-6 flex w-full flex-col items-center gap-3 sm:mb-8">
          {showSelector ? (
            <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
              <span>Country / region</span>
              <select
                value={regionCode}
                onChange={(event) => onRegionChange(event.target.value as RegionCode | '')}
                className="min-h-9 rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Choose your country or region for pricing"
              >
                {regions.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.label} ({item.currency})
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {showTrackToggle ? (
            <div className="grid w-full max-w-md grid-cols-2 rounded-full border border-border bg-card p-1" role="group" aria-label="Pricing track">
              <button
                type="button"
                aria-pressed={!aiActive}
                onClick={() => setTrack('full_pms')}
                className={`min-h-11 rounded-full px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${!aiActive ? 'bg-primary text-primary-foreground' : 'text-foreground/65 hover:text-foreground'}`}
              >
                Full PMS + AI
              </button>
              <button
                type="button"
                aria-pressed={aiActive}
                onClick={() => setTrack('ai_only')}
                className={`min-h-11 rounded-full px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${aiActive ? 'bg-primary text-primary-foreground' : 'text-foreground/65 hover:text-foreground'}`}
              >
                AI Receptionist
              </button>
            </div>
          ) : null}

          {chosen ? (
            <>
              <div className="grid w-full max-w-md grid-cols-2 rounded-full border border-border bg-card p-1" role="group" aria-label="Billing cycle">
                <button
                  type="button"
                  aria-pressed={cycle === 'monthly'}
                  onClick={() => setCycle('monthly')}
                  className={`min-h-11 rounded-full px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${cycle === 'monthly' ? 'bg-primary text-primary-foreground' : 'text-foreground/65 hover:text-foreground'}`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  aria-pressed={isAnnual}
                  onClick={() => setCycle('yearly')}
                  className={`min-h-11 rounded-full px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isAnnual ? 'bg-primary text-primary-foreground' : 'text-foreground/65 hover:text-foreground'}`}
                >
                  Annual
                </button>
              </div>
              <p className="max-w-md text-center text-[15px] text-muted-foreground" aria-live="polite">
                {isAnnual
                  ? `Pay for ${MONTHS_PAID_ANNUALLY} months, get ${MONTHS_INCLUDED_ANNUALLY}. Save ${ANNUAL_MONTHS_SAVED} months.`
                  : `Annual billing: pay ${MONTHS_PAID_ANNUALLY} months, get ${MONTHS_INCLUDED_ANNUALLY}.`}
              </p>
            </>
          ) : null}
        </div>

        {!chosen ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-border bg-card/60 p-8 text-center sm:p-10">
            <p className="font-display text-xl font-medium tracking-tight sm:text-2xl">Choose your country to see pricing</p>
            <p className="mt-2 text-base text-muted-foreground">
              PulseHub is priced in your local currency. Select your country above to see the plans available to you.
            </p>
          </div>
        ) : isBranchTiered ? (
          <div className="mx-auto max-w-3xl">
            <div className="overflow-hidden rounded-2xl border-2 border-primary bg-card shadow-lg shadow-primary/15">
              <div className="border-b border-border bg-primary/5 px-5 py-4 sm:px-6">
                <p className="text-sm font-semibold text-primary">Per branch, lower as you grow</p>
                <p className="mt-1 text-base text-muted-foreground">
                  Pay for the branches you run. The more branches, the lower the rate per branch.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] border-collapse text-left text-base">
                  <caption className="sr-only">Per-branch pricing tiers for Pakistan.</caption>
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col" className="px-5 py-3 font-semibold sm:px-6">Branches</th>
                      <th scope="col" className="px-5 py-3 font-semibold sm:px-6">
                        {isAnnual ? 'Per branch / year' : 'Per branch / month'}
                      </th>
                      <th scope="col" className="px-5 py-3 font-semibold sm:px-6">
                        {isAnnual ? 'Total / year' : 'Total / month'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {branchTiers.map((tier) => {
                      const per = isAnnual ? tier.perBranchMonthly * MONTHS_PAID_ANNUALLY : tier.perBranchMonthly
                      const total = per * tier.upTo
                      const branchesLabel = tier.upTo === 1 ? '1 branch' : `Up to ${tier.upTo} branches`
                      const totalLabel = tier.upTo === 1 ? formatPrice(total, region) : `Up to ${formatPrice(total, region)}`
                      return (
                        <tr key={tier.upTo} className="border-b border-border/70">
                          <th scope="row" className="px-5 py-3 font-medium sm:px-6">{branchesLabel}</th>
                          <td className="px-5 py-3 font-mono tabular-nums sm:px-6">{formatPrice(per, region)}</td>
                          <td className="px-5 py-3 font-mono tabular-nums text-foreground/85 sm:px-6">{totalLabel}</td>
                        </tr>
                      )
                    })}
                    {region.enterpriseFrom ? (
                      <tr className="align-top">
                        <th scope="row" className="px-5 py-3 font-medium sm:px-6">
                          {region.enterpriseFrom} plus branches
                        </th>
                        <td className="px-5 py-3 text-muted-foreground sm:px-6">Custom</td>
                        <td className="px-5 py-3 text-muted-foreground sm:px-6">Custom</td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-border p-5 sm:p-6">
                {region.addons?.length ? (
                  <div className="mb-4 rounded-xl bg-primary/5 p-4">
                    <p className="text-sm font-semibold text-primary">Available add-ons</p>
                    <ul className="mt-2 space-y-1.5">
                      {region.addons.map((addon) => (
                        <li key={addon.name} className="text-[15px] text-foreground/85">
                          <span className="font-medium text-foreground">{addon.name}</span>
                          {': '}
                          {formatPrice(addon.perBranchMonthly, region)} / branch / month. {addon.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <StartTrialButton
                  location="pricing"
                  size="lg"
                  className="min-h-11 w-full whitespace-normal bg-primary hover:bg-primary/90"
                  signupParams={{ region: region.code, billing }}
                />
                <p className="mt-3 text-center text-[13px] text-muted-foreground">
                  {TRIAL_DAYS.full_pms}-day free trial, no card required
                </p>
              </div>
            </div>
          </div>
        ) : aiActive && ai ? (
          <div className="mx-auto max-w-md">
            <div className="relative flex flex-col rounded-2xl border-2 border-primary bg-card shadow-lg shadow-primary/15">
              <div className="flex flex-1 flex-col p-5 sm:p-8">
                <p className="mb-2 text-sm font-semibold text-primary">Just answer WhatsApp leads</p>
                <h3 className="text-xl font-bold sm:text-2xl">AI Receptionist</h3>
                <p className="mt-1 text-base text-muted-foreground sm:mt-2">
                  A 24/7 WhatsApp receptionist that answers, quotes and books, on its own.
                </p>
                <p className="mt-3 inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                  {relabelUnit('1 property', unitLabel)}
                </p>
                <div className="my-5 sm:my-6">
                  <div className="font-mono text-3xl font-semibold tabular-nums sm:text-4xl">
                    {formatPrice(isAnnual ? ai.annualBase : ai.base, region)}
                  </div>
                  <p className="mt-1 text-[15px] text-muted-foreground">{isAnnual ? 'per year, billed annually' : 'per month'}</p>
                  {isAnnual ? (
                    <p className="mt-1 text-[15px] text-muted-foreground">
                      Save {formatPrice(annualSaving(ai.base), region)} ({ANNUAL_MONTHS_SAVED} months included free).
                    </p>
                  ) : null}
                  <p className="mt-2 text-[15px] text-muted-foreground">
                    {`+ ${formatPrice(isAnnual ? ai.annualExtra : ai.extra, region)} ${isAnnual ? 'per year' : 'per month'} `}
                    {relabelUnit('per extra property', unitLabel)}
                  </p>
                </div>
                <ul className="mb-6 space-y-2">
                  {aiReceptionistFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[15px] text-foreground/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <StartTrialButton
                  location="pricing"
                  size="lg"
                  className="min-h-11 w-full whitespace-normal bg-primary hover:bg-primary/90"
                  signupParams={{ track: 'ai_only', plan: 'ai_receptionist', billing, region: region.code }}
                />
                <p className="mt-3 text-center text-[13px] text-muted-foreground">
                  {TRIAL_DAYS.ai_only}-day free trial, no card required
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto grid max-w-6xl items-stretch gap-4 sm:gap-5 lg:grid-cols-3">
            {plans.map((plan) => {
              const price = isAnnual ? plan.annual : plan.monthly
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col rounded-2xl bg-card ${plan.highlight ? 'border-2 border-primary shadow-lg shadow-primary/15' : 'border border-border'}`}
                >
                  <div className="flex flex-1 flex-col p-5 sm:p-8">
                    {plan.highlight ? <p className="mb-2 text-sm font-semibold text-primary">Most popular</p> : null}
                    <h3 className="text-xl font-bold sm:text-2xl">{plan.name}</h3>
                    <p className="mt-1 text-base text-muted-foreground sm:mt-2">{relabelUnit(plan.description, unitLabel)}</p>
                    <p className="mt-3 inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                      {relabelUnit(plan.propertyLabel, unitLabel)}
                    </p>
                    <div className="my-5 sm:my-6">
                      <div className="font-mono text-3xl font-semibold tabular-nums sm:text-4xl">{formatPrice(price, region)}</div>
                      <p className="mt-1 text-[15px] text-muted-foreground">{isAnnual ? 'per year, billed annually' : 'per month'}</p>
                      {isAnnual ? (
                        <p className="mt-1 text-[15px] text-muted-foreground">
                          Save {formatPrice(annualSaving(plan.monthly), region)} ({ANNUAL_MONTHS_SAVED} months included free).
                        </p>
                      ) : null}
                    </div>
                    <StartTrialButton
                      location="pricing"
                      size="lg"
                      variant={plan.highlight ? 'default' : 'outline'}
                      className={`min-h-11 w-full whitespace-normal ${plan.highlight ? 'bg-primary hover:bg-primary/90' : 'border-primary text-primary hover:bg-primary/10'}`}
                      signupParams={{ track: 'full_pms', plan: plan.id, billing, region: region.code }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {chosen && !isBranchTiered ? (
          <>
            {!aiActive ? (
              <p className="mx-auto mt-5 max-w-3xl text-center text-[15px] text-muted-foreground">
                Every Full PMS plan includes a {TRIAL_DAYS.full_pms}-day free trial, no card required.
              </p>
            ) : null}
            {!aiActive && region.fullPmsExtra ? (
              <p className="mx-auto mt-5 max-w-3xl text-center text-[15px] text-muted-foreground">
                {relabelUnit(`Need more than ${plans[plans.length - 1]?.properties ?? 5} properties?`, unitLabel)}{' '}
                {`Add each extra ${unitLabel?.singular ?? 'property'} at ${formatPrice(
                  isAnnual ? annualFor(region.fullPmsExtra) : region.fullPmsExtra,
                  region,
                )} ${isAnnual ? 'per year' : 'per month'}.`}
              </p>
            ) : null}
            <p className="mx-auto mt-4 max-w-2xl rounded-xl border border-border bg-card/60 px-5 py-3 text-center text-sm text-muted-foreground">
              {META_FREE_REPLIES_NOTE}
            </p>
          </>
        ) : null}

        <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-border bg-muted/30 px-5 py-4 sm:mt-8">
          <div className="flex flex-col items-center gap-x-4 gap-y-1 text-center sm:flex-row sm:justify-center">
            <p className="text-base font-medium text-foreground">Already have data to move?</p>
            <a
              href={UPWORK_SETUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackUpworkSetupClicked('pricing')}
              className="rounded-sm text-base font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Get migration help through Upwork →
            </a>
          </div>
        </div>

        {chosen && !aiActive && !isBranchTiered ? (
          <div className="mx-auto mt-8 max-w-3xl sm:mt-10">
            <h3 className="text-center text-base font-semibold sm:text-lg">Every Full PMS plan includes</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {corePlanFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-base text-foreground/80">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {relabelUnit(feature, unitLabel)}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mx-auto mt-6 max-w-3xl text-center text-base text-muted-foreground sm:mt-8">
          <p>
            {isBranchTiered
              ? `Running ${region.enterpriseFrom ?? 20} or more branches?`
              : relabelUnit(`Running ${ENTERPRISE_FROM_PROPERTIES} or more ${unitPlural}?`, unitLabel)}{' '}
            <a href={routes.contact} className="font-medium text-primary hover:underline">
              Contact us
            </a>{' '}
            for an Enterprise quote.
          </p>
        </div>
      </div>
    </section>
  )
}
