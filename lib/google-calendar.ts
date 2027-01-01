/**
 * Server-only Google Calendar client for the on-site demo scheduler.
 *
 * Uses an OAuth2 refresh token for the calendar owner (no heavy SDK): it trades
 * the refresh token for a short-lived access token, then calls the Calendar REST
 * API directly with fetch. Keeps bundle/cold-start lean on Vercel.
 *
 * Required environment variables (see docs/booking-setup.md):
 *   GOOGLE_OAUTH_CLIENT_ID
 *   GOOGLE_OAUTH_CLIENT_SECRET
 *   GOOGLE_OAUTH_REFRESH_TOKEN
 *   GOOGLE_CALENDAR_ID          (e.g. the owner's email, or "primary")
 * Optional:
 *   BOOKING_HOST_TIMEZONE       (defaults to HOST_TIMEZONE from lib/booking)
 *
 * This module must only be imported from server code (route handlers). It reads
 * secrets and calls Google; never import it into a client component.
 */

import { HOST_TIMEZONE } from '@/lib/booking'

const TOKEN_URL = 'https://oauth2.googleapis.com/token'
const CAL_BASE = 'https://www.googleapis.com/calendar/v3'

export class BookingConfigError extends Error {}
export class CalendarApiError extends Error {}

type GoogleConfig = {
  clientId: string
  clientSecret: string
  refreshToken: string
  calendarId: string
  hostTimeZone: string
}

/** Read and validate the Google config from env. Throws BookingConfigError if unset. */
export function getGoogleConfig(): GoogleConfig {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET
  const refreshToken = process.env.GOOGLE_OAUTH_REFRESH_TOKEN
  const calendarId = process.env.GOOGLE_CALENDAR_ID
  const missing = [
    ['GOOGLE_OAUTH_CLIENT_ID', clientId],
    ['GOOGLE_OAUTH_CLIENT_SECRET', clientSecret],
    ['GOOGLE_OAUTH_REFRESH_TOKEN', refreshToken],
    ['GOOGLE_CALENDAR_ID', calendarId],
  ]
    .filter(([, v]) => !v)
    .map(([k]) => k)
  if (missing.length) {
    throw new BookingConfigError(`Missing Google Calendar env vars: ${missing.join(', ')}`)
  }
  return {
    clientId: clientId!,
    clientSecret: clientSecret!,
    refreshToken: refreshToken!,
    calendarId: calendarId!,
    hostTimeZone: process.env.BOOKING_HOST_TIMEZONE || HOST_TIMEZONE,
  }
}

/** True when all required Google env vars are present (no throw). */
export function isBookingConfigured(): boolean {
  try {
    getGoogleConfig()
    return true
  } catch {
    return false
  }
}

async function getAccessToken(cfg: GoogleConfig): Promise<string> {
  const body = new URLSearchParams({
    client_id: cfg.clientId,
    client_secret: cfg.clientSecret,
    refresh_token: cfg.refreshToken,
    grant_type: 'refresh_token',
  })
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
    cache: 'no-store',
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new CalendarApiError(`OAuth token refresh failed (${res.status}): ${text.slice(0, 300)}`)
  }
  const json = (await res.json()) as { access_token?: string }
  if (!json.access_token) throw new CalendarApiError('OAuth token refresh returned no access_token')
  return json.access_token
}

export type BusyInterval = { start: string; end: string }

/** Busy intervals on the host calendar between two ISO instants. */
export async function getBusyIntervals(
  cfg: GoogleConfig,
  timeMin: string,
  timeMax: string,
): Promise<BusyInterval[]> {
  const token = await getAccessToken(cfg)
  const res = await fetch(`${CAL_BASE}/freeBusy`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      timeMin,
      timeMax,
      timeZone: 'UTC',
      items: [{ id: cfg.calendarId }],
    }),
    cache: 'no-store',
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new CalendarApiError(`freeBusy failed (${res.status}): ${text.slice(0, 300)}`)
  }
  const json = (await res.json()) as {
    calendars?: Record<string, { busy?: BusyInterval[]; errors?: unknown[] }>
  }
  const cal = json.calendars?.[cfg.calendarId]
  if (cal?.errors?.length) {
    throw new CalendarApiError(`freeBusy calendar error: ${JSON.stringify(cal.errors).slice(0, 300)}`)
  }
  return cal?.busy ?? []
}

/** Do two [start,end) instant ranges overlap? */
export function overlaps(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return new Date(aStart) < new Date(bEnd) && new Date(bStart) < new Date(aEnd)
}

export type CreateEventInput = {
  startIso: string
  endIso: string
  attendeeEmail: string
  attendeeName: string
  summary: string
  description: string
  addMeet: boolean
}

export type CreatedEvent = {
  htmlLink: string | null
  meetLink: string | null
  eventId: string | null
}

/** Create the demo event with both parties as attendees; Google emails the invites. */
export async function createDemoEvent(
  cfg: GoogleConfig,
  input: CreateEventInput,
): Promise<CreatedEvent> {
  const token = await getAccessToken(cfg)
  const requestId = `pulsehub-demo-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`

  const event: Record<string, unknown> = {
    summary: input.summary,
    description: input.description,
    start: { dateTime: input.startIso, timeZone: 'UTC' },
    end: { dateTime: input.endIso, timeZone: 'UTC' },
    attendees: [{ email: input.attendeeEmail, displayName: input.attendeeName }],
    reminders: { useDefault: true },
  }
  if (input.addMeet) {
    event.conferenceData = {
      createRequest: {
        requestId,
        conferenceSolutionKey: { type: 'hangoutsMeet' },
      },
    }
  }

  const params = new URLSearchParams({ sendUpdates: 'all' })
  if (input.addMeet) params.set('conferenceDataVersion', '1')

  const res = await fetch(
    `${CAL_BASE}/calendars/${encodeURIComponent(cfg.calendarId)}/events?${params.toString()}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event),
      cache: 'no-store',
    },
  )
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new CalendarApiError(`event insert failed (${res.status}): ${text.slice(0, 300)}`)
  }
  const json = (await res.json()) as {
    id?: string
    htmlLink?: string
    hangoutLink?: string
    conferenceData?: { entryPoints?: { entryPointType?: string; uri?: string }[] }
  }
  const meetFromConf = json.conferenceData?.entryPoints?.find(
    (e) => e.entryPointType === 'video',
  )?.uri
  return {
    eventId: json.id ?? null,
    htmlLink: json.htmlLink ?? null,
    meetLink: json.hangoutLink ?? meetFromConf ?? null,
  }
}
