'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronDown, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { trackDemoSubmitted } from '@/lib/analytics'
import { PROPERTY_TYPES, type Slot } from '@/lib/booking'
import { BOOK_DEMO_ENDPOINT, CONTACT_EMAIL } from '@/lib/site'

type Step = 'details' | 'slot' | 'booked'
type Status = 'idle' | 'submitting' | 'error'

type Details = {
  contactName: string
  propertyType: string
  phone: string
  email: string
  contactRef2: string
}

type Booked = { start: string; end: string; meetLink: string | null; timezone: string }

const fieldClass =
  'w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const selectClass =
  'w-full appearance-none rounded-lg border border-border bg-card py-2.5 pl-3.5 pr-10 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const labelClass = 'mb-1 block text-sm font-medium text-foreground/80 sm:mb-1.5'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// How many day chips to show before the "show more days" toggle. 9 fills the
// 3-column grid perfectly (3x3), no orphan chip.
const DATE_LIMIT = 9

const emptyDetails: Details = {
  contactName: '',
  propertyType: '',
  phone: '',
  email: '',
  contactRef2: '',
}

function tzLabel(tz: string, sample: Date): string {
  try {
    // longOffset gives a consistent "GMT+05:00" for every zone.
    const off = new Intl.DateTimeFormat('en-GB', { timeZone: tz, timeZoneName: 'longOffset' })
      .formatToParts(sample)
      .find((p) => p.type === 'timeZoneName')?.value
    return `${tz.replace(/_/g, ' ')}${off ? ` (${off})` : ''}`
  } catch {
    return tz
  }
}

function localDateKey(iso: string, tz: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(iso))
}

function formatDateHeading(dateKey: string, tz: string): string {
  const [y, m, d] = dateKey.split('-').map(Number)
  const at = new Date(Date.UTC(y, m - 1, d, 12))
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(at)
}

/** Compact two-line chip label, e.g. { weekday: "Mon", date: "5 Jan" }. */
function formatDateChip(dateKey: string, tz: string): { weekday: string; date: string } {
  const [y, m, d] = dateKey.split('-').map(Number)
  const at = new Date(Date.UTC(y, m - 1, d, 12))
  const fmt = (opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...opts }).format(at)
  return { weekday: fmt({ weekday: 'short' }), date: fmt({ day: 'numeric', month: 'short' }) }
}

function formatTime(iso: string, tz: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(iso))
}

