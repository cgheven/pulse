/**
 * Shared, secret-free booking configuration and timezone math for the on-site
 * demo scheduler. Imported by both the client slot-picker and the server API
 * routes, so it must never touch process.env secrets or Node-only APIs.
 *
 * Availability is defined in the HOST's timezone (the sales team's working
 * hours). Slots are generated as absolute UTC instants, then the client renders
 * them in the visitor's own timezone, so the booking is country/timezone aware:
 * a UK visitor and a US visitor pick the same real moment, each shown in their
 * local time.
 */

export const SLOT_MINUTES = 15

/**
 * Accommodation types offered in the booking form. Shared by the client picker
 * and the server-side validation so the two lists can never drift apart.
 */
export const PROPERTY_TYPES = ['Hostel', 'Dormitory', 'PG', 'Guesthouse', 'HMO', 'Other'] as const

/**
 * Host availability window, in the host timezone. Editable here (or override the
 * timezone per-deploy with BOOKING_HOST_TIMEZONE on the server, read in the API
 * route and passed through). Days: 0 = Sunday ... 6 = Saturday.
 */
export const HOST_TIMEZONE = 'Europe/London'
export const WORK_DAYS = [1, 2, 3, 4, 5] // Mon–Fri
export const WORK_START_HOUR = 9 // 09:00 host local
export const WORK_END_HOUR = 17 // 17:00 host local (last slot starts 16:45)

/** Booking window: earliest notice and how far ahead visitors can book. */
export const MIN_LEAD_MINUTES = 120 // no slots sooner than 2 hours from now
export const BOOKING_HORIZON_DAYS = 21 // bookable up to 3 weeks out

export type Slot = {
  /** Absolute start instant, ISO-8601 UTC (e.g. 2027-01-05T09:00:00.000Z). */
  start: string
  /** Absolute end instant, ISO-8601 UTC. */
  end: string
}

/**
 * Offset of `timeZone` from UTC at a given instant, in milliseconds
 * (positive = ahead of UTC). Uses Intl, so it respects DST automatically.
 */
function tzOffsetMs(timeZone: string, at: Date): number {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  const parts = dtf.formatToParts(at)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  // What the wall clock reads in `timeZone`, interpreted as if it were UTC.
  const asUtc = Date.UTC(
    get('year'),
    get('month') - 1,
    get('day'),
    get('hour'),
    get('minute'),
    get('second'),
  )
  return asUtc - at.getTime()
}

/**
 * Convert a wall-clock time in `timeZone` to the correct absolute UTC instant.
 * Two-pass to stay correct across DST transitions.
 */
export function zonedWallTimeToUtc(
  year: number,
  month: number, // 1-12
  day: number,
  hour: number,
  minute: number,
  timeZone: string,
): Date {
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute)
  const offset1 = tzOffsetMs(timeZone, new Date(utcGuess))
  const adjusted = new Date(utcGuess - offset1)
  const offset2 = tzOffsetMs(timeZone, adjusted)
  // If the first guess landed on the wrong side of a DST change, correct once more.
  return offset1 === offset2 ? adjusted : new Date(utcGuess - offset2)
}

/** The host-timezone calendar date (YYYY-MM-DD) that an instant falls on. */
export function hostDateKey(at: Date, timeZone: string = HOST_TIMEZONE): string {
  const dtf = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
  return dtf.format(at) // en-CA gives YYYY-MM-DD
}

/** Day-of-week (0-6) for a host-timezone date string YYYY-MM-DD. */
function weekdayOf(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number)
  // Noon UTC avoids any date rollover from small offsets.
  return new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay()
}

/** Is this host-timezone date a working day? */
export function isWorkDay(dateKey: string): boolean {
  return WORK_DAYS.includes(weekdayOf(dateKey))
}

/**
 * All candidate slots for a host-timezone date (YYYY-MM-DD), before calendar
 * conflict-checking. Returns [] for non-working days. `now` lets callers filter
 * out slots inside the lead-time window; pass the current time.
 */
export function slotsForHostDate(
  dateKey: string,
  opts: { timeZone?: string; now?: Date } = {},
): Slot[] {
  const timeZone = opts.timeZone ?? HOST_TIMEZONE
  const now = opts.now ?? new Date()
  if (!isWorkDay(dateKey)) return []

  const [year, month, day] = dateKey.split('-').map(Number)
  const minStart = new Date(now.getTime() + MIN_LEAD_MINUTES * 60_000)
  const slots: Slot[] = []

  for (let h = WORK_START_HOUR; h < WORK_END_HOUR; h++) {
    for (let min = 0; min < 60; min += SLOT_MINUTES) {
      const start = zonedWallTimeToUtc(year, month, day, h, min, timeZone)
      const end = new Date(start.getTime() + SLOT_MINUTES * 60_000)
      if (start.getTime() < minStart.getTime()) continue
      slots.push({ start: start.toISOString(), end: end.toISOString() })
    }
  }
  return slots
}

/**
 * The list of host-timezone dates (YYYY-MM-DD) that are bookable: working days
 * from tomorrow through the horizon. The client fetches slots per date.
 */
export function bookableDateKeys(opts: { timeZone?: string; now?: Date } = {}): string[] {
  const timeZone = opts.timeZone ?? HOST_TIMEZONE
  const now = opts.now ?? new Date()
  const keys: string[] = []
  for (let i = 1; i <= BOOKING_HORIZON_DAYS; i++) {
    const at = new Date(now.getTime() + i * 24 * 60 * 60_000)
    const key = hostDateKey(at, timeZone)
    if (isWorkDay(key) && !keys.includes(key)) keys.push(key)
  }
  return keys
}
