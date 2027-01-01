/**
 * GET /api/book-demo/slots
 *
 * Returns the available demo slots as absolute UTC instants. The client renders
 * them in the visitor's own timezone and groups them by local date, so the
 * picker is timezone/country aware. Slots already busy on the host calendar are
 * removed via a single free/busy query over the whole window.
 *
 * Response: { configured: boolean, slots: { start, end }[] }
 *   configured=false means Google env vars are not set yet; the UI falls back to
 *   the enquiry form without the live picker.
 */

import {
  BOOKING_HORIZON_DAYS,
  bookableDateKeys,
  slotsForHostDate,
  type Slot,
} from '@/lib/booking'
import { getBusyIntervals, getGoogleConfig, isBookingConfigured, overlaps } from '@/lib/google-calendar'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!isBookingConfigured()) {
    return Response.json(
      { configured: false, slots: [] },
      { headers: { 'cache-control': 'no-store' } },
    )
  }

  try {
    const cfg = getGoogleConfig()
    const now = new Date()

    // All candidate slots across the bookable window.
    const candidates: Slot[] = bookableDateKeys({ timeZone: cfg.hostTimeZone, now }).flatMap(
      (dateKey) => slotsForHostDate(dateKey, { timeZone: cfg.hostTimeZone, now }),
    )

    if (candidates.length === 0) {
      return Response.json({ configured: true, slots: [] }, { headers: { 'cache-control': 'no-store' } })
    }

    const timeMin = candidates[0].start
    const timeMax = new Date(now.getTime() + (BOOKING_HORIZON_DAYS + 1) * 24 * 60 * 60_000).toISOString()
    const busy = await getBusyIntervals(cfg, timeMin, timeMax)

    const available = candidates.filter(
      (slot) => !busy.some((b) => overlaps(slot.start, slot.end, b.start, b.end)),
    )

    return Response.json(
      { configured: true, slots: available },
      { headers: { 'cache-control': 'no-store' } },
    )
  } catch {
    // Never leak internals; the client shows a retry/fallback message.
    return Response.json(
      { configured: true, slots: [], error: 'Could not load available times right now.' },
      { status: 502, headers: { 'cache-control': 'no-store' } },
    )
  }
}
