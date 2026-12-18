import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Building2, MessageCircle, Sparkles } from 'lucide-react'
import { StartTrialButton } from '@/components/tracked-cta'
import { routes } from '@/lib/navigation'
import { TRIAL_DAYS } from '@/lib/pricing'

type Pillar = {
  icon: ReactNode
  eyebrow: string
  title: string
  outcome: string
  points: string[]
  href: string
  linkText: string
}

const pillars: Pillar[] = [
  {
    icon: <MessageCircle className="h-6 w-6" aria-hidden="true" />,
    eyebrow: 'AI Receptionist',
    title: 'Never lose a booking to a slow reply',
    outcome:
      'Answer every enquiry in seconds, day or night, so slow replies stop costing you bookings. One recovered booking pays for the month.',
    points: [
      'Checks live availability and quotes your real rates',
      'Captures bookings and sends the booking link automatically',
      'Hands off to you when a human is needed',
    ],
    href: routes.aiReceptionist,
    linkText: 'See the AI Receptionist',
  },
  {
    icon: <Sparkles className="h-6 w-6" aria-hidden="true" />,
    eyebrow: 'Ask Pulse',
    title: 'Run the business by message',
    outcome: 'Operate and check your property straight from WhatsApp, with no dashboard to open.',
    points: [
      'Ask who has paid and how many beds are free',
      'See this month\u2019s profit and expenses',
      'Mark a payment received or send a reminder',
    ],
    href: routes.askPulse,
    linkText: 'See how Ask Pulse works',
  },
  {
    icon: <Building2 className="h-6 w-6" aria-hidden="true" />,
    eyebrow: 'Full Advanced PMS',
    title: 'Everything under one roof',
    outcome: 'The complete platform behind the WhatsApp layer, for your whole portfolio.',
    points: [
      'Rooms, spaces, guests and residents',
      'Payments, billing, expenses, staff and reports',
      'A complimentary pulsebeds.com website',
    ],
    href: routes.features,
    linkText: 'Explore the platform',
  },
]

export function ThreePillars() {
  return (
    <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">One platform, three jobs</p>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.1] tracking-tight">
            WhatsApp at the front, a full PMS behind it
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            PulseHub answers your leads, runs your day and keeps your records, so nothing slips between them.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.eyebrow} className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                {pillar.icon}
              </span>
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-primary">{pillar.eyebrow}</p>
              <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">{pillar.title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{pillar.outcome}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[15px] text-foreground/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={pillar.href}
                className="mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {pillar.linkText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TwoWaysToStart() {
  return (
    <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Two ways to start</p>
          <h2 className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.6rem)] font-medium leading-[1.1] tracking-tight">
            Pick where you want to begin
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Start with just the WhatsApp receptionist, or the full platform with it built in. You can move up anytime.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h3 className="text-xl font-bold tracking-tight sm:text-2xl">Just answer WhatsApp leads</h3>
            <p className="mt-2 flex-1 text-base text-muted-foreground">
              Put the AI Receptionist to work on WhatsApp: it checks availability, quotes rates, and captures
              bookings and sends the booking link for you. Best when lead capture is all you need right now.
            </p>
            <StartTrialButton
              location="other"
              size="lg"
              variant="outline"
              className="mt-6 min-h-12 w-full whitespace-normal border-primary text-primary hover:bg-primary/10"
              signupParams={{ track: 'ai_only', plan: 'ai_receptionist' }}
            >
              Start with the AI Receptionist
            </StartTrialButton>
            <p className="mt-3 text-center text-[13px] text-muted-foreground">
              {TRIAL_DAYS.ai_only}-day free trial, no card required
            </p>
          </div>
          <div className="flex flex-col rounded-2xl border-2 border-primary bg-card p-6 shadow-lg shadow-primary/15 sm:p-8">
            <p className="mb-2 text-sm font-semibold text-primary">Most operators</p>
            <h3 className="text-xl font-bold tracking-tight sm:text-2xl">Manage my whole property</h3>
            <p className="mt-2 flex-1 text-base text-muted-foreground">
              The full PMS with the AI Receptionist built in: rooms, residents, rent, billing, expenses, staff and
              reports, plus your WhatsApp front desk. Best when you want to run everything in one place.
            </p>
            <StartTrialButton
              location="other"
              size="lg"
              className="mt-6 min-h-12 w-full whitespace-normal bg-primary hover:bg-primary/90"
              signupParams={{ track: 'full_pms' }}
            >
              Start with the full platform
            </StartTrialButton>
            <p className="mt-3 text-center text-[13px] text-muted-foreground">
              {TRIAL_DAYS.full_pms}-day free trial, no card required
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
