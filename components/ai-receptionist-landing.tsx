'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Check, Clock, Link2, MessageSquare, Mic, PlayCircle, X } from 'lucide-react'
import { SignInButton, StartTrialButton } from '@/components/tracked-cta'
import { FaqList } from '@/components/faq-list'
import { trackSolutionPageViewed } from '@/lib/analytics'
import { routes } from '@/lib/navigation'
import { aiOnlyPlan, getRegion, TRIAL_DAYS } from '@/lib/pricing'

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

      {/* Objection strip */}
      <section className="px-4 sm:px-6 lg:px-8">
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