export function BookDemoForm() {
  const [step, setStep] = useState<Step>('details')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  const [details, setDetails] = useState<Details>(emptyDetails)
  const [booked, setBooked] = useState<Booked | null>(null)

  // Scheduler state
  const [configured, setConfigured] = useState<boolean | null>(null) // null = loading
  const [slots, setSlots] = useState<Slot[]>([])
  const [slotsError, setSlotsError] = useState<string | null>(null)
  const [tz, setTz] = useState('UTC')
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null)
  const [showAllDates, setShowAllDates] = useState(false)

  const topRef = useRef<HTMLDivElement>(null)

  // Detect the visitor's timezone once, on the client.
  useEffect(() => {
    try {
      setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC')
    } catch {
      setTz('UTC')
    }
  }, [])

  // Load live availability (and whether booking is configured at all).
  // The first request after a cold start can hit a token-refresh race and come
  // back 502; retry a couple of times before showing an error, so a real
  // visitor never sees the transient failure.
  useEffect(() => {
    let cancelled = false
    const MAX_TRIES = 3
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
    ;(async () => {
      for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
        try {
          const res = await fetch('/api/book-demo/slots', { cache: 'no-store' })
          const data = (await res.json().catch(() => ({}))) as {
            configured?: boolean
            slots?: Slot[]
            error?: string
          }
          if (cancelled) return
          // Transient = a 5xx, or "configured but no slots AND an error" (the
          // 502 shape). A healthy-but-fully-booked calendar returns no error,
          // so it is not retried.
          const transient =
            res.status >= 500 ||
            (Boolean(data.configured) && Boolean(data.error) && (!data.slots || data.slots.length === 0))
          if (transient && attempt < MAX_TRIES) {
            await wait(700 * attempt)
            continue
          }
          setConfigured(Boolean(data.configured))
          setSlots(Array.isArray(data.slots) ? data.slots : [])
          if (data.configured && (!data.slots || data.slots.length === 0)) {
            setSlotsError(data.error ?? null)
          }
          return
        } catch {
          if (cancelled) return
          if (attempt < MAX_TRIES) {
            await wait(700 * attempt)
            continue
          }
          setConfigured(false)
          setSlots([])
          return
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (step !== 'details') topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [step])

  // Group available slots by the visitor's local date.
  const slotsByDate = useMemo(() => {
    const map = new Map<string, Slot[]>()
    for (const slot of slots) {
      const key = localDateKey(slot.start, tz)
      const list = map.get(key) ?? []
      list.push(slot)
      map.set(key, list)
    }
    for (const list of map.values()) list.sort((a, b) => a.start.localeCompare(b.start))
    return map
  }, [slots, tz])

  const availableDates = useMemo(() => Array.from(slotsByDate.keys()).sort(), [slotsByDate])

  // Keep a valid selected date as timezone/slots change.
  useEffect(() => {
    if (availableDates.length === 0) {
      setSelectedDate(null)
      return
    }
    setSelectedDate((prev) => (prev && availableDates.includes(prev) ? prev : availableDates[0]))
  }, [availableDates])


  function setField<K extends keyof Details>(key: K, value: string) {
    setDetails((d) => ({ ...d, [key]: value }))
  }

  function validateDetails(): string | null {
    if (!details.contactName.trim()) return 'Please tell us your name.'
    if (!details.phone.trim()) return 'Please add a WhatsApp or phone number.'
    if (!EMAIL_RE.test(details.email.trim())) return 'Please add a valid email for the calendar invite.'
    if (!PROPERTY_TYPES.includes(details.propertyType as (typeof PROPERTY_TYPES)[number]))
      return 'Please choose what you are running.'
    return null
  }

  function onDetailsContinue(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (details.contactRef2) return // honeypot
    const err = validateDetails()
    if (err) {
      setError(err)
      setStatus('error')
      return
    }
    setError(null)
    setStatus('idle')

    if (configured) {
      setStep('slot')
    } else {
      // No live scheduler yet: capture the lead the legacy way, no external redirect.
      void submitLegacyLead()
    }
  }

  async function submitLegacyLead() {
    setStatus('submitting')
    try {
      await fetch(BOOK_DEMO_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...details,
          timezone: tz,
        }),
      }).catch(() => {})
      trackDemoSubmitted()
      setBooked(null)
      setStep('booked')
      setStatus('idle')
    } catch {
      setError(`Something went wrong. Please try again, or email ${CONTACT_EMAIL}.`)
      setStatus('error')
    }
  }

  async function confirmBooking() {
    if (!selectedSlot) {
      setError('Please pick a time.')
      setStatus('error')
      return
    }
    setStatus('submitting')
    setError(null)
    try {
      const res = await fetch('/api/book-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...details,
          timezone: tz,
          slotStart: selectedSlot.start,
          slotEnd: selectedSlot.end,
        }),
      })
      const result = (await res.json().catch(() => ({}))) as {
        success?: boolean
        error?: string
        meetLink?: string | null
      }
      if (res.ok && result.success) {
        trackDemoSubmitted()
        setBooked({
          start: selectedSlot.start,
          end: selectedSlot.end,
          meetLink: result.meetLink ?? null,
          timezone: tz,
        })
        setStep('booked')
        setStatus('idle')
        return
      }
      // 409 = slot no longer available: refresh the list so the picker is accurate.
      if (res.status === 409) {
        await refreshSlots()
        setSelectedSlot(null)
      }
      setError(typeof result.error === 'string' ? result.error : 'Something went wrong. Please try again.')
      setStatus('error')
    } catch {
      setError(`Something went wrong. Please try again, or email ${CONTACT_EMAIL}.`)
      setStatus('error')
    }
  }

  async function refreshSlots() {
    try {
      const res = await fetch('/api/book-demo/slots', { cache: 'no-store' })
      const data = (await res.json().catch(() => ({}))) as { slots?: Slot[] }
      setSlots(Array.isArray(data.slots) ? data.slots : [])
    } catch {
      /* keep existing slots */
    }
  }

  // ---- Booked / thank-you ----
  if (step === 'booked') {
    return (
      <div ref={topRef} className="scroll-mt-28 rounded-2xl border border-primary/30 bg-card p-8 text-center sm:p-10">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
          <Check className="h-6 w-6 text-primary" aria-hidden="true" />
        </div>
        {booked ? (
          <>
            <h2 className="font-display text-2xl font-medium tracking-tight">Your demo is booked.</h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
              {formatDateHeading(localDateKey(booked.start, booked.timezone), booked.timezone)},{' '}
              {formatTime(booked.start, booked.timezone)}–{formatTime(booked.end, booked.timezone)}{' '}
              ({tzLabel(booked.timezone, new Date(booked.start))}).
            </p>
            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
              A calendar invite, with the Google Meet link, is on its way to your email.
              We will see you then.
            </p>
          </>
        ) : (
          <>
            <h2 className="font-display text-2xl font-medium tracking-tight">Thanks, your request is in.</h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
              A real person will reach out shortly to arrange a time that suits you.
            </p>
          </>
        )}
      </div>
    )
  }

  // ---- Slot picker ----
  if (step === 'slot') {
    return (
      <div ref={topRef} className="scroll-mt-28 space-y-5">
        <button
          type="button"
          onClick={() => {
            setStep('details')
            setError(null)
            setStatus('idle')
          }}
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Back to your details
        </button>

        <div>
          <h2 className="font-display text-xl font-medium tracking-tight">Pick a time</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Times are shown in your timezone: {tzLabel(tz, new Date())}. A quick 15-minute walkthrough.
          </p>
        </div>

        {availableDates.length === 0 ? (
          <p className="rounded-lg border border-border bg-muted/30 px-4 py-6 text-center text-sm text-muted-foreground">
            {slotsError ?? 'No open times in the next few weeks.'}{' '}
            Please email <a className="font-medium text-primary underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will find a time.
          </p>
        ) : (
          <>
            {/* Date selector: a wrapping grid (no horizontal scrolling), capped
                with a "show more" toggle so it stays compact. */}
            <div>
              <p className="mb-2 text-sm font-medium text-foreground/80">Choose a day</p>
              <div className="grid grid-cols-3 gap-2">
                {(showAllDates ? availableDates : availableDates.slice(0, DATE_LIMIT)).map((dateKey) => {
                  const active = dateKey === selectedDate
                  const chip = formatDateChip(dateKey, tz)
                  return (
                    <button
                      key={dateKey}
                      type="button"
                      onClick={() => {
                        setSelectedDate(dateKey)
                        setSelectedSlot(null)
                      }}
                      className={`flex flex-col items-center rounded-lg border px-2 py-2 text-center leading-tight transition-colors ${
                        active
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-card text-foreground/80 hover:border-primary/40'
                      }`}
                    >
                      <span className="text-xs uppercase tracking-wide text-muted-foreground">{chip.weekday}</span>
                      <span className="text-sm font-semibold">{chip.date}</span>
                    </button>
                  )
                })}
              </div>
              {availableDates.length > DATE_LIMIT ? (
                <button
                  type="button"
                  onClick={() => setShowAllDates((v) => !v)}
                  className="mt-2 text-sm font-medium text-primary hover:underline"
                >
                  {showAllDates ? 'Show fewer days' : `Show more days (${availableDates.length - DATE_LIMIT})`}
                </button>
              ) : null}
            </div>

            {/* Time slots for the selected date */}
            {selectedDate ? (
              <div>
                <p className="mb-2 text-sm font-medium text-foreground/80">
                  Times on {formatDateHeading(selectedDate, tz)}
                </p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {(slotsByDate.get(selectedDate) ?? []).map((slot) => {
                    const active = selectedSlot?.start === slot.start
                    return (
                      <button
                        key={slot.start}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`rounded-lg border px-2 py-2.5 text-sm font-medium tabular-nums transition-colors ${
                          active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-card text-foreground/85 hover:border-primary/50'
                        }`}
                      >
                        {formatTime(slot.start, tz)}
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : null}
          </>
        )}

        {status === 'error' && error ? (
          <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-base text-destructive">
            {error}
          </p>
        ) : null}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
          <Button
            type="button"
            size="lg"
            onClick={confirmBooking}
            disabled={status === 'submitting' || !selectedSlot}
            className="min-h-12 whitespace-normal bg-primary px-6 text-base hover:bg-primary/90 disabled:opacity-60"
          >
            {status === 'submitting'
              ? 'Booking…'
              : selectedSlot
                ? `Confirm ${formatTime(selectedSlot.start, tz)}`
                : 'Pick a time to confirm'}
          </Button>
          <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            Invite sent to both of us · 15 min · Google Meet included
          </p>
        </div>
      </div>
    )
  }

  // ---- Details step ----
  return (
    <form onSubmit={onDetailsContinue} noValidate className="space-y-4 sm:space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <label htmlFor="contactName" className={labelClass}>Your name <span className="text-primary">*</span></label>
          <input id="contactName" name="contactName" type="text" required maxLength={100} autoComplete="name" className={fieldClass} placeholder="Your full name" value={details.contactName} onChange={(e) => setField('contactName', e.target.value)} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>WhatsApp number <span className="text-primary">*</span></label>
          <input id="phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" className={fieldClass} placeholder="e.g. +63 917 123 4567" value={details.phone} onChange={(e) => setField('phone', e.target.value)} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email <span className="text-primary">*</span></label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={fieldClass} placeholder="you@example.com" value={details.email} onChange={(e) => setField('email', e.target.value)} />
        </div>
        <div>
          <label htmlFor="propertyType" className={labelClass}>What are you running? <span className="text-primary">*</span></label>
          <div className="relative">
            <select id="propertyType" name="propertyType" required value={details.propertyType} onChange={(e) => setField('propertyType', e.target.value)} className={selectClass}>
              <option value="" disabled>Select one</option>
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Honeypot: hidden and off-screen, must stay empty. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden">
        <label htmlFor="contactRef2">Do not fill this in</label>
        <input id="contactRef2" name="contactRef2" type="text" tabIndex={-1} autoComplete="off" value={details.contactRef2} onChange={(e) => setField('contactRef2', e.target.value)} />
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
          {status === 'submitting'
            ? 'Sending…'
            : configured === false
              ? 'Request my demo'
              : 'Continue to pick a time'}
        </Button>
        <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
          {configured === false ? 'No card required · we will follow up' : 'No card required · 15 min'}
        </p>
      </div>
    </form>
  )
}
