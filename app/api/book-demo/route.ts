/**
 * POST /api/book-demo
 *
 * Books a demo slot: validates the chosen slot against live availability,
 * creates a Google Calendar event with both parties as attendees (Google emails
 * the invites via sendUpdates=all) and a Google Meet link, then best-effort
 * forwards the lead to the main app's CRM endpoint.
 *
 * Replaces the old flow that POSTed to app.yourpulse.io and then sent the
 * visitor off to an external Google booking page.
 */

import { PROPERTY_TYPES, slotsForHostDate, hostDateKey } from '@/lib/booking'
import {
  BookingConfigError,
  createDemoEvent,
  getBusyIntervals,
  getGoogleConfig,
  overlaps,
} from '@/lib/google-calendar'
import { APP_ORIGIN, CONTACT_EMAIL } from '@/lib/site'

export const dynamic = 'force-dynamic'

const ROLES = ['Owner', 'Manager', 'Employee', 'Other']
const ADD_MEET = true // matches the "Yes, add Google Meet" decision

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function bad(error: string, status = 400) {
  return Response.json({ success: false, error }, { status, headers: { 'cache-control': 'no-store' } })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return bad('Invalid request.')
  }

  const str = (k: string) => String(body[k] ?? '').trim()

  // Honeypot: real users never fill this.
  if (str('contactRef2')) return Response.json({ success: true }, { headers: { 'cache-control': 'no-store' } })

  const contactName = str('contactName')
  const businessName = str('businessName')
  const propertyType = str('propertyType')
  const role = str('role')
  const city = str('city')
  const phone = str('phone')
  const email = str('email')
  const propertyCount = str('propertyCount')
  const message = str('message')
  const timezone = str('timezone')
  const slotStart = str('slotStart')
  const slotEnd = str('slotEnd')

  // Lean form: only name, WhatsApp, email and property type are required.
  // businessName / role / city / propertyCount / message are optional extras.
  if (!contactName) return bad('Please tell us your name.')
  if (!email || !EMAIL_RE.test(email)) return bad('Please add a valid email for the calendar invite.')
  if (!phone) return bad('Please add a phone or WhatsApp number.')
  if (!(PROPERTY_TYPES as readonly string[]).includes(propertyType)) return bad('Please choose what you are running.')
  if (role && !ROLES.includes(role)) return bad('Please choose a valid role.')
  if (!slotStart || !slotEnd) return bad('Please pick a time for your demo.')

  const start = new Date(slotStart)
  const end = new Date(slotEnd)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
    return bad('That time is not valid. Please pick another slot.')
  }

  let cfg
  try {
    cfg = getGoogleConfig()
  } catch (e) {
    if (e instanceof BookingConfigError) {
      return bad('Online booking is being set up. Please email us and we will arrange a time.', 503)
    }
    return bad('Something went wrong. Please try again.', 500)
  }

  try {
    // 1. The slot must be a real generated slot for its host-timezone date.
    const dateKey = hostDateKey(start, cfg.hostTimeZone)
    const valid = slotsForHostDate(dateKey, { timeZone: cfg.hostTimeZone }).some(
      (s) => s.start === start.toISOString() && s.end === end.toISOString(),
    )
    if (!valid) return bad('That time is no longer available. Please pick another slot.', 409)

    // 2. It must still be free right now (guards against a race / double-book).
    const busy = await getBusyIntervals(cfg, start.toISOString(), end.toISOString())
    if (busy.some((b) => overlaps(start.toISOString(), end.toISOString(), b.start, b.end))) {
      return bad('That time was just taken. Please pick another slot.', 409)
    }

    // 3. Create the event; Google sends invites to both parties.
    const who = businessName
      ? `${contactName}${role ? ` (${role})` : ''} from ${businessName}`
      : `${contactName}${role ? ` (${role})` : ''}`
    const descriptionLines = [
      `PulseHub demo with ${who}.`,
      propertyType ? `Running: ${propertyType}` : '',
      propertyCount ? `Properties: ${propertyCount}` : '',
      city ? `Location: ${city}` : '',
      `Phone/WhatsApp: ${phone}`,
      timezone ? `Booked in timezone: ${timezone}` : '',
      message ? `\nNotes: ${message}` : '',
    ].filter(Boolean)

    const created = await createDemoEvent(cfg, {
      startIso: start.toISOString(),
      endIso: end.toISOString(),
      attendeeEmail: email,
      attendeeName: contactName,
      summary: `PulseHub demo · ${businessName || contactName}`,
      description: descriptionLines.join('\n'),
      addMeet: ADD_MEET,
    })

    // 4. Best-effort: forward the lead to the main app's CRM. Never block the booking.
    void forwardLeadToCrm({
      contactName,
      businessName,
      propertyType,
      role,
      city,
      phone,
      email,
      propertyCount,
      message,
      timezone,
      bookedStart: start.toISOString(),
    })

    return Response.json(
      {
        success: true,
        start: start.toISOString(),
        end: end.toISOString(),
        meetLink: created.meetLink,
        htmlLink: created.htmlLink,
      },
      { headers: { 'cache-control': 'no-store' } },
    )
  } catch {
    return bad(`Could not book that time. Please try again, or email ${CONTACT_EMAIL}.`, 502)
  }
}

async function forwardLeadToCrm(payload: Record<string, unknown>): Promise<void> {
  try {
    await fetch(`${APP_ORIGIN}/api/book-demo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, source: 'website-booking' }),
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })
  } catch {
    // CRM forwarding is non-critical; the calendar booking already succeeded.
  }
}
