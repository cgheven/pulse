'use client'

import { useEffect, useRef, useState } from 'react'
import { C, type PathSpec } from '@/components/home-v2/data'
import { trackCountrySelected, trackDemoRequested, trackPricingViewed, trackStartTrial } from '@/lib/analytics'
import {
  annualFor,
  DEFAULT_REGION_CODE,
  ENTERPRISE_FROM_PROPERTIES,
  formatPrice,
  getRegion,
  MONTHS_PAID_ANNUALLY,
  regions,
  TRIAL_DAYS,
  type RegionCode,
  type TierId,
} from '@/lib/pricing'
import { BOOK_DEMO_CALENDAR_URL, buildSignupUrl, buildWhatsAppUrl } from '@/lib/site'

export type PricingV2Props = {
  p: number
  n: number
  yearly: boolean
  unit: string
  one: string
  roof: PathSpec[]
  setYearly: (y: boolean) => void
  setRooms: (v: number) => void
  lessProperty: () => void
  moreProperty: () => void
  pickProperties: (q: number) => void
}

function Paths({ list }: { list: PathSpec[] }) {
  return (
    <>
      {list.map((s, i) => (
        <path key={i} d={s.d} fill={s.f} stroke={s.k} strokeWidth={s.w} strokeLinejoin="round" />
      ))}
    </>
  )
}

/** The plan tier that covers a given property count (mirrors lib/pricing tier allowances). */
function tierFor(p: number): { id: TierId; name: string } {
  if (p <= 1) return { id: 'basic', name: 'Basic' }
  if (p <= 3) return { id: 'standard', name: 'Standard' }
  return { id: 'business', name: 'Business' }
}

/** Per-branch monthly rate for a branch-tiered market (Pakistan) at a given branch count. */
function perBranchRate(region: ReturnType<typeof getRegion>, p: number): number {
  const tiers = region.branchTiers ?? []
  const band = tiers.find((t) => p <= t.upTo) ?? tiers[tiers.length - 1]
  return band ? band.perBranchMonthly : 0
}

function eachLabel(monthlyEquivalent: number, n: number, region: ReturnType<typeof getRegion>): string {
  const each = n > 0 ? monthlyEquivalent / n : monthlyEquivalent
  const str = each < 10 ? each.toFixed(2).replace('.00', '') : String(Math.round(each))
  return `${region.symbol}${str}`
}

/**
 * v2 pricing section. Keeps the mockup's "how many properties do you run?" layout and
 * interactions (property counter, shared room slider, monthly/yearly toggle, plan cards)
 * but every amount is real: region-aware via GEO-IP + a country selector, tiered Full PMS
 * pricing with per-extra-property, Enterprise from 21, the AI Receptionist-only track, and
 * Pakistan's per-branch model. Prices fall back to a sensible default market on first paint.
 */
