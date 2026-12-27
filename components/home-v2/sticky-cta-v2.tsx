'use client'

import { C } from '@/components/home-v2/data'
import { trackStartTrial, trackWhatsappDemo } from '@/lib/analytics'
import { buildSignupUrl, WHATSAPP_SETUP_URL } from '@/lib/site'

/** Mobile-only sticky bottom CTA bar (the mockup's `.bar`), hidden on md+ where the
 *  floating WhatsApp button and header CTAs take over. */
export default function StickyCtaV2() {
  return (
    <div
      className="sticky bottom-0 z-[5] flex gap-2 bg-white px-3.5 py-2.5 md:hidden"
      style={{ boxShadow: '0 -1px 0 #d5dfee' }}
    >
      <a
        href={buildSignupUrl()}
        onClick={() => trackStartTrial('final_cta')}
        className="flex-1 rounded-xl py-3 text-center text-[18px] font-bold no-underline"
        style={{ background: C.cta, color: C.N }}
      >
        Start free trial
      </a>
      <a
        href={WHATSAPP_SETUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Set up on WhatsApp"
        onClick={() => trackWhatsappDemo('final_cta')}
        className="flex w-[53px] items-center justify-center rounded-xl"
        style={{ background: C.G }}
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="#ffffff">
          <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Z" />
        </svg>
      </a>
    </div>
  )
}
