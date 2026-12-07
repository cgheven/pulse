'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, Sparkles, X } from 'lucide-react'
import { BookDemoButton, StartTrialButton } from '@/components/tracked-cta'
import { primaryNav } from '@/lib/navigation'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  function close() {
    setIsOpen(false)
  }

  return (
    <header
      className="fixed z-50 w-full max-w-full overflow-x-clip border-b border-border bg-background/95 backdrop-blur-sm"
      style={{ top: 'var(--promo-h)' }}
    >
      <nav className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Primary">
        <div className="flex h-14 items-center justify-between gap-3 sm:h-16 sm:gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3" onClick={close}>
            <Image
              src="/logo.png"
              alt="PulseHub"
              width={44}
              height={44}
              className="h-9 w-9 shrink-0 rounded-xl sm:h-11 sm:w-11"
              priority
            />
            <div className="flex min-w-0 flex-col leading-tight">
              <span className="text-base font-bold text-foreground sm:text-lg">PulseHub</span>
              <span className="hidden font-mono text-[10px] font-medium tracking-[0.14em] text-primary sm:block">
                ACCOMMODATION MANAGEMENT
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {primaryNav.map((item) =>
              item.highlight ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.label}
                  <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">New</span>
                </Link>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-sm text-sm font-medium text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <BookDemoButton
              location="header"
              size="sm"
              className="min-h-9 border-primary px-3 text-primary hover:bg-primary/10"
            />
            <StartTrialButton
              location="header"
              size="sm"
              className="min-h-9 bg-primary px-3 hover:bg-primary/90"
            />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <StartTrialButton
              location="header"
              size="sm"
              className="min-h-9 bg-primary px-3 hover:bg-primary/90"
            >
              Free Trial
            </StartTrialButton>
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isOpen ? (
          <>
            <button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={close}
              className="absolute inset-x-0 top-full z-40 h-[100dvh] bg-foreground/60 lg:hidden"
            />
            <div
              id="mobile-navigation"
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-var(--promo-h)-3.5rem)] overflow-y-auto overscroll-contain rounded-b-2xl border-b border-border bg-background px-5 pb-5 pt-1 shadow-xl sm:max-h-[calc(100dvh-var(--promo-h)-4rem)] sm:px-6 lg:hidden"
            >
              <ul className="divide-y divide-border/60">
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      className={
                        item.highlight
                          ? 'flex min-h-12 items-center gap-2 text-base font-semibold text-primary'
                          : 'flex min-h-12 items-center text-base font-medium text-foreground/90 transition-colors hover:text-primary'
                      }
                    >
                      {item.highlight ? <Sparkles className="h-4 w-4" aria-hidden="true" /> : null}
                      {item.label}
                      {item.highlight ? (
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                          New
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col gap-2.5">
                <BookDemoButton
                  location="header"
                  className="min-h-12 border-primary text-primary hover:bg-primary/10"
                />
                <StartTrialButton location="header" className="min-h-12 bg-primary hover:bg-primary/90" />
              </div>
              <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                14-day free trial · no card required
              </p>
            </div>
          </>
        ) : null}
      </nav>
    </header>
  )
}
