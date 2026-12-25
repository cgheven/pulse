import AnnouncementBar from '@/components/announcement-bar'
import FooterV2 from '@/components/home-v2/footer-v2'
import HeaderV2 from '@/components/home-v2/header-v2'
import StickyCtaV2 from '@/components/home-v2/sticky-cta-v2'
import { C } from '@/components/home-v2/data'
import WhatsAppButton from '@/components/whatsapp-button'
import { getLtdSpots } from '@/lib/ltd-spots'

/**
 * Shell for v2-redesigned pages (homepage first). Mirrors the global SiteShell's
 * conversion/compliance furniture (LTD announcement bar, skip link, floating WhatsApp
 * button) but renders the v2 header/footer and sets the Figtree body font + navy ink.
 * The top spacer clears the fixed promo bar so the sticky header sits just beneath it.
 */
export default async function ShellV2({ children }: { children: React.ReactNode }) {
  const spots = await getLtdSpots()
  return (
    <div
      className="homev2 font-figtree text-[18px] leading-normal"
      style={{ background: C.W, color: C.N }}
    >
      <AnnouncementBar remaining={spots.remaining} total={spots.total} />
      {/* Spacer for the fixed promo bar (height is 0 when dismissed). */}
      <div aria-hidden="true" style={{ height: 'var(--promo-h)' }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:px-4 focus:py-2 focus:text-white"
        style={{ background: C.N }}
      >
        Skip to content
      </a>
      <HeaderV2 />
      <main id="main">{children}</main>
      <FooterV2 />
      <StickyCtaV2 />
      <WhatsAppButton />
    </div>
  )
}
