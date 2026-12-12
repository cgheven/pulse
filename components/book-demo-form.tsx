'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { trackDemoSubmitted } from '@/lib/analytics'
import { BOOK_DEMO_CALENDAR_URL, BOOK_DEMO_ENDPOINT, CONTACT_EMAIL } from '@/lib/site'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const fieldClass =
  'w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
// Native select with the browser arrow suppressed; a custom chevron is overlaid (see below).
const selectClass =
  'w-full appearance-none rounded-lg border border-border bg-card py-2.5 pl-3.5 pr-10 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const labelClass = 'mb-1.5 block text-sm font-medium text-foreground/80'

// Server only stores propertyType/role values matching these exact strings; anything else is dropped.
const PROPERTY_TYPES = ['HMO', 'Dormitory', 'PG', 'Hostel', 'Guesthouse', 'Other'] as const
const ROLES = ['Owner', 'Manager', 'Employee', 'Other'] as const

export function BookDemoForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)
  const successRef = useRef<HTMLDivElement>(null)

  // On success the form is replaced by the thank-you panel; the scroll position
  // stays where the submit button was, so pull the panel into view automatically.
  useEffect(() => {
    if (status === 'success') {
      successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [status])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return
    const form = event.currentTarget
    const data = new FormData(form)

    const payload = {
      contactName: String(data.get('contactName') ?? '').trim(),
      businessName: String(data.get('businessName') ?? '').trim(),
      propertyType: String(data.get('propertyType') ?? '').trim(),
      role: String(data.get('role') ?? '').trim(),
      city: String(data.get('city') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      propertyCount: String(data.get('propertyCount') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      contactRef2: String(data.get('contactRef2') ?? ''), // honeypot, must stay empty
    }

    setStatus('submitting')
    setError(null)

    try {
      const res = await fetch(BOOK_DEMO_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await res.json().catch(() => ({}))
      if (res.ok && result?.success) {
        trackDemoSubmitted()
        setStatus('success')
        form.reset()
        return
      }
      setError(typeof result?.error === 'string' ? result.error : 'Something went wrong. Please try again.')
      setStatus('error')
    } catch {
      setError(`Something went wrong. Please try again, or email ${CONTACT_EMAIL}.`)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div ref={successRef} className="scroll-mt-28 rounded-2xl border border-primary/30 bg-card p-8 text-center sm:p-10">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
          <Check className="h-6 w-6 text-primary" aria-hidden="true" />
        </div>
        <h2 className="font-display text-2xl font-medium tracking-tight">Thanks, your demo request is in.</h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
          Pick a slot that suits you and we will both get a calendar invite automatically.
        </p>
        <div className="mt-6">
          <Button
            size="lg"
            className="min-h-12 bg-primary px-6 text-base hover:bg-primary/90"
            nativeButton={false}
            render={<a href={BOOK_DEMO_CALENDAR_URL} target="_blank" rel="noopener noreferrer" />}
          >
            Book a slot on our calendar
          </Button>
        </div>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          Prefer we reach out? Our team will contact you shortly too.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contactName" className={labelClass}>Your name <span className="text-primary">*</span></label>
          <input id="contactName" name="contactName" type="text" required maxLength={100} autoComplete="name" className={fieldClass} placeholder="e.g. James Smith" />
        </div>
        <div>
          <label htmlFor="businessName" className={labelClass}>Business or property name <span className="text-primary">*</span></label>
          <input id="businessName" name="businessName" type="text" required maxLength={150} autoComplete="organization" className={fieldClass} placeholder="e.g. Oakwood House" />
        </div>
        <div>
          <label htmlFor="propertyType" className={labelClass}>What are you running? <span className="text-primary">*</span></label>
          <div className="relative">
            <select id="propertyType" name="propertyType" required defaultValue="" className={selectClass}>
              <option value="" disabled>Select one</option>
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>
        <div>
          <label htmlFor="role" className={labelClass}>Your role <span className="text-primary">*</span></label>
          <div className="relative">
            <select id="role" name="role" required defaultValue="" className={selectClass}>
              <option value="" disabled>Select one</option>
              {ROLES.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>
        <div>
          <label htmlFor="city" className={labelClass}>City or country</label>
          <input id="city" name="city" type="text" maxLength={100} className={fieldClass} placeholder="e.g. Manchester, UK" />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone or WhatsApp <span className="text-primary">*</span></label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={fieldClass} placeholder="e.g. 07700 900123" />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" maxLength={254} autoComplete="email" className={fieldClass} placeholder="you@example.com" />
        </div>
        <div>
          <label htmlFor="propertyCount" className={labelClass}>Number of properties</label>
          <input id="propertyCount" name="propertyCount" type="number" min={1} max={999} className={fieldClass} placeholder="e.g. 3" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Anything you would like us to know?</label>
        <textarea id="message" name="message" rows={4} maxLength={1000} className={fieldClass} placeholder="e.g. Managing 3 HMOs, around 24 rooms." />
      </div>

      {/* Honeypot: hidden and off-screen, must stay empty. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden">
        <label htmlFor="contactRef2">Do not fill this in</label>
        <input id="contactRef2" name="contactRef2" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && error ? (
        <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-base text-destructive">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={status === 'submitting'}
          className="min-h-12 whitespace-normal bg-primary px-6 text-base hover:bg-primary/90 disabled:opacity-70"
        >
          {status === 'submitting' ? 'Sending…' : 'Book my demo'}
        </Button>
        <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">No card required · a real person will follow up</p>
      </div>
    </form>
  )
}
