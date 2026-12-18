'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { BookDemoButton, StartTrialButton } from '@/components/tracked-cta'
import { audienceLinks, featureLinks, routes, type NavItem } from '@/lib/navigation'

type MenuId = 'features' | 'audience'

const MENUS: { id: MenuId; label: string; items: NavItem[]; wide: boolean }[] = [
  { id: 'features', label: 'Features', items: featureLinks, wide: true },
  { id: 'audience', label: "Who it's for", items: audienceLinks, wide: false },
]

function NewBadge() {
  return (
    <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
      New
    </span>
  )
}

/** Desktop dropdown: opens on hover and on click, closes on mouse-leave, Escape, or link click. */
function DesktopDropdown({
  menu,
  open,
  setOpen,
}: {
  menu: (typeof MENUS)[number]
  open: MenuId | null
  setOpen: (id: MenuId | null) => void
}) {
  const isOpen = open === menu.id
  return (
    <div className="relative" onMouseEnter={() => setOpen(menu.id)} onMouseLeave={() => setOpen(null)}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setOpen(isOpen ? null : menu.id)}
        className="inline-flex items-center gap-1 rounded-sm px-2 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {menu.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {isOpen ? (
        <div
          className={`absolute left-0 top-full z-50 grid gap-1 rounded-2xl border border-border bg-background p-2 shadow-xl ${
            menu.wide ? 'w-[min(34rem,88vw)] grid-cols-2' : 'w-64 grid-cols-1'
          }`}
        >
          {menu.items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(null)}
              className="flex flex-col rounded-xl px-3 py-2 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                {item.label}
                {item.badge ? <NewBadge /> : null}
              </span>
              {item.desc ? <span className="mt-0.5 text-xs leading-snug text-muted-foreground">{item.desc}</span> : null}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [desktopMenu, setDesktopMenu] = useState<MenuId | null>(null)
  const [mobileSection, setMobileSection] = useState<MenuId | null>(null)

  function closeMobile() {
    setIsOpen(false)
    setMobileSection(null)
  }

  // Escape closes any open desktop dropdown.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setDesktopMenu(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className="fixed z-50 w-full max-w-full overflow-x-clip border-b border-border bg-background/95 backdrop-blur-sm"
      style={{ top: 'var(--promo-h)' }}
    >
      <nav className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Primary">
        <div className="flex h-14 items-center justify-between gap-3 sm:h-16 sm:gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3" onClick={closeMobile}>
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

          <div className="hidden items-center gap-1 lg:flex">
            {MENUS.map((menu) => (
              <DesktopDropdown key={menu.id} menu={menu} open={desktopMenu} setOpen={setDesktopMenu} />
            ))}
            <Link
              href={routes.pricing}
              className="rounded-sm px-2 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Pricing
            </Link>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <BookDemoButton
              location="header"
              size="sm"
              className="min-h-9 border-primary px-3 text-primary hover:bg-primary/10"
            />
            <StartTrialButton location="header" size="sm" className="min-h-9 bg-primary px-3 hover:bg-primary/90" />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <StartTrialButton location="header" size="sm" className="min-h-9 bg-primary px-3 hover:bg-primary/90">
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
              onClick={closeMobile}
              className="absolute inset-x-0 top-full z-40 h-[100dvh] bg-foreground/60 lg:hidden"
            />
            <div
              id="mobile-navigation"
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-var(--promo-h)-3.5rem)] overflow-y-auto overscroll-contain rounded-b-2xl border-b border-border bg-background px-5 pb-5 pt-2 shadow-xl sm:max-h-[calc(100dvh-var(--promo-h)-4rem)] sm:px-6 lg:hidden"
            >
              <ul className="divide-y divide-border/60">
                {MENUS.map((menu) => {
                  const expanded = mobileSection === menu.id
                  return (
                    <li key={menu.id} className="py-1">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setMobileSection(expanded ? null : menu.id)}
                        className="flex min-h-12 w-full items-center justify-between text-base font-semibold text-foreground"
                      >
                        {menu.label}
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      {expanded ? (
                        <ul className="pb-2 pl-1">
                          {menu.items.map((item) => (
                            <li key={item.label}>
                              <Link
                                href={item.href}
                                onClick={closeMobile}
                                className="flex min-h-11 items-center gap-2 text-[15px] font-medium text-foreground/80 transition-colors hover:text-primary"
                              >
                                {item.label}
                                {item.badge ? <NewBadge /> : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  )
                })}
                <li>
                  <Link
                    href={routes.pricing}
                    onClick={closeMobile}
                    className="flex min-h-12 items-center text-base font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    Pricing
                  </Link>
                </li>
              </ul>
              <div className="mt-4 flex flex-col gap-2.5">
                <BookDemoButton location="header" className="min-h-12 border-primary text-primary hover:bg-primary/10" />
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
