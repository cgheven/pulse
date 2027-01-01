'use client'

import Image from 'next/image'
import Link from 'next/link'
import { C } from '@/components/home-v2/data'
import { trackDemoRequested, trackStartTrial } from '@/lib/analytics'
import { routes } from '@/lib/navigation'
import { buildSignupUrl } from '@/lib/site'

const NAV = [
  { href: '#whatsapp', label: 'WhatsApp AI' },
  { href: '#day', label: 'Your day' },
  { href: '#included', label: 'What you get' },
  { href: '#pricing', label: 'Pricing' },
]

/**
 * v2 homepage header. Faithful to the mockup (sky bar, Gabarito wordmark, navy pill CTA,
 * in-page anchor nav) but wired to the real logo, signup URL and start-trial funnel event.
 * The nav collapses below 800px; the shell renders a sticky bottom CTA bar there instead.
 */
export default function HeaderV2() {
  return (
    <div className="head sticky z-[6]" style={{ background: C.sky, top: 'var(--promo-h)' }}>
      <header className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3.5">
        <Link href="/" className="flex items-center gap-2.5 no-underline" style={{ color: C.N }}>
          <Image src="/logo.png" alt="PulseHub" width={38} height={38} className="rounded-[10px]" priority />
          <span className="flex flex-col leading-tight">
            <span className="font-gabarito text-2xl font-extrabold">PulseHub</span>
            <span
              className="hidden font-mono text-[10px] font-medium uppercase tracking-[0.14em] sm:block"
              style={{ color: C.muted }}
            >
              Accommodation Management
            </span>
          </span>
        </Link>
        <nav className="nav hidden items-center gap-8 text-[17px] font-semibold md:flex" aria-label="Main">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="no-underline" style={{ color: C.N }}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <Link
            className="inline-block whitespace-nowrap rounded-xl border-2 px-[16px] py-[9px] text-base font-bold no-underline"
            style={{ borderColor: C.N, color: C.N }}
            href={routes.bookDemo}
            onClick={() => trackDemoRequested('header')}
          >
            Book a Demo
          </Link>
          <a
            className="cta hidden whitespace-nowrap rounded-xl px-[18px] py-[11px] text-base font-bold text-white no-underline sm:inline-block"
            style={{ background: C.N }}
            href={buildSignupUrl()}
            onClick={() => trackStartTrial('header')}
          >
            Start free
          </a>
        </div>
      </header>
    </div>
  )
}
