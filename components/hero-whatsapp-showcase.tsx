import Image from 'next/image'
import { screenshots } from '@/lib/screenshots'

type Card = {
  key: string
  image: { src: string; width: number; height: number; alt: string }
  title: string
  subtitle: string
}

const cards: Card[] = [
  {
    key: 'receptionist',
    image: screenshots.aiReceptionistChat,
    title: 'AI Receptionist',
    subtitle: '24/7 Guest Bookings',
  },
  {
    key: 'assistant',
    image: screenshots.aiPropertyAssistantChat,
    title: 'AI Property Assistant',
    subtitle: 'Front-Desk Ops',
  },
]

/**
 * Two vertical WhatsApp phone mockups (guest-facing AI Receptionist and owner-facing
 * AI Property Assistant), rendered directly on the cream background with a soft drop
 * shadow that hugs each phone (the PNGs are transparent cutouts, matched to the same
 * height). Side by side from sm up; stacked on the smallest screens.
 */
export function HeroWhatsAppShowcase() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:items-end sm:gap-4 lg:gap-6">
      {cards.map((card, index) => (
        <figure key={card.key} className="flex max-w-[17rem] flex-col items-center">
          <Image
            src={card.image.src}
            alt={card.image.alt}
            width={card.image.width}
            height={card.image.height}
            priority={index === 0}
            sizes="(max-width: 639px) 17rem, (max-width: 1023px) 40vw, 17rem"
            className="h-auto w-full max-h-[540px] object-contain drop-shadow-2xl"
          />
          <figcaption className="mt-4 text-center">
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground">
              {card.title}
            </span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
              {card.subtitle}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
