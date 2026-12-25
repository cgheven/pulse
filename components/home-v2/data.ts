/**
 * Static design data for the v2 homepage, ported verbatim from the design-tool mockup
 * (Website_Redesign/v2/Home.dc.html). The SVG path strings, palette and content tables are
 * the design's precise values and are replicated faithfully; only the app screenshots are
 * repointed to the real files in /public and the logo/links come from our own constants.
 *
 * Pure data + helpers (no JSX, no state) so the interactive component stays readable.
 */

/** Palette (matches the mockup's inline tokens). */
export const C = {
  N: '#0b1f4b', // navy ink
  W: '#ffffff',
  R: '#e4572e', // roof red
  Y: '#ffd566', // soft yellow (paid / lit)
  G: '#12804a', // whatsapp green
  O: '#ff7a4d', // orange (due)
  D: '#22345f', // deep blue (free / dim)
  L: '#9dbcf0', // light blue (night outline)
  sky: '#bfe0ff',
  skyDeep: '#a9d2f8',
  accent: '#1d4ed8',
  cta: '#ffbe1a', // primary CTA yellow
  mist: '#eef4fb', // pale section bg
  greenPale: '#dcf3e2',
  greenMid: '#b9ecc7',
  greenSent: '#d5f7dc',
  muted: '#46557c',
  muted2: '#35507a',
  onNavy: '#d3e3fb',
} as const

export type PathSpec = { d: string; f: string; k: string; w: number }

/** sh(d, fill?, stroke?, width?) -> a path spec with the mockup's defaults. */
export const sh = (d: string, f?: string, k?: string, w?: number): PathSpec => ({
  d,
  f: f || 'none',
  k: k || 'none',
  w: w || 0,
})

const { N, W, R, Y, G, L } = C

const TANK = sh('M70 14h64v24H70ZM80 38h6v12h-6ZM118 38h6v12h-6Z', N)

/** Roof + rooftop decoration per property type. */
export const ROOFS: Record<string, PathSpec[]> = {
  '': [sh('M352 4h26v36h-26Z', N), sh('M0 64 60 14h380l60 50Z', R)],
  HMO: [sh('M112 6h24v48h-24ZM364 6h24v48h-24Z', N), sh('M0 64 84 8l83 56 83-56 83 56 83-56 84 56Z', R)],
  'Co-living': [
    sh('M330 50V16', '', N, 5),
    sh('M280 22a50 20 0 0 1 100 0Z', '#ffbe1a'),
    sh('M60 50a18 22 0 0 1 36 0ZM100 50a22 30 0 0 1 44 0ZM420 50a18 24 0 0 1 36 0Z', G),
    sh('M0 50h500v14H0Z', R),
  ],
  Hostel: [TANK, sh('M410 50V8M410 12h34M410 22h24', '', N, 5), sh('M0 48h500v16H0Z', R)],
  PG: [
    TANK,
    sh('M190 50V8M430 50V8M190 12q120 10 240 0', '', N, 4),
    sh('M214 15h30l7 9-8 3v13h-28V27l-8-3Z', '#ffbe1a'),
    sh('M276 17h26v24h-26Z', W),
    sh('M334 16h30l7 9-8 3v13h-28V28l-8-3Z', G),
    sh('M0 48h500v16H0Z', R),
  ],
  Guesthouse: [
    sh('M70 34V2h34l-9 8 9 8H74', '#ffbe1a', N, 3),
    sh('M0 64 44 32h412l44 32Z', R),
    sh('M170 48 250 0l80 48v16H170Z', '#c7431d'),
    sh('M236 38a14 14 0 1 0 28 0 14 14 0 1 0-28 0Z', Y),
  ],
}

/** Tiny window-art motifs drawn inside each room cell. */
export const ART: Record<string, PathSpec[]> = {
  lamp: [sh('M40 0v18', '', N, 2.5), sh('M28 32a12 14 0 0 1 24 0Z', W, N, 2.5)],
  plant: [sh('M30 72V60h20v12ZM40 60c-2-14-14-14-16-22 12 0 16 8 16 14 0-10 4-18 14-20 0 12-8 18-14 28Z', N)],
  person: [sh('M30 38a10 10 0 1 0 20 0 10 10 0 1 0-20 0ZM20 72c0-14 8-21 20-21s20 7 20 21Z', N)],
  bunk: [sh('M12 18v54M68 18v54M12 40h56M12 64h56', '', N, 4), sh('M18 30h16v8H18ZM18 54h16v8H18Z', W)],
  due: [sh('M24 14h32v46l-5-4-6 4-5-4-5 4-6-4-5 4Z', W), sh('M31 26h18M31 34h18M31 42h10', '', N, 3)],
  free: [sh('M16 64V40M16 56h48v8M64 56v-6a6 6 0 0 0-6-6H32v12', '', L, 4)],
  freebunk: [sh('M12 18v54M68 18v54M12 40h56M12 64h56', '', L, 4)],
  sent: [sh('M50 4h26v24H50Z', G), sh('m56 16 5 5 9-10', '', W, 3.5)],
  visit: [sh('M46 4h30v24H46Z', Y), sh('m54 16 5 5 9-10', '', N, 3.5)],
}

