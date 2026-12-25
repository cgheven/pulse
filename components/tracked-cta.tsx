'use client'

import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { trackDemoRequested, trackSignIn, trackStartTrial, trackWhatsappDemo, type CtaLocation } from '@/lib/analytics'
import { routes } from '@/lib/navigation'
import { buildSignupUrl, SIGN_IN_URL, WHATSAPP_DEMO_URL } from '@/lib/site'

/**
 * v2 brand rule: the primary "Start free trial" conversion CTA is yellow (#ffbe1a) with
 * navy (#0b1f4b) text, bold. Applied last so it wins over any background/hover a caller
 * passes (legacy navy bg-primary styling), while layout classes (sizing, width) are kept.
 * Only the filled `default` variant gets it; `outline` stays a navy secondary button.
 */
const PRIMARY_CTA_CLASS =
  'bg-[#ffbe1a] font-semibold text-[#0b1f4b] hover:bg-[#ffd566]'

/** Plan state carried to signup so app.yourpulse.io/signup can preselect it. */
export type SignupParams = {
  track?: string
  plan?: string
  billing?: string
  region?: string
  /** Sets the trial conversion's content_name in the app (receptionist | hms). */
  product?: string
}

type ButtonSize = 'sm' | 'lg' | 'default'
type ButtonVariant = 'default' | 'outline'

export function StartTrialButton({
  location,
  className,
  size = 'default',
  variant = 'default',
  children = 'Start Free Trial',
  signupParams,
}: {
  location: CtaLocation
  className?: string
  size?: ButtonSize
  variant?: ButtonVariant
  children?: ReactNode
  /** Optional plan state to carry to signup (track / plan / billing / region). */
  signupParams?: SignupParams
}) {
  return (
    <Button
      size={size}
      variant={variant}
      className={cn(className, variant === 'default' && PRIMARY_CTA_CLASS)}
      nativeButton={false}
      render={
        <a
          href={buildSignupUrl(signupParams)}
          onClick={() => {
            trackStartTrial(location)
          }}
        />
      }
    >
      {children}
    </Button>
  )
}

/**
 * "Try it on WhatsApp" live-demo CTA. Opens WhatsApp with a guest-style message
 * pre-filled so the visitor instantly experiences the AI Receptionist reply, and
 * fires the `whatsapp_demo_started` funnel event. Rendered as a styled anchor so the
 * caller controls its look (used as a co-primary CTA in the hero).
 */
export function WhatsAppDemoButton({
  location,
  className,
  children = 'Try it on WhatsApp',
}: {
  location: CtaLocation
  className?: string
  children?: ReactNode
}) {
  return (
    <a
      href={WHATSAPP_DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => {
        trackWhatsappDemo(location)
      }}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      {children}
    </a>
  )
}

export function BookDemoButton({
  location,
  href = routes.bookDemo,
  className,
  size = 'default',
  variant = 'outline',
  children = 'Book a Demo',
}: {
  location: CtaLocation
  href?: string
  className?: string
  size?: ButtonSize
  variant?: ButtonVariant
  children?: ReactNode
}) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:')
  return (
    <Button
      size={size}
      variant={variant}
      className={className}
      nativeButton={false}
      render={
        <a
          href={href}
          {...(isExternal && href.startsWith('https') ? { rel: 'noopener noreferrer' } : {})}
          onClick={() => {
            trackDemoRequested(location)
          }}
        />
      }
    >
      {children}
    </Button>
  )
}

export function WatchDemoButton({
  targetId = 'see-pulsehub-in-action-heading',
  className,
  size = 'default',
  variant = 'outline',
  children = 'Watch Demo',
}: {
  targetId?: string
  className?: string
  size?: ButtonSize
  variant?: ButtonVariant
  children?: ReactNode
}) {
  return (
    <Button
      size={size}
      variant={variant}
      className={className}
      nativeButton={false}
      render={
        <a
          href={`#${targetId}`}
          onClick={(event) => {
            const target = document.getElementById(targetId)
            if (!target) return
            event.preventDefault()
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            // Align the heading just under the sticky header (scroll-mt on the heading),
            // so the heading and the video below it are both framed in view.
            target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
          }}
        />
      }
    >
      {children}
    </Button>
  )
}

export function SignInButton({
  location,
  className,
  size = 'default',
  variant = 'outline',
  children = 'Sign in',
}: {
  location: CtaLocation
  className?: string
  size?: ButtonSize
  variant?: ButtonVariant
  children?: ReactNode
}) {
  return (
    <Button
      size={size}
      variant={variant}
      className={className}
      nativeButton={false}
      render={
        <a
          href={SIGN_IN_URL}
          onClick={() => {
            trackSignIn(location)
          }}
        />
      }
    >
      {children}
    </Button>
  )
}
