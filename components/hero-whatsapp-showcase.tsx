'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { screenshots } from '@/lib/screenshots'

/**
 * A rectangle over one message bubble, as fractions (0-1) of the phone screenshot:
 * `top`/`height` vertically, `left`/`right` horizontally. Sized to the actual bubble so the
 * highlight hugs the text instead of being a uniform box.
 */
type Box = { top: number; left: number; right: number; height: number }

/**
 * One tour beat. The whole conversation stays visible; the view gently zooms toward `box` (a
 * little, enough to focus, never enough to cut the message off) while a highlight frames it.
 * `zoom` is tuned per message: small bubbles zoom a touch more, large ones barely at all, so
 * every message reads at a comfortable size. Step 0 is the full phone (no box, no zoom).
 */
type Step = { box?: Box; zoom: number; label: string }

type Card = {
  key: string
  image: { src: string; width: number; height: number; alt: string }
  title: string
  subtitle: string
  steps: Step[]
}

const cards: Card[] = [
  {
    key: 'receptionist',
    image: screenshots.aiReceptionistChat,
    title: 'AI Receptionist',
    subtitle: '24/7 Guest Bookings',
    steps: [
      { zoom: 1, label: '' },
      { box: { top: 0.186, left: 0.296, right: 0.969, height: 0.099 }, zoom: 1.16, label: 'Guest asks on WhatsApp' },
      { box: { top: 0.283, left: 0.038, right: 0.721, height: 0.233 }, zoom: 1.08, label: 'AI replies with live rooms and rates' },
      { box: { top: 0.591, left: 0.04, right: 0.786, height: 0.237 }, zoom: 1.07, label: 'Sends a booking link automatically' },
      { box: { top: 0.826, left: 0.31, right: 0.969, height: 0.055 }, zoom: 1.2, label: 'Booked, with zero staff time' },
    ],
  },
  {
    key: 'assistant',
    image: screenshots.aiPropertyAssistantChat,
    title: 'AI Property Assistant',
    subtitle: 'Front-Desk Ops',
    steps: [
      { zoom: 1, label: '' },
      { box: { top: 0.202, left: 0.477, right: 0.951, height: 0.078 }, zoom: 1.18, label: 'Ask in plain English' },
      { box: { top: 0.282, left: 0.045, right: 0.793, height: 0.279 }, zoom: 1.06, label: 'Instant answer from your data' },
      { box: { top: 0.548, left: 0.062, right: 0.793, height: 0.1 }, zoom: 1.14, label: 'One tap to send updates' },
      { box: { top: 0.709, left: 0.043, right: 0.76, height: 0.136 }, zoom: 1.1, label: 'Reminders sent for you' },
    ],
  },
]

const STEP_COUNT = cards[0].steps.length
const STEP_MS = 2600
const EASE = 'cubic-bezier(0.22,1,0.36,1)'

/** Gentle pan-and-zoom that centres the box, clamped so the image always fills the frame. */
function viewTransform(step: Step) {
  if (!step.box) return 'translate(0%, 0%) scale(1)'
  const z = step.zoom
  const cx = (step.box.left + step.box.right) / 2
  const cy = step.box.top + step.box.height / 2
  const clamp = (v: number) => Math.min(0, Math.max((1 - z) * 100, v))
  const tx = clamp(50 - cx * z * 100)
  const ty = clamp(50 - cy * z * 100)
  return `translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%) scale(${z})`
}

/**
 * Two WhatsApp phone mockups (guest-facing AI Receptionist, owner-facing AI Property
 * Assistant). The full conversation stays legible; each beat gently zooms toward one message
 * and frames it with a highlight sized to that message, while a caption on the opposite side
 * narrates it. The two phones share one timer offset by two beats so they are never in sync.
 * Honours prefers-reduced-motion (then each phone is simply its static, full-frame screenshot).
 */
export function HeroWhatsAppShowcase() {
  const [tick, setTick] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setPlaying(true)
    const id = window.setInterval(() => setTick((t) => t + 1), STEP_MS)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:items-end sm:gap-4 lg:gap-6">
      {cards.map((card, index) => {
        const activeIndex = playing ? (tick + index * 2) % STEP_COUNT : 0
        const step = card.steps[activeIndex]
        const box = step.box
        const captionAtTop = box ? box.top + box.height / 2 > 0.5 : false
        return (
          <figure
            key={card.key}
            className="flex w-full max-w-[17rem] flex-col items-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:fill-mode-both motion-safe:duration-700"
            style={{ animationDelay: `${index * 140}ms` }}
          >
            <div className="relative w-full overflow-hidden rounded-[2rem] [filter:drop-shadow(0_20px_25px_rgb(0_0_0/0.18))]">
              {/* Panned/zoomed layer: the image and its highlight move together. */}
              <div
                className="relative transition-transform duration-[900ms] will-change-transform"
                style={{ transformOrigin: '0 0', transform: viewTransform(step), transitionTimingFunction: EASE }}
              >
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  width={card.image.width}
                  height={card.image.height}
                  priority={index === 0}
                  draggable={false}
                  sizes="(max-width: 639px) 17rem, (max-width: 1023px) 40vw, 17rem"
                  className="block h-auto max-h-[540px] w-full select-none object-contain"
                />

                {/* Highlight sized to the active message bubble. */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute rounded-xl bg-primary/[0.06] ring-2 ring-primary/80 transition-all duration-[900ms] ${
                    box ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    top: `${(box?.top ?? 0.4) * 100}%`,
                    left: `${(box?.left ?? 0.1) * 100}%`,
                    right: `${(1 - (box?.right ?? 0.9)) * 100}%`,
                    height: `${(box?.height ?? 0.1) * 100}%`,
                    transitionTimingFunction: EASE,
                  }}
                />
              </div>

              {/* Narrating caption, on the side away from the highlighted message. */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-3 z-10 flex justify-center transition-all duration-500 ${
                  captionAtTop ? 'top-4' : 'bottom-8'
                } ${step.label ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
              >
                <span className="rounded-full bg-foreground/90 px-3 py-1.5 text-center text-[11px] font-semibold leading-tight text-background shadow-lg backdrop-blur-sm sm:text-xs">
                  {step.label || '\u00a0'}
                </span>
              </div>

              {/* Progress dots. */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
                {card.steps.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeIndex ? 'w-4 bg-primary' : 'w-1.5 bg-foreground/25'
                    }`}
                  />
                ))}
              </div>
            </div>

            <figcaption className="mt-4 text-center">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground">
                {card.title}
              </span>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                {card.subtitle}
              </span>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}