export type PropertyType = '' | 'HMO' | 'Co-living' | 'Hostel' | 'PG' | 'Guesthouse'

export const TYPES: Record<PropertyType, { sub: string; on: string[]; many: string }> = {
  '': {
    sub: 'See every room, every payment and every enquiry on your phone. AI answers new guests day and night.',
    on: [],
    many: '',
  },
  HMO: {
    sub: 'Tenants, rent, bills and repairs for every house, on your phone. AI answers new tenants day and night.',
    on: ['rent', 'meters', 'team'],
    many: 'HMO owners',
  },
  'Co-living': {
    sub: 'Members, rent, bills and move-ins on your phone. AI answers new members day and night.',
    on: ['people', 'rent', 'meters'],
    many: 'Co-living owners',
  },
  Hostel: {
    sub: 'Beds, fees, meals and attendance on your phone. AI answers new residents day and night.',
    on: ['rooms', 'rent', 'meals'],
    many: 'Hostel owners',
  },
  PG: {
    sub: 'Beds, rent, deposits and food on your phone. AI answers new residents day and night.',
    on: ['rooms', 'rent', 'meals'],
    many: 'PG owners',
  },
  Guesthouse: {
    sub: 'Rooms, nightly stays, payments and staff on your phone. AI answers new guests day and night.',
    on: ['rooms', 'desk', 'money'],
    many: 'Guesthouse owners',
  },
}

const BASE = ['lamp', 'free', 'due', 'lamp', 'plant', 'person', 'lamp', 'plant', 'person', 'free', 'plant', 'person', 'lamp', 'free', 'due']
export const raw = (i: number): string =>
  i < 15 ? BASE[i] : i % 9 === 7 ? 'due' : i % 11 === 9 ? 'free' : ['lamp', 'person', 'plant'][i % 3]

/** Screenshots repointed to the real app screens copied into /public/screenshots/home-v2. */
export type RoomKey = 'rooms' | 'people' | 'rent' | 'money' | 'meters' | 'meals' | 'desk' | 'team'
export const INFO: Record<RoomKey, { title: string; items: string[]; a?: string; altA?: string; b?: string; altB?: string }> = {
  rooms: {
    title: 'Every bed, full or free',
    items: ['Live list of free and full beds', 'Filter by room or floor', 'Hostel mode, or guesthouse mode for nightly stays'],
    a: '/screenshots/home-v2/room-residents.png',
    altA: 'PulseHub app screen showing the residents of one room',
  },
  people: {
    title: 'Everyone who lives with you',
    items: [
      'Share a link and they apply themselves',
      'Waiting list, notice and check-out',
      'Their own login for bills, complaints, leave and WiFi',
      'Bring your current list from Excel',
    ],
    a: '/screenshots/home-v2/residents-waiting.png',
    altA: 'PulseHub app screen showing residents, the waiting list and free beds',
  },
  rent: {
    title: 'Who paid, and who has not',
    items: ['Monthly bills made for you', 'Part-payments, deposits and late fees', 'Remind or record in one tap', 'Receipts go to their WhatsApp'],
    a: '/screenshots/home-v2/rent-list.png',
    altA: 'PulseHub app screen showing the rent list with Remind and Pay buttons',
    b: '/screenshots/home-v2/payment-receipt.png',
    altB: 'PulseHub app screen showing a payment receipt',
  },
  money: {
    title: 'What you really earned',
    items: ['Expenses and petty cash', 'Staff salaries and advances', 'Cash book for bank, cash and wallet', 'Profit for each property, and for all together'],
  },
  meters: {
    title: 'Bills that nobody argues about',
    items: ['Enter the meter reading, see each share', 'Electricity, water and AC', 'Complaints and repairs in one list'],
    a: '/screenshots/home-v2/utility-split.png',
    altA: 'PulseHub app screen showing one electricity bill split between two people',
  },
  meals: {
    title: 'Meals, visitors and late returns',
    items: ['Meal menu that residents can see', 'Visitor log at the door', 'Fingerprint attendance, with an alert when someone is late'],
  },
  desk: {
    title: 'A front desk for short stays',
    items: ['Guesthouse mode for nightly stays', 'Check guests in and out', 'Use it next to monthly rooms'],
  },
  team: {
    title: 'Managers see only what you allow',
    items: ['Different access for each manager and property', 'A record of who changed what'],
  },
}

