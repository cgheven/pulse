'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Check, Clock, Link2, MessageSquare, Mic, PlayCircle, X } from 'lucide-react'
import { SignInButton, StartTrialButton } from '@/components/tracked-cta'
import { FaqList } from '@/components/faq-list'
import { trackSolutionPageViewed } from '@/lib/analytics'
import { routes } from '@/lib/navigation'
import { aiOnlyPlan, getRegion, TRIAL_DAYS } from '@/lib/pricing'
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from '@/lib/site'
import { cn } from '@/lib/utils'

/** UAE AI-Receptionist-only plan: price shown and carried to signup stay in step with lib/pricing. */
const aeRegion = getRegion('ae')
const aeAiOnly = aiOnlyPlan(aeRegion)
const PRICE = aeAiOnly ? `${aeRegion.symbol}${aeAiOnly.base}` : '$27'
// product=receptionist sets the app trial's conversion content_name so Meta attributes
// this page's ad traffic to the receptionist campaign (not the default hms).
const SIGNUP_PARAMS = { track: 'ai_only', plan: 'ai_receptionist', product: 'receptionist' } as const

/** Eyebrow label by `?segment=` (UTM override); defaults to guesthouses. */
const SEGMENT_EYEBROW: Record<string, string> = {
  guesthouse: 'AI Receptionist for Guesthouses',
  'holiday-home': 'AI Receptionist for Holiday Homes',
  hostel: 'AI Receptionist for Hostels',
  hotel: 'AI Receptionist for Small Hotels',
}
const DEFAULT_EYEBROW = SEGMENT_EYEBROW.guesthouse

function TrialMicrocopy({ className }: { className?: string }) {
  return (
    <p className={className}>
      {TRIAL_DAYS.ai_only}-day free trial · No card required · {PRICE}/mo (about AED 99) after
    </p>
  )
}

/** One focused WhatsApp conversation: guest voice note, live rates, a booking link. */
function ChatPreview() {
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[1.75rem] border border-border bg-card text-left shadow-[0_28px_70px_-28px_rgb(0_0_0/0.30)]">
      <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-sm font-semibold">PH</span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-semibold">PulseHub Receptionist</span>
          <span className="text-[11px] text-white/70">online · replies in seconds</span>
        </span>
      </div>
      <div className="space-y-2.5 bg-[#ECE5DD] px-3 py-4 dark:bg-muted">
        <div className="ml-auto max-w-[78%] rounded-xl rounded-tr-sm bg-[#DCF8C6] px-3 py-2 text-sm text-[#111] shadow-sm">
          <span className="flex items-center gap-2 font-medium">
            <Mic className="h-4 w-4 shrink-0" aria-hidden="true" /> Voice note · 0:09
          </span>
          <span className="mt-1 block text-[13px] text-[#111]/70">“Do you have a room this weekend, and how much per night?”</span>
        </div>
        <div className="mr-auto max-w-[80%] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-sm text-[#111] shadow-sm">
          Yes! For this weekend we have a Deluxe Room at <strong>AED 250/night</strong> and a Family Room at <strong>AED 350/night</strong>, both available.
        </div>
        <div className="mr-auto max-w-[80%] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-sm text-[#111] shadow-sm">
          Want me to hold one for you?
          <span className="mt-1.5 flex items-center gap-1.5 font-medium text-[#128C4A]">
            <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" /> app.yourpulse.io/join
          </span>
        </div>
        <p className="pt-1 text-center text-[11px] text-[#111]/40 dark:text-foreground/40">Example conversation</p>
      </div>
    </div>
  )
}

/** Second demo tab: real PulseHub Enquiries product screens (desktop and mobile), framed for
    the light page. Shows that leads are captured from WhatsApp with real stages, budgets and
    booking dates, and a human handoff. Records are synthetic demo data. */
function InboxShots() {
  return (
    <div className="mx-auto max-w-4xl">
      <img
        src="/screenshots/enquiries-desktop.png"
        alt="PulseHub Enquiries: WhatsApp guest leads with stage (Engaged, Joined, Handed off), budget in AED and booking dates, plus View chat controls"
        width={1600}
        height={889}
        loading="lazy"
        className="hidden h-auto w-full rounded-2xl border border-border shadow-[0_30px_80px_-30px_rgb(0_0_0/0.45)] sm:block"
      />
      <img
        src="/screenshots/enquiries-mobile.png"
        alt="PulseHub Enquiries on mobile: guest lead cards with stage badges, View chat and handoff controls"
        width={751}
        height={1335}
        loading="lazy"
        className="mx-auto block h-auto w-full max-w-[19rem] rounded-[1.75rem] border border-border shadow-[0_30px_80px_-30px_rgb(0_0_0/0.45)] sm:hidden"
      />
      <p className="mt-4 text-center text-xs text-muted-foreground">The live Enquiries view in PulseHub</p>
    </div>
  )
}

