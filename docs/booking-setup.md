# On-site demo scheduler setup

The `/book-demo` page books demos directly on our site: the visitor fills in
their details, picks a 30-minute slot shown in their own timezone, and on confirm
we create a Google Calendar event that invites both parties (Google emails the
invites) with a Google Meet link. No one leaves the site, and there is no
external Google booking page.

This needs one set of Google credentials. The code reads them from environment
variables and works the moment they are set; until then the page quietly falls
back to a plain enquiry form.

## What you set

| Variable | What it is |
| --- | --- |
| `GOOGLE_OAUTH_CLIENT_ID` | OAuth client ID from Google Cloud |
| `GOOGLE_OAUTH_CLIENT_SECRET` | OAuth client secret |
| `GOOGLE_OAUTH_REFRESH_TOKEN` | Long-lived refresh token for the calendar owner |
| `GOOGLE_CALENDAR_ID` | The calendar to book on: the owner's email (e.g. `musab.khan@yourpulse.io`) or `primary` |
| `BOOKING_HOST_TIMEZONE` | Optional. Host working-hours timezone (default `Europe/London`) |

Set these in `.env.local` for local dev, and in Vercel (Project, Settings,
Environment Variables) for production, then redeploy.

## Step 1: enable the API and create an OAuth client

1. Go to the [Google Cloud Console](https://console.cloud.google.com/), pick or
   create a project.
2. APIs and Services, Library: enable **Google Calendar API**.
3. APIs and Services, OAuth consent screen:
   - Choose **Internal** (since yourpulse.io is a Google Workspace domain). This
     matters: Internal avoids verification and, crucially, the refresh token does
     not expire. (An External app left in "Testing" expires refresh tokens after
     7 days.)
   - Add the scope `https://www.googleapis.com/auth/calendar`.
4. APIs and Services, Credentials, Create credentials, OAuth client ID:
   - Application type: **Web application**.
   - Authorized redirect URIs: add `https://developers.google.com/oauthplayground`.
   - Save, then copy the **Client ID** and **Client secret**.

## Step 2: get the refresh token

1. Open the [OAuth 2.0 Playground](https://developers.google.com/oauthplayground).
2. Top-right gear icon: tick **Use your own OAuth credentials**, paste the Client
   ID and Client secret.
3. Step 1 (left panel): in "Input your own scopes" enter
   `https://www.googleapis.com/auth/calendar`, click **Authorize APIs**.
4. Sign in as the **calendar owner** (the account whose calendar the demos go on)
   and allow access.
5. Step 2: click **Exchange authorization code for tokens**. Copy the
   **Refresh token** value.

## Step 3: set the variables

```
GOOGLE_OAUTH_CLIENT_ID=...apps.googleusercontent.com
GOOGLE_OAUTH_CLIENT_SECRET=...
GOOGLE_OAUTH_REFRESH_TOKEN=1//...
GOOGLE_CALENDAR_ID=musab.khan@yourpulse.io
BOOKING_HOST_TIMEZONE=Europe/London
```

Add them to `.env.local` and to Vercel, then redeploy. Visit `/book-demo`: you
should see the live time picker after filling in the details.

## Changing availability

Working hours, days, slot length and booking window are plain constants in
`lib/booking.ts`:

- `WORK_DAYS`, `WORK_START_HOUR`, `WORK_END_HOUR`: the host working window.
- `SLOT_MINUTES`: slot length (30).
- `MIN_LEAD_MINUTES`: earliest a slot can be booked from now (2 hours).
- `BOOKING_HORIZON_DAYS`: how far ahead bookings are offered (21 days).

Slots are generated in the host timezone and shown to each visitor in their own
timezone, with a timezone selector. Slots already busy on the host calendar are
removed automatically (free/busy check), and the slot is re-checked at confirm
time to avoid double-booking.

## How it fits together

- `lib/booking.ts`: timezone-safe slot generation (no secrets, shared).
- `lib/google-calendar.ts`: server-only Google client (token refresh, free/busy,
  event creation).
- `app/api/book-demo/slots/route.ts`: `GET` available slots.
- `app/api/book-demo/route.ts`: `POST` a booking (validates, creates the event,
  forwards the lead to the app CRM best-effort).
- `components/book-demo-form.tsx`: the details form and inline slot picker.