/** Multi-language enquiry demo for the "answers while you sleep" card. */
export const TALK: Record<string, { code: string; dir: 'ltr' | 'rtl'; label: string; q: (bunks: boolean) => string; a: (night: boolean, bunks: boolean) => string }> = {
  en: {
    code: 'en',
    dir: 'ltr',
    label: 'English',
    q: (b) => 'Hi, do you have a ' + (b ? 'bed' : 'room') + ' free? How much is it?',
    a: (n, b) =>
      'Hello! Yes, a ' + (b ? 'bed' : 'single room') + ' is free. It is ' + (n ? '$40 a night' : '$250 a month') + '. Here are the photos. What is your name?',
  },
  ur: {
    code: 'ur',
    dir: 'rtl',
    label: 'اردو',
    q: (b) => 'السلام علیکم، کیا کوئی ' + (b ? 'بیڈ' : 'کمرہ') + ' خالی ہے؟ کرایہ کتنا ہے؟',
    a: (n, b) =>
      'وعلیکم السلام! جی ہاں، ایک ' +
      (b ? 'بیڈ' : 'سنگل کمرہ') +
      ' خالی ہے۔ کرایہ ' +
      (n ? '40 ڈالر فی رات' : '250 ڈالر ماہانہ') +
      ' ہے۔ یہ تصاویر دیکھیں۔ آپ کا نام کیا ہے؟',
  },
  ru: {
    code: 'ur-Latn',
    dir: 'ltr',
    label: 'Roman Urdu',
    q: (b) => 'Assalam o alaikum, koi ' + (b ? 'bed' : 'kamra') + ' khali hai? Kiraya kitna hai?',
    a: (n, b) =>
      'Walaikum assalam! Ji haan, aik ' +
      (b ? 'bed' : 'single kamra') +
      ' khali hai. Kiraya ' +
      (n ? '40 dollar fi raat' : '250 dollar mahana') +
      ' hai. Yeh tasveerein dekhein. Aap ka naam kya hai?',
  },
  fil: {
    code: 'fil',
    dir: 'ltr',
    label: 'Filipino',
    q: (b) => 'Hi po, may bakante po ba kayong ' + (b ? 'kama' : 'kwarto') + '? Magkano po?',
    a: (n, b) =>
      'Hello po! Oo, may bakanteng ' +
      (b ? 'kama' : 'single room') +
      '. ' +
      (n ? '$40 kada gabi' : '$250 kada buwan') +
      '. Narito ang mga litrato. Ano po ang pangalan ninyo?',
  },
  ceb: {
    code: 'ceb',
    dir: 'ltr',
    label: 'Cebuano',
    q: (b) => 'Hi, naa pa ba moy bakante nga ' + (b ? 'higdaanan' : 'kwarto') + '? Pila man?',
    a: (n, b) =>
      'Hello! Oo, naa pay bakante nga ' +
      (b ? 'higdaanan' : 'single room') +
      '. ' +
      (n ? '$40 kada gabii' : '$250 kada bulan') +
      '. Ania ang mga litrato. Unsa imong ngalan?',
  },
}

/** The "one building, one day" timeline. */
export const HOURS: { time: string; what: string; no: string; yes: string }[] = [
  { time: '2 am', what: 'A new enquiry', no: 'You are asleep. They message someone else.', yes: 'AI replies with rooms, prices and photos, and saves their name.' },
  { time: '9 am', what: 'Rent day', no: 'You scroll through chats to find who paid.', yes: 'One look shows who paid and who has not. Reminders are already sent.' },
  { time: '4 pm', what: 'The electricity bill', no: 'You split it by hand and someone argues.', yes: 'Enter the meter reading. Each share is worked out.' },
  { time: '10 pm', what: 'The accounts', no: 'You open a spreadsheet and guess the profit.', yes: 'Your profit is there, for each property and for all together.' },
]

/** The five owner FAQs (kept in step with the FAQPage JSON-LD in app/page.tsx). */
export const HOME_V2_FAQS: { question: string; answer: string }[] = [
  {
    question: "I'm not good with computers. Can I use it?",
    answer: 'Yes. If you can send a WhatsApp message, you can set up and run PulseHub from your phone.',
  },
  {
    question: 'I already have a spreadsheet. Can I bring it?',
    answer: 'Yes. You can import residents from Excel, or book a free 15-minute call and we will help you move.',
  },
  {
    question: 'Does PulseHub take the rent for me?',
    answer: 'No. Residents pay you the way they do now. PulseHub sends the reminders, records each payment and sends the receipt.',
  },
  {
    question: 'Can I keep my own WhatsApp number?',
    answer: 'Yes. AI replies, rent reminders and receipts can all go from your number.',
  },
  {
    question: 'What if a guest wants to talk to a person?',
    answer: 'The AI hands them to your team, with their details saved in one list.',
  },
]

export const usd = (v: number) => '$' + v.toLocaleString('en-US')