/**
 * Thin ad-landing header: brand anchor on the left, one compact trial CTA on the
 * right (plus Sign in on desktop). Deliberately no nav links or promo bar, so it
 * stays a brand anchor without leaking ad clicks off the page.
 */
function LandingHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <Image
            src="/logo.png"
            alt="PulseHub"
            width={44}
            height={44}
            priority
            className="h-8 w-8 rounded-lg sm:h-9 sm:w-9"
          />
          <span className="text-base font-bold text-foreground sm:text-lg">PulseHub</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <SignInButton
            location="header"
            size="sm"
            variant="outline"
            className="hidden min-h-9 border-transparent bg-transparent px-3 text-sm text-foreground/70 hover:bg-muted hover:text-foreground sm:inline-flex"
          />
          <StartTrialButton
            location="header"
            size="sm"
            signupParams={SIGNUP_PARAMS}
            className="min-h-9 whitespace-nowrap bg-primary px-3 text-sm hover:bg-primary/90"
          >
            <span className="sm:hidden">Free Trial</span>
            <span className="hidden sm:inline">Start 7-Day Free Trial</span>
          </StartTrialButton>
        </div>
      </div>
    </header>
  )
}

/**
 * Property type + size the picker offers. `label` is the pill text; `phrase` is how the
 * type reads inside the WhatsApp message ("for my HMO", "for my co-living space").
 */
const PICKER_CATEGORIES: { label: string; phrase: string }[] = [
  { label: 'HMO', phrase: 'HMO' },
  { label: 'Hostel', phrase: 'hostel' },
  { label: 'Co-living', phrase: 'co-living space' },
  { label: 'PG', phrase: 'PG' },
  { label: 'Guesthouse', phrase: 'guesthouse' },
  { label: 'Student housing', phrase: 'student accommodation' },
]

/**
 * Lead starter: the visitor picks a property type and room count, and the card composes a
 * ready-to-send WhatsApp enquiry ("Hi, I want the AI Receptionist for my HMO. It has 15
 * rooms.") that opens a chat with the PulseHub line, so the conversation begins with their
 * details already in it.
 */
