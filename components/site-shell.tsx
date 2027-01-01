import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'

/**
 * Minimal, distraction-free header for conversion pages (e.g. /book-demo): just
 * the brand anchor and a single "Back to home" link, so the visitor keeps their
 * focus on the one action on the page. No nav menus, no competing CTAs.
 */
function FocusHeader() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Image
            src="/logo.png"
            alt="PulseHub"
            width={44}
            height={44}
            priority
            className="h-9 w-9 shrink-0 rounded-xl sm:h-11 sm:w-11"
          />
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="text-base font-bold text-foreground sm:text-lg">PulseHub</span>
            <span className="hidden font-mono text-[10px] font-medium tracking-[0.14em] text-primary sm:block">
              ACCOMMODATION MANAGEMENT
            </span>
          </div>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1 rounded-sm px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Back to home
        </Link>
      </div>
    </header>
  )
}

export default async function SiteShell({
  children,
  focus = false,
}: {
  children: React.ReactNode
  /** When true, strip the full nav and floating CTAs down to a focus header. */
  focus?: boolean
}) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      {focus ? <FocusHeader /> : <Header />}
      <main id="main" className="min-h-screen w-full max-w-full overflow-x-clip">
        {children}
      </main>
      <Footer />
      {focus ? null : <WhatsAppButton />}
    </>
  )
}