export default function PricingV2({
  p,
  n,
  yearly,
  unit,
  one,
  roof,
  setYearly,
  setRooms,
  lessProperty,
  moreProperty,
  pickProperties,
}: PricingV2Props) {
  const [regionCode, setRegionCode] = useState<RegionCode>(DEFAULT_REGION_CODE)
  const userPickedRef = useRef(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        trackPricingViewed('/')
        observer.disconnect()
      },
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch('/api/geo')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { country?: string | null } | null) => {
        if (cancelled || !data?.country || userPickedRef.current) return
        const code = data.country.toLowerCase()
        if (regions.some((item) => item.code === code)) setRegionCode(code as RegionCode)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  function onRegionChange(code: RegionCode) {
    userPickedRef.current = true
    setRegionCode(code)
    trackCountrySelected(code)
  }

  const region = getRegion(regionCode)
  const isBranch = region.model === 'branch-tiered'
  const enterprise = p >= ENTERPRISE_FROM_PROPERTIES

  // Monthly amount (in region currency) for the current property count.
  const tier = tierFor(p)
  const tieredMonthly = region.monthly ? region.monthly[tier.id] + Math.max(0, p - 5) * (region.fullPmsExtra ?? 0) : 0
  const branchMonthly = isBranch ? perBranchRate(region, p) * p : 0
  const monthly = isBranch ? branchMonthly : tieredMonthly
  const displayTotal = yearly ? annualFor(monthly) : monthly
  const monthlyEquivalent = yearly ? (monthly * MONTHS_PAID_ANNUALLY) / 12 : monthly
  const per = yearly ? 'a year' : 'a month'
  const planName = isBranch ? 'Per branch' : tier.name

  const ai = region.aiOnly ?? null
  const branchAddon = region.addons?.[0] ?? null
  const waPrice = buildWhatsAppUrl('Hi, what is the PulseHub price in my country?')

  const yellow = C.cta
  const pWord = p === 1 ? (isBranch ? 'branch' : 'property') : isBranch ? 'branches' : 'properties'
  const unitWord = isBranch ? 'branch' : 'property'

  // Street of houses (one per property up to 5, then "+N").
  const houses = Array.from({ length: Math.min(p, 5) }, (_, i) => i)
  const moreHouses = p > 5 ? `+ ${p - 5}` : ''

  const tierCards: { id: TierId; name: string; covers: string; monthly: number; q: number }[] = region.monthly
    ? [
        { id: 'basic', name: 'Basic', covers: '1 property', monthly: region.monthly.basic, q: 1 },
        { id: 'standard', name: 'Standard', covers: 'Up to 3 properties', monthly: region.monthly.standard, q: 3 },
        {
          id: 'business',
          name: 'Business',
          covers: `Up to 5, then ${formatPrice(yearly ? annualFor(region.fullPmsExtra ?? 0) : region.fullPmsExtra ?? 0, region)} each`,
          monthly: region.monthly.business,
          q: 5,
        },
      ]
    : []

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="mx-auto flex max-w-[1200px] scroll-mt-12 flex-col gap-8 px-5"
      style={{ paddingTop: 'clamp(64px, 8vw, 112px)', paddingBottom: 'clamp(64px, 8vw, 112px)' }}
    >
      <div className="flex max-w-[760px] flex-col gap-3.5">
        <h2 className="m-0 font-gabarito font-extrabold leading-[1.04] tracking-[-0.015em] text-balance" style={{ fontSize: 'clamp(36px, 4.6vw, 58px)' }}>
          How many properties do you run?
        </h2>
        <p className="m-0 text-[20px]" style={{ color: C.muted }}>
          Every plan includes the full app and the AI Receptionist.
        </p>
        <label className="flex items-center gap-2 text-[15px] font-semibold" style={{ color: C.muted }}>
          <span>Country / region</span>
          <select
            value={regionCode}
            onChange={(e) => onRegionChange(e.target.value as RegionCode)}
            aria-label="Choose your country or region for pricing"
            className="min-h-9 rounded-lg border bg-white px-3 py-1.5 text-[15px] font-semibold"
            style={{ borderColor: '#cdd8ea', color: C.N }}
          >
            {regions.map((item) => (
              <option key={item.code} value={item.code}>
                {item.label} ({item.currency})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-stretch gap-6">
        {/* Left: the big interactive pricing card */}
        <div className="flex min-w-0 flex-1 basis-[460px] flex-col overflow-hidden rounded-[28px]" style={{ background: C.Y }}>
          <div
            className="flex h-[132px] items-end justify-center gap-2 border-b-[6px] px-4 pt-6"
            style={{ background: C.sky, borderColor: C.N }}
          >
            {houses.map((i) => (
              <svg key={i} aria-hidden="true" viewBox="0 0 500 460" preserveAspectRatio="xMidYMax meet" className="block min-w-0 basis-[104px]" style={{ flex: '0 1 104px' }}>
                <Paths list={roof} />
                <path d="M0 64h500v396H0Z" fill="#ffffff" />
                <path d="M50 110h110v100H50ZM195 110h110v100H195ZM340 110h110v100H340ZM50 260h110v100H50ZM340 260h110v100H340Z" fill={C.cta} />
                <path d="M195 270h110v190H195Z" fill={C.accent} />
              </svg>
            ))}
            {moreHouses ? <b className="self-center whitespace-nowrap text-[20px]">{moreHouses}</b> : null}
          </div>

          <div className="flex flex-col gap-[22px]" style={{ padding: 'clamp(22px, 3vw, 38px)' }}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={lessProperty}
                  aria-label={`One ${unitWord} fewer`}
                  className="h-14 w-14 flex-none rounded-2xl text-[30px] leading-none text-white"
                  style={{ background: C.N }}
                >
                  −
                </button>
                <div aria-live="polite" className="min-w-[110px] text-center leading-[1.1]">
                  <span className="block font-gabarito text-[44px] font-extrabold">{p}</span>
                  {pWord}
                </div>
                <button
                  type="button"
                  onClick={moreProperty}
                  aria-label={`One ${unitWord} more`}
                  className="h-14 w-14 flex-none rounded-2xl text-[30px] leading-none text-white"
                  style={{ background: C.N }}
                >
                  +
                </button>
              </div>
              <div className="flex rounded-[14px] bg-white p-1">
                {[
                  { label: 'Monthly', y: false },
                  { label: 'Yearly', y: true },
                ].map((t) => (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => setYearly(t.y)}
                    aria-pressed={yearly === t.y}
                    className="min-h-11 rounded-[11px] px-4 text-base font-bold"
                    style={{ background: yearly === t.y ? C.N : 'transparent', color: yearly === t.y ? C.W : C.N }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl px-4 py-2.5" style={{ background: '#ffe9ad' }}>
              <div className="text-base">In all of them together</div>
              <div className="flex items-center gap-2.5">
                <label htmlFor="rooms2" className="min-w-[92px] flex-none leading-[1.1]">
                  <span className="font-gabarito text-[30px] font-extrabold">{n}</span> {unit}
                </label>
                <button
                  type="button"
                  onClick={() => setRooms(n - 1)}
                  aria-label="One fewer"
                  className="h-11 min-w-11 rounded-xl bg-white text-2xl font-bold leading-none"
                  style={{ color: C.N }}
                >
                  −
                </button>
                <input
                  id="rooms2"
                  type="range"
                  min={3}
                  max={100}
                  value={n}
                  onChange={(e) => setRooms(Number(e.target.value))}
                  className="slide-v2 min-w-0 flex-1"
                />
                <button
                  type="button"
                  onClick={() => setRooms(n + 1)}
                  aria-label="One more"
                  className="h-11 min-w-11 rounded-xl bg-white text-2xl font-bold leading-none"
                  style={{ color: C.N }}
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <div className="text-[20px] font-bold">{enterprise ? 'Enterprise' : `${planName} plan`}</div>
              {enterprise ? (
                <>
                  <div className="font-gabarito text-[44px] font-extrabold leading-none">Custom</div>
                  <div className="mt-2.5 text-[18px]">For {ENTERPRISE_FROM_PROPERTIES}+ {isBranch ? 'branches' : 'properties'}, let us build you a quote.</div>
                </>
              ) : (
                <>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-gabarito font-extrabold leading-none tracking-[-0.03em]" style={{ fontSize: 'clamp(64px, 8vw, 96px)' }}>
                      {formatPrice(displayTotal, region)}
                    </span>
                    <span className="text-[20px] font-semibold">{per}</span>
                  </div>
                  <div className="mt-2.5 text-[20px] font-bold">
                    That is about {eachLabel(monthlyEquivalent, n, region)} a {one} each month.
                  </div>
                  <div className="mt-0.5">
                    {yearly ? `You save ${formatPrice(monthly * 2, region)} a year.` : 'Pay yearly and get 2 months free.'}
                  </div>
                </>
              )}
            </div>

            {enterprise ? (
              <a
                className="cta rounded-[14px] p-[18px] text-center text-[20px] font-bold text-white no-underline"
                style={{ background: C.N }}
                href={BOOK_DEMO_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDemoRequested('pricing')}
              >
                Book a 15-min call
              </a>
            ) : (
              <a
                className="cta rounded-[14px] p-[18px] text-center text-[20px] font-bold text-white no-underline"
                style={{ background: C.N }}
                href={buildSignupUrl({ track: 'full_pms', plan: tier.id, billing: yearly ? 'annual' : 'monthly', region: region.code })}
                onClick={() => trackStartTrial('pricing')}
              >
                Start {TRIAL_DAYS.full_pms}-day free trial
              </a>
            )}
            <div className="text-center font-medium">No card needed</div>
          </div>
        </div>

        {/* Right: plan chips, AI-only card and the Meta-fees note */}
        <div className="flex min-w-0 flex-1 basis-[340px] flex-col gap-2">
          {tierCards.length ? (
            tierCards.map((card) => {
              const on = !enterprise && planName === card.name
              const price = yearly ? annualFor(card.monthly) : card.monthly
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => pickProperties(card.q)}
                  aria-pressed={on}
                  className="flex min-h-[88px] flex-1 items-center justify-between gap-4 rounded-[20px] px-6 py-[18px] text-left"
                  style={{ background: on ? C.sky : C.mist, color: C.N }}
                >
                  <span>
                    <b className="block text-[21px]">{card.name}</b>
                    {card.covers}
                  </span>
                  <span className="whitespace-nowrap">
                    <b className="text-2xl">{formatPrice(price, region)}</b> {yearly ? '/ year' : '/ month'}
                  </span>
                </button>
              )
            })
          ) : (
            <div className="rounded-[20px] px-6 py-[18px]" style={{ background: C.mist }}>
              <b className="block text-[21px]">Per-branch pricing</b>
              The more branches you run, the lower the rate per branch. See the full table on the pricing page.
            </div>
          )}

          {ai ? (
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-[20px] px-6 py-[18px]" style={{ background: C.greenPale }}>
              <span>
                <b className="block text-[21px]">AI Receptionist only</b>
                Monthly plan, {TRIAL_DAYS.ai_only}-day free trial
              </span>
              <span className="whitespace-nowrap">
                <b className="text-2xl">{formatPrice(ai.base, region)}</b> / month
              </span>
            </div>
          ) : branchAddon ? (
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-[20px] px-6 py-[18px]" style={{ background: C.greenPale }}>
              <span>
                <b className="block text-[21px]">AI Receptionist add-on</b>
                Per branch, per month
              </span>
              <span className="whitespace-nowrap">
                <b className="text-2xl">{formatPrice(branchAddon.perBranchMonthly, region)}</b> / branch
              </span>
            </div>
          ) : null}

          <div className="rounded-[20px] px-6 py-[18px] text-base" style={{ background: C.mist }}>
            <b>WhatsApp fees are separate.</b> Meta gives 1,000 free replies per number each month, then charges you directly. It also charges for
            reminders and receipts.{' '}
            <a href={waPrice} target="_blank" rel="noopener noreferrer" className="font-bold" style={{ color: C.accent }}>
              Ask for your local price
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