function PropertyPicker() {
  const [cat, setCat] = useState(PICKER_CATEGORIES[0])
  const [rooms, setRooms] = useState(15)
  const message = `Hi, I want the AI Receptionist for my ${cat.phrase}. It has ${rooms} ${rooms === 1 ? 'room' : 'rooms'}.`
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-border bg-card p-5 sm:p-7">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Get set up in seconds</p>
        <h2 className="mt-3 font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
          Tell us about your property
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Pick your property type and size, then send it to us on WhatsApp. We will set your AI Receptionist up to match.
        </p>

        <div className="mt-6">
          <span id="picker-type" className="text-sm font-medium text-foreground">
            Property type
          </span>
          <div role="group" aria-labelledby="picker-type" className="mt-2 flex flex-wrap gap-2">
            {PICKER_CATEGORIES.map((c) => {
              const on = c.label === cat.label
              return (
                <button
                  key={c.label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCat(c)}
                  className={cn(
                    'min-h-10 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    on
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-transparent text-foreground hover:bg-muted',
                  )}
                >
                  {c.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-6">
          <label htmlFor="picker-rooms" className="flex items-center justify-between text-sm font-medium text-foreground">
            <span>Number of rooms</span>
            <span className="font-mono tabular-nums text-primary">
              {rooms}
              {rooms >= 100 ? '+' : ''}
            </span>
          </label>
          <input
            id="picker-rooms"
            type="range"
            min={1}
            max={100}
            step={1}
            value={rooms}
            onChange={(e) => setRooms(Number(e.target.value))}
            aria-valuetext={`${rooms} ${rooms === 1 ? 'room' : 'rooms'}`}
            className="mt-3 w-full cursor-pointer accent-[#25D366]"
          />
        </div>

        <div className="mt-6 rounded-xl bg-[#ECE5DD] p-3 dark:bg-muted">
          <p className="ml-auto max-w-[88%] rounded-xl rounded-tr-sm bg-[#DCF8C6] px-3 py-2 text-sm text-[#111] shadow-sm">
            {message}
          </p>
        </div>

        <a
          href={buildWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 text-base font-semibold text-white transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Send on WhatsApp
        </a>
        <p className="mt-3 text-center font-mono text-xs uppercase tracking-wide text-muted-foreground">
          Chats with {WHATSAPP_DISPLAY} · replies in seconds
        </p>
      </div>
    </section>
  )
}

export function AiReceptionistLanding({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const [eyebrow, setEyebrow] = useState(DEFAULT_EYEBROW)
  const [tab, setTab] = useState<'chat' | 'inbox'>('chat')
  const [showBar, setShowBar] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)

  useEffect(() => {
    trackSolutionPageViewed(routes.aiReceptionist)

    const segment = new URLSearchParams(window.location.search).get('segment')
    if (segment && SEGMENT_EYEBROW[segment]) setEyebrow(SEGMENT_EYEBROW[segment])

    const onScroll = () => setShowBar(window.scrollY > 640)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock scroll and close the demo video on Escape while the modal is open.
  useEffect(() => {
    if (!demoOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDemoOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [demoOpen])

  return (
    <>
      <LandingHeader />
      {/* Hero. On mobile: intro, then the CTAs (kept above the fold), then the phone peeking
          below. On desktop: text stacked in the left column, phone beside it in the right. */}
      <section className="relative overflow-hidden px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-16 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:items-center lg:gap-x-12 lg:gap-y-6">
          <div className="max-w-xl text-center lg:col-start-1 lg:row-start-1 lg:text-left">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
            <h1 className="mt-5 text-balance font-display text-[clamp(2.2rem,5.6vw,3.9rem)] font-medium leading-[1.04] tracking-tight text-foreground">
              Stop losing WhatsApp bookings while you sleep.
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              It replies to guest texts and voice notes in seconds, with live room rates and a direct booking link, 24/7.
            </p>
          </div>
          <div className="max-w-xl text-center lg:col-start-1 lg:row-start-2 lg:text-left">
            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <StartTrialButton
                location="hero"
                size="lg"
                signupParams={SIGNUP_PARAMS}
                className="min-h-12 whitespace-normal bg-primary px-6 text-base hover:bg-primary/90"
              >
                Start 7-Day Free Trial
              </StartTrialButton>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-normal rounded-lg border border-border bg-transparent px-6 text-base font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <PlayCircle className="h-5 w-5" aria-hidden="true" /> Watch 30s Demo
              </button>
            </div>
            <TrialMicrocopy className="mt-4 text-center font-mono text-xs uppercase tracking-wide text-muted-foreground lg:text-left" />
          </div>
          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <img
              src="/screenshots/ai-receptionist-hero.webp"
              alt="A guest books a room over WhatsApp with the PulseHub AI Receptionist: live AED rates and a direct booking link"
              width={760}
              height={1240}
              className="mx-auto block h-auto w-full max-w-[17rem] rounded-[2.5rem] [filter:drop-shadow(0_24px_44px_rgb(0_0_0/0.22))] sm:max-w-[19rem]"
            />
          </div>
        </div>
      </section>

      {/* Property picker: compose a WhatsApp enquiry from property type + room count */}
      <PropertyPicker />

      {/* Objection strip */}
      <section className="mt-10 px-4 sm:mt-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-5xl gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-3 sm:p-5">
          {[
            { icon: MessageSquare, text: 'Works with your existing WhatsApp' },
            { icon: Mic, text: 'Understands guest voice notes and text' },
            { icon: Link2, text: 'Sends instant booking links, no back and forth' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-foreground">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Demo tabs */}
      <section id="demo" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.6rem)] font-medium tracking-tight text-foreground">
            See the receptionist in action
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">
            Guests message the number you already share. The AI answers, quotes your real rates and captures the lead.
          </p>
          <div className="mt-6 inline-flex rounded-full border border-border bg-card p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setTab('chat')}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${tab === 'chat' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-foreground/70 hover:bg-muted hover:text-foreground'}`}
            >
              <span className="sm:hidden">Guest Chat</span>
              <span className="hidden sm:inline">Guest Chat &amp; Voice Notes</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('inbox')}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${tab === 'inbox' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-foreground/70 hover:bg-muted hover:text-foreground'}`}
            >
              <span className="sm:hidden">Inbox &amp; Handoff</span>
              <span className="hidden sm:inline">Enquiries Inbox &amp; Handoff</span>
            </button>
          </div>
          <div className="mt-8">{tab === 'chat' ? <ChatPreview /> : <InboxShots />}</div>
        </div>
      </section>

      {/* Before vs after + ROI */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted-foreground">
              <Clock className="h-4 w-4" aria-hidden="true" /> 2:00 AM, without PulseHub
            </p>
            <p className="mt-3 text-lg leading-relaxed text-foreground/80">
              A guest messages asking your nightly rate. No one replies until morning. By then they have booked the place down the road.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-6">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-primary">
              <Check className="h-4 w-4" aria-hidden="true" /> 2:00 AM, with PulseHub
            </p>
            <p className="mt-3 text-lg leading-relaxed text-foreground">
              The AI answers in seconds with your real rate and a booking link. The booking is yours before you wake up.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-4 max-w-5xl rounded-2xl border border-border bg-card p-6 text-center">
          <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
            At about <strong className="text-foreground">AED 99 a month</strong>, one saved booking at AED 300 a night covers roughly
            <strong className="text-foreground"> three months</strong>. Everything after that is revenue you were losing to slow replies.
          </p>
        </div>
      </section>

      {/* Pricing anchor */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">AI Receptionist plan</p>
          <p className="mt-4 font-display text-5xl font-medium tracking-tight text-foreground">
            {PRICE}
            <span className="text-xl font-normal text-muted-foreground"> /month</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">about AED 99 / month · billed in US dollars</p>
          <p className="mt-4 text-base text-foreground/80">
            Starts with a {TRIAL_DAYS.ai_only}-day free trial, no card required. It is also built into every Full PMS plan at no extra cost.
          </p>
          <div className="mt-6 flex justify-center">
            <StartTrialButton
              location="pricing"
              size="lg"
              signupParams={SIGNUP_PARAMS}
              className="min-h-12 whitespace-normal bg-primary px-8 text-base hover:bg-primary/90"
            >
              Start 7-Day Free Trial
            </StartTrialButton>
          </div>
          <TrialMicrocopy className="mt-4 font-mono text-xs uppercase tracking-wide text-muted-foreground" />
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-4xl text-center">
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.6rem)] font-medium tracking-tight text-foreground">
            Questions, answered
          </h2>
        </div>
        <FaqList items={faqs} />
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl bg-foreground px-6 py-12 text-center text-background sm:px-10">
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.6rem)] font-medium tracking-tight">
            Never miss another late-night booking.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base text-background/75">
            Put a 24/7 receptionist on your WhatsApp today. Set up in minutes, free for {TRIAL_DAYS.ai_only} days.
          </p>
          <div className="mt-7 flex justify-center">
            <StartTrialButton
              location="final_cta"
              size="lg"
              signupParams={SIGNUP_PARAMS}
              className="min-h-12 whitespace-normal bg-primary px-8 text-base hover:bg-primary/90"
            >
              Start 7-Day Free Trial
            </StartTrialButton>
          </div>
        </div>
      </section>

      {/* Sticky mobile conversion bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur transition-transform duration-300 sm:hidden ${showBar ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-sm font-semibold text-foreground">{PRICE}/mo after trial</span>
            <span className="truncate text-[11px] text-muted-foreground">{TRIAL_DAYS.ai_only}-day free · no card</span>
          </span>
          <StartTrialButton
            location="other"
            signupParams={SIGNUP_PARAMS}
            className="min-h-11 shrink-0 whitespace-nowrap bg-primary px-5 text-sm hover:bg-primary/90"
          >
            Start Free Trial
          </StartTrialButton>
        </div>
      </div>

      {/* Demo video modal, opened by "Watch 30s Demo". Click-outside or Escape closes it. */}
      {demoOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="PulseHub AI Receptionist demo video"
          onClick={() => setDemoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setDemoOpen(false)}
              aria-label="Close demo"
              className="absolute -top-11 right-0 inline-flex items-center gap-1.5 text-sm font-medium text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-5 w-5" aria-hidden="true" /> Close
            </button>
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video
              src="/videos/ai-receptionist-demo.mp4"
              poster="/videos/ai-receptionist-demo-poster.jpg"
              controls
              autoPlay
              playsInline
              className="max-h-[82vh] w-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      ) : null}
    </>
  )
}
