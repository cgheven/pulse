export const BLOG_BASE = '/blog'

export type BlogPost = {
  slug: string
  /** Card + browser-tab title (brand appended by the template). */
  title: string
  /** The on-page H1. */
  heading: string
  /** Meta description (about 150 to 160 chars). */
  description: string
  /** Short listing excerpt. */
  excerpt: string
  category: string
  primaryKeyword: string
  /** ISO dates. */
  datePublished: string
  dateModified: string
  readingMinutes: number
  image: {
    src: string
    width: number
    height: number
    alt: string
    /** Optional caption shown in the screenshot's browser-frame bar. */
    label?: string
  }
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'hmo-compliance-software',
    title: 'HMO Compliance Software (UK)',
    heading: 'HMO Compliance Software: Track Every Certificate and Deadline',
    description:
      'HMO compliance software for UK operators: track gas safety, EICR, EPC and fire certificate deadlines, store evidence per property, and get renewal reminders.',
    excerpt:
      'Gas safety, EICR, EPC, fire risk, licences: one slipped date is a real risk. See how to track every HMO and student-housing certificate, deadline and evidence file in one place.',
    category: 'HMO guide',
    primaryKeyword: 'HMO compliance software',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readingMinutes: 9,
    image: {
      src: '/screenshots/uk-compliance.png',
      width: 2880,
      height: 1800,
      alt: 'PulseHub Compliance screen tracking gas safety, EICR, EPC and fire certificate deadlines for a UK HMO',
      label: 'PulseHub · HMO certificate & deadline tracker',
    },
  },
  {
    slug: 'hmo-maintenance-management-software',
    title: 'HMO Maintenance Management Software',
    heading: 'HMO Maintenance and Task Management in One List',
    description:
      'HMO maintenance management software: log repairs and complaints, track each from open to resolved by room and resident, and keep every job in one list.',
    excerpt:
      'Repairs, complaints and safety deadlines get lost across messages and notebooks. Here is how to log every HMO maintenance request, track it to resolved, and keep the whole portfolio in one list.',
    category: 'HMO guide',
    primaryKeyword: 'HMO maintenance management software',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readingMinutes: 8,
    image: {
      src: '/screenshots/uk-complaints.png',
      width: 2880,
      height: 1800,
      alt: 'PulseHub Complaints screen tracking HMO maintenance requests from open to resolved by room and resident',
      label: 'PulseHub · maintenance requests & issues',
    },
  },
  {
    slug: 'backpacker-hostel-management-software',
    title: 'Backpacker Hostel Management Software',
    heading: 'Backpacker Hostel Management Software for Independent Operators',
    description:
      'Backpacker hostel management software for independent operators: manage dorm beds, bill by the night or month, and fill beds from a live listing page.',
    excerpt:
      'A backpacker hostel is a bed business with a fast front desk. Here is how to manage dorm beds, bill by the night or the month, chase payments and fill beds, and where booking sites still fit.',
    category: 'Hostel guide',
    primaryKeyword: 'backpacker hostel management software',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readingMinutes: 9,
    image: {
      src: '/screenshots/uk-dashboard.png',
      width: 2880,
      height: 1800,
      alt: 'PulseHub dashboard for a backpacker hostel showing bed occupancy, rent collected and outstanding',
      label: 'PulseHub · hostel bed occupancy & payments',
    },
  },
  {
    slug: 'dorm-management-software',
    title: 'Dorm Management Software',
    heading: 'Dorm Management Software for Private and Independent Operators',
    description:
      'Dorm management software for private operators: track beds and occupancy, bill by the bed, split shared costs, and chase arrears, without a campus system.',
    excerpt:
      'Running a private dorm, not a campus hall? Track every bed and its occupancy, bill by the bed, chase arrears automatically and let rooms online, without an enterprise campus system.',
    category: 'Accommodation guide',
    primaryKeyword: 'dorm management software',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    readingMinutes: 8,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard showing dorm occupancy, rent collected and outstanding by the bed',
      label: 'PulseHub · dorm occupancy, beds & rent',
    },
  },
  {
    slug: 'student-accommodation-occupancy-management',
    title: 'Student Accommodation Occupancy Management',
    heading: 'Student Accommodation Occupancy Management: Beating the Summer Void',
    description:
      'How independent student operators keep beds full across the academic year: see live occupancy by bed, book next year early, and cut the summer void.',
    excerpt:
      'Student occupancy is not a steady number, it is a cliff: full in term, empty over summer. Here is how to see occupancy by bed, line up next year early and shorten the void.',
    category: 'Student housing guide',
    primaryKeyword: 'student occupancy management software',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    readingMinutes: 8,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard showing live occupancy, rent collected and outstanding for a student accommodation property',
      label: 'PulseHub · live occupancy, collection & void view',
    },
  },
  {
    slug: 'lodger-management-software',
    title: 'Lodger Management Software (UK)',
    heading: 'Lodger Management Software for Live-in Landlords',
    description:
      'Lodger management software for live-in landlords: track each lodger’s room, rent, deposit and bills, send reminders and keep receipts, whether you let one spare room or several.',
    excerpt:
      'Letting a room in your own home? Track each lodger’s rent, deposit and bills, chase late payments and keep clean receipts, without a spreadsheet or a full HMO system.',
    category: 'UK guide',
    primaryKeyword: 'lodger management software',
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    readingMinutes: 6,
    image: {
      src: '/screenshots/residents.png',
      width: 3024,
      height: 1582,
      alt: 'A PulseHub residents screen showing each lodger with their room, deposit, notice period and status',
      label: 'PulseHub · lodger records, rent & deposits',
    },
  },
  {
    slug: 'rent-collection-software',
    title: 'Rent Collection Software for Shared Housing',
    heading: 'Rent Collection Software for Shared Accommodation',
    description:
      'Rent collection software for shared accommodation: one bill per resident, part-payments and arrears tracked per room, automatic reminders and receipts, across every property.',
    excerpt:
      'Collecting rent from several residents under one roof, each paying their own share in pieces? How purpose-built rent collection software keeps every balance, arrear and receipt straight.',
    category: 'Guide',
    primaryKeyword: 'rent collection software',
    datePublished: '2026-12-12',
    dateModified: '2026-12-12',
    readingMinutes: 7,
    image: {
      src: '/screenshots/payments.png',
      width: 3024,
      height: 1570,
      alt: 'A PulseHub payments screen showing each resident’s rent, part-payments, arrears and receipt status',
      label: 'PulseHub · rent, arrears & receipts per resident',
    },
  },
  {
    slug: 'student-dormitory-management-software-philippines',
    title: 'Student Dormitory Management Software (PH)',
    heading: 'Student Dormitory Management Software for the Philippines',
    description:
      'Student dormitory management software for the Philippines: one bill per resident, per-bed occupancy, semester cycles, guardian contacts, and a resident portal.',
    excerpt:
      'Software built for student dormitories in the Philippines: per-bed billing, semester turnover, guardian contacts, metered utilities, and a resident portal, in pesos.',
    category: 'Philippines guide',
    primaryKeyword: 'student dormitory management software philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 6,
    image: {
      src: '/screenshots/ph-residents.png',
      width: 3024,
      height: 1714,
      alt: 'A PulseHub residents screen in pesos showing active student residents, a waiting list, deposits and notice periods for a dormitory',
      label: 'PulseHub · student residents, in pesos',
    },
  },
  {
    slug: 'electricity-bill-per-bedspacer-philippines',
    title: 'Electricity Bill per Bedspacer (Philippines)',
    heading: 'How to Compute the Electricity Bill per Bedspacer in the Philippines',
    description:
      'How to compute and split the electricity bill per bedspacer in the Philippines: read the sub-meter, apply the tariff, and divide fairly by each resident’s days.',
    excerpt:
      'Splitting the kuryente fairly is the chore every dormitory operator dreads. How to compute each bedspacer’s electricity share from a sub-meter reading, by their days.',
    category: 'Philippines guide',
    primaryKeyword: 'electricity bill per bedspacer philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 6,
    image: {
      src: '/screenshots/ph-payments.png',
      width: 3024,
      height: 1716,
      alt: 'A PulseHub payments screen in pesos showing each bedspacer’s rent and metered AC and electricity billing, with paid and pending status',
      label: 'PulseHub · metered electricity on the bill',
    },
  },
  {
    slug: 'water-charges-per-resident-dormitory-philippines',
    title: 'Water Charges per Resident in a Dormitory (PH)',
    heading: 'How to Charge Water per Resident in a Dormitory in the Philippines',
    description:
      'How to charge water fairly per resident in a Philippine dormitory: per-head versus sub-meter, and billing it as a recurring charge on one monthly bill.',
    excerpt:
      'Water is small per head but a headache to split. How to charge it fairly per resident in a Philippine dormitory and fold it into one clean monthly bill.',
    category: 'Philippines guide',
    primaryKeyword: 'water bill per resident dormitory philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 5,
    image: {
      src: '/screenshots/ph-dashboard.png',
      width: 3024,
      height: 1600,
      alt: 'A PulseHub dormitory dashboard in pesos showing rent collected, outstanding dues, electricity units and running costs',
      label: 'PulseHub · utilities and costs in view',
    },
  },
  {
    slug: 'paperless-admission-and-checkout-dormitory-philippines',
    title: 'Paperless Dormitory Admission & Checkout (PH)',
    heading: 'Paperless Admission and Checkout for a Dormitory in the Philippines',
    description:
      'Run dormitory admission and checkout without paper in the Philippines: digital records, document upload, and a checkout that settles dues against the deposit.',
    excerpt:
      'Paper forms and notebooks lose money and time. How to run dormitory admission and checkout paperless in the Philippines, with the deposit settled cleanly at move-out.',
    category: 'Philippines guide',
    primaryKeyword: 'paperless dormitory admission checkout philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 5,
    image: {
      src: '/screenshots/ph-residents.png',
      width: 3024,
      height: 1714,
      alt: 'A PulseHub residents screen in pesos showing active residents, deposits, notice periods and check-out for a dormitory',
      label: 'PulseHub · admission and checkout on record',
    },
  },
  {
    slug: 'free-dormitory-website-philippines',
    title: 'Free Dormitory Website with Live Beds (PH)',
    heading: 'A Free Dormitory Website That Shows Available Beds in Real Time',
    description:
      'A free dormitory website for your Philippine property that shows available beds in real time and takes applications, updating as residents move in and out.',
    excerpt:
      'Every dormitory needs a page that shows open beds. Get a free one with live availability and an application form, updating itself as residents move in and out.',
    category: 'Philippines guide',
    primaryKeyword: 'free dormitory website philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 5,
    image: {
      src: '/screenshots/ph-spaces.png',
      width: 3024,
      height: 1700,
      alt: 'A PulseHub Spaces screen in pesos showing dormitory rooms with type, capacity, available beds and monthly rent',
      label: 'PulseHub · rooms that fill your free site',
    },
  },
  {
    slug: 'resident-portal-dormitory-philippines',
    title: 'Dormitory Resident Portal (Philippines)',
    heading: 'A Resident Portal for Your Dormitory in the Philippines',
    description:
      'Give dormitory residents their own portal in the Philippines: view invoices, file complaints, give notice, add leaves, and see the WiFi password and mess menu.',
    excerpt:
      'Cut the endless chat messages. Give each resident a portal to see invoices, file complaints, give notice, add leaves, and check the WiFi password and mess menu.',
    category: 'Philippines guide',
    primaryKeyword: 'dormitory resident portal philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 5,
    image: {
      src: '/screenshots/ph-residents.png',
      width: 3024,
      height: 1714,
      alt: 'A PulseHub residents screen in pesos; every resident added here gets their own portal login',
      label: 'PulseHub · every resident gets a portal login',
    },
  },
  {
    slug: 'bpo-worker-dormitory-philippines',
    title: 'Running a BPO Worker Dormitory (PH)',
    heading: 'How to Run a BPO and Worker Dormitory in the Philippines',
    description:
      'How to run a BPO and worker dormitory in the Philippines: shift-friendly check-ins, per-bed billing, dues carried forward, and managing several sites.',
    excerpt:
      'Housing shift workers brings its own headaches. How to run a BPO and worker dormitory in the Philippines: flexible check-ins, per-bed billing and dues across several sites.',
    category: 'Philippines guide',
    primaryKeyword: 'bpo worker dormitory philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 6,
    image: {
      src: '/screenshots/ph-branches.png',
      width: 3024,
      height: 1726,
      alt: 'A PulseHub All Branches view in pesos comparing occupancy, collections and dues across worker dormitory sites',
      label: 'PulseHub · many sites, one view',
    },
  },
  {
    slug: 'how-to-manage-a-dormitory-philippines',
    title: 'How to Manage a Dormitory (Philippines)',
    heading: 'How to Manage a Dormitory in the Philippines',
    description:
      'How to manage a dormitory in the Philippines: bed-level occupancy, one bill per bedspacer, metered electricity, collections, house rules, and reporting.',
    excerpt:
      'Managing a dormitory means tracking every bed, bill and bedspacer at once. A practical guide to running one in the Philippines without notebooks or spreadsheets.',
    category: 'Philippines guide',
    primaryKeyword: 'how to manage a dormitory philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 6,
    image: {
      src: '/screenshots/ph-dashboard.png',
      width: 3024,
      height: 1600,
      alt: 'A PulseHub dormitory dashboard in pesos showing occupancy, rent collected, outstanding dues and costs',
      label: 'PulseHub · running a dormitory',
    },
  },
  {
    slug: 'how-to-collect-rent-dormitory-philippines',
    title: 'Collect Dormitory Rent in the Philippines',
    heading: 'How to Collect Rent for a Dormitory in the Philippines',
    description:
      'How to collect dormitory rent in the Philippines reliably: clear bills, reminders, recording every payment, handling late payers, and tracking arrears.',
    excerpt:
      'Late rent is the quiet killer of a dormitory business. How to collect it reliably in the Philippines: clear bills, reminders, records, and fair handling of late payers.',
    category: 'Philippines guide',
    primaryKeyword: 'how to collect rent dormitory philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 5,
    image: {
      src: '/screenshots/ph-payments.png',
      width: 3024,
      height: 1716,
      alt: 'A PulseHub payments screen in pesos showing rent collected, pending and partial dues per resident, with receipts',
      label: 'PulseHub · collections, in pesos',
    },
  },
  {
    slug: 'how-to-price-a-dormitory-bedspace-philippines',
    title: 'How to Price a Dormitory Bedspace (PH)',
    heading: 'How to Price a Dormitory Bedspace in the Philippines',
    description:
      'How to price a dormitory bedspace in the Philippines: start from your costs, check the local market, price per bed with seater and AC rates, and adjust.',
    excerpt:
      'Price a bedspace too high and it sits empty; too low and you leave money on the table. How to price dormitory beds in the Philippines, from costs to seater rates.',
    category: 'Philippines guide',
    primaryKeyword: 'how to price a dormitory bedspace philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 5,
    image: {
      src: '/screenshots/ph-spaces.png',
      width: 3024,
      height: 1700,
      alt: 'A PulseHub Spaces screen in pesos showing dormitory rooms with room type, capacity, monthly rent and AC status',
      label: 'PulseHub · seater pricing per room',
    },
  },
  {
    slug: 'dormitory-house-rules-philippines',
    title: 'Dormitory House Rules in the Philippines',
    heading: 'Dormitory House Rules in the Philippines',
    description:
      'The house rules most Philippine dormitories set and how to enforce them fairly, plus how to record each bedspacer’s acceptance. General info, not legal advice.',
    excerpt:
      'Good house rules keep a dormitory running and disputes rare. The rules most Philippine dormitories set, how to enforce them fairly, and how to record acceptance.',
    category: 'Philippines guide',
    primaryKeyword: 'dormitory house rules philippines',
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    readingMinutes: 5,
    image: {
      src: '/screenshots/ph-dashboard.png',
      width: 3024,
      height: 1600,
      alt: 'A PulseHub dormitory dashboard in pesos showing occupancy, rent collected, outstanding dues and running costs',
      label: 'PulseHub · your dormitory at a glance',
    },
  },
  {
    slug: 'innago-alternative',
    title: 'Innago Alternative for Renting by the Room',
    heading: 'An Innago Alternative for Renting by the Room',
    description:
      'An Innago alternative for operators who let by the room. Innago is free whole-unit software; PulseHub is built for bed-level, per-resident operations.',
    excerpt:
      'Innago is great free software for whole-unit landlords. If you rent by the room, here is an alternative built for bed-level occupancy and one bill per resident.',
    category: 'Comparison',
    primaryKeyword: 'innago alternative',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 5,
    image: {
      src: '/screenshots/us-dashboard.png',
      width: 3024,
      height: 1700,
      alt: 'A PulseHub dashboard in US dollars showing room-level occupancy, rent collected and outstanding dues',
      label: 'PulseHub · room by room, in US dollars',
    },
  },
  {
    slug: 'padsplit-alternative',
    title: 'PadSplit Alternative: Run Your Own Rooms',
    heading: 'A PadSplit Alternative: Software to Run Your Own Rooms',
    description:
      'A PadSplit alternative: PadSplit is a marketplace that places residents; PulseHub is software you run on your own rooms, bed by bed, without the fees.',
    excerpt:
      'PadSplit is a marketplace that places residents and takes a cut. If you would rather run your own rent-by-the-room housing, here is the software built for it.',
    category: 'Comparison',
    primaryKeyword: 'padsplit alternative',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 5,
    image: {
      src: '/screenshots/us-dashboard.png',
      width: 3024,
      height: 1700,
      alt: 'A PulseHub dashboard in US dollars showing rooms let by the bed, rent collected and outstanding dues',
      label: 'PulseHub · your own rooms, in US dollars',
    },
  },
  {
    slug: 'arthur-online-alternative',
    title: 'Arthur Online Alternative for Shared Housing',
    heading: 'An Arthur Online Alternative for Room-by-Room Operators',
    description:
      'An Arthur Online alternative for HMO and shared-housing operators who let by the room. PulseHub is bed-level software, not a whole-portfolio agency suite.',
    excerpt:
      'Arthur Online is a broad, agency-friendly platform. If you let HMOs and shared houses room by room, here is a focused, bed-level alternative.',
    category: 'Comparison',
    primaryKeyword: 'arthur online alternative',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 5,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard for an HMO operator showing room-level occupancy, rent collected and outstanding dues',
      label: 'PulseHub · HMOs, room by room',
    },
  },
  {
    slug: 'august-hmo-software-alternative',
    title: 'August Alternative for HMO Operators',
    heading: 'An August Alternative for HMO and Shared-Housing Operators',
    description:
      'An August alternative for HMO operators. August leans on open-banking rent matching and MTD; PulseHub focuses on bed-level operations and metered bills.',
    excerpt:
      'August automates rent matching and tax filing. PulseHub focuses on the day-to-day operation: bed-level occupancy, metered bills and compliance tracking. Which fits you?',
    category: 'Comparison',
    primaryKeyword: 'august alternative',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 5,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard for an HMO operator showing occupancy, rent collected, metered electricity and compliance',
      label: 'PulseHub · HMO operations',
    },
  },
  {
    slug: 'cloudbeds-alternative',
    title: 'Cloudbeds Alternative for Long-Stay Beds',
    heading: 'A Cloudbeds Alternative for Long-Stay, Not Nightly',
    description:
      'A Cloudbeds alternative for operators who let beds by the week or month, not nightly. PulseHub runs long-stay beds; it is not a hotel channel manager.',
    excerpt:
      'Cloudbeds is built for nightly stays and OTA distribution. If your beds are let by the week or month, here is a long-stay alternative built for the operation.',
    category: 'Comparison',
    primaryKeyword: 'cloudbeds alternative',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 5,
    image: {
      src: '/screenshots/pk-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A PulseHub hostel dashboard showing beds, rent collected, outstanding dues and kitchen costs for a long-stay property',
      label: 'PulseHub · long-stay beds',
    },
  },
  {
    slug: 'spacebasic-alternative',
    title: 'SpaceBasic Alternative for PG Operators',
    heading: 'A SpaceBasic Alternative for Commercial PG and Hostel Operators',
    description:
      'A SpaceBasic alternative for commercial PG and hostel operators. PulseHub runs rooms, rent and metered bills bed by bed, across India and other markets.',
    excerpt:
      'SpaceBasic leans campus and institutional. If you run a PG or hostel as a commercial business, here is an operations-first alternative for India and beyond.',
    category: 'Comparison',
    primaryKeyword: 'spacebasic alternative',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 5,
    image: {
      src: '/screenshots/in-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A PulseHub dashboard in rupees showing PG and hostel occupancy, rent collected and metered electricity',
      label: 'PulseHub · PGs and hostels, in rupees',
    },
  },
  {
    slug: 'how-to-manage-an-hmo',
    title: 'How to Manage an HMO: A Landlord Guide',
    heading: 'How to Manage an HMO: A Practical Guide for Landlords',
    description:
      'How to manage an HMO: licensing and compliance, room-by-room rent and bills, deposits, keeping rooms full, and the records that keep you compliant.',
    excerpt:
      'Managing an HMO means juggling compliance, room-by-room billing and full rooms at once. A practical guide to running one well and staying on the right side of the rules.',
    category: 'Operations guide',
    primaryKeyword: 'how to manage an hmo',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 6,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard for an HMO showing room-level occupancy, rent collected, outstanding dues and compliance',
      label: 'PulseHub · running an HMO',
    },
  },
  {
    slug: 'how-to-start-a-rent-by-the-room-business',
    title: 'How to Start a Rent-by-the-Room Business',
    heading: 'How to Start a Rent-by-the-Room Business',
    description:
      'A practical guide to starting a rent-by-the-room business: local rules, rooms and per-room rent, splitting bills fairly, deposits, and finding residents.',
    excerpt:
      'Renting by the room earns more than a single whole-house let, but it runs differently. A step-by-step guide to setting one up, from local rules to bills and residents.',
    category: 'Operations guide',
    primaryKeyword: 'rent by the room business',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 6,
    image: {
      src: '/screenshots/us-dashboard.png',
      width: 3024,
      height: 1700,
      alt: 'A PulseHub dashboard in US dollars showing a house let by the room, with occupancy and rent per resident',
      label: 'PulseHub · renting by the room',
    },
  },
  {
    slug: 'how-to-start-a-pg-business',
    title: 'How to Start a PG Business in India',
    heading: 'How to Start a PG (Paying Guest) Business in India',
    description:
      'A practical guide to starting a PG business in India: choosing a property, rooms and pricing, food and bills, deposits, and finding tenants.',
    excerpt:
      'Thinking of starting a paying-guest business? A step-by-step guide to setting up a PG in India, from property and pricing to food, bills and finding tenants.',
    category: 'Operations guide',
    primaryKeyword: 'how to start a pg business',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 6,
    image: {
      src: '/screenshots/in-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A PulseHub dashboard in rupees showing a PG with rooms, residents, rent collected and kitchen costs',
      label: 'PulseHub · running a PG, in rupees',
    },
  },
  {
    slug: 'how-to-start-a-student-accommodation-business',
    title: 'How to Start a Student Accommodation Business',
    heading: 'How to Start a Student Accommodation Business',
    description:
      'A practical guide to starting a student accommodation business: choosing a property, rooms and rent, bills, deposits, finding students, and compliance.',
    excerpt:
      'Student housing is a reliable room-by-room business if you set it up right. A step-by-step guide, from choosing a property to bills, deposits, compliance and filling rooms.',
    category: 'Operations guide',
    primaryKeyword: 'how to start a student accommodation business',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 6,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard for a student house showing room-level occupancy, rent collected and outstanding dues',
      label: 'PulseHub · student rooms, by the room',
    },
  },  {
    slug: 'best-hostel-management-software',
    title: 'Best Hostel Management Software, Compared',
    heading: 'The Best Hostel Management Software: Nightly vs Long-Stay',
    description:
      'A guide to the best hostel management software, split by stay length: nightly backpacker hostels with OTA channels, or long-stay beds billed by the month.',
    excerpt:
      'The best hostel software depends on how long guests stay. A clear split between nightly backpacker hostels and long-stay residential hostels, and the tools each needs.',
    category: 'Buyer guide',
    primaryKeyword: 'best hostel management software',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 4,
    image: {
      src: '/screenshots/pk-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A PulseHub hostel dashboard showing beds, residents, rent collected and kitchen costs for a long-stay hostel',
      label: 'PulseHub · a hostel, bed by bed',
    },
  },
  {
    slug: 'best-co-living-management-software',
    title: 'Best Co-Living Management Software, Compared',
    heading: 'The Best Co-Living Management Software: What to Look For',
    description:
      'A guide to the best co-living management software: generic property tools versus purpose-built room-level platforms with split rent and metered utilities.',
    excerpt:
      'Most "best co-living software" lists are really general property tools. The real split is whole-unit systems versus room-level platforms that bill each resident.',
    category: 'Buyer guide',
    primaryKeyword: 'best co-living management software',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    readingMinutes: 4,
    image: {
      src: '/screenshots/us-dashboard.png',
      width: 3024,
      height: 1700,
      alt: 'A PulseHub dashboard for a co-living operator showing room-level occupancy and per-resident rent in US dollars',
      label: 'PulseHub · co-living, room by room',
    },
  },
  {
    slug: 'whatsapp-property-management',
    title: 'WhatsApp Property Management for Landlords',
    heading: 'WhatsApp Property Management: Run Your Rentals from Chat',
    description:
      'How landlords and operators use WhatsApp to run rentals: payment reminders, receipts, resident messaging, and asking your business questions with Ask Pulse.',
    excerpt:
      'WhatsApp is where your residents already are. See how operators use it to run rentals: reminders, receipts, resident messaging, and, with Ask Pulse, asking your business questions right in chat.',
    category: 'Accommodation management',
    primaryKeyword: 'whatsapp property management',
    datePublished: '2026-11-26',
    dateModified: '2026-11-26',
    readingMinutes: 6,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard showing the rent and occupancy data that powers WhatsApp reminders and Ask Pulse',
      label: 'PulseHub · the data behind WhatsApp',
    },
  },
  {
    slug: 'ai-for-landlords',
    title: 'AI Property Management for Landlords',
    heading: 'AI for Landlords: What AI Property Management Actually Does',
    description:
      'What AI property management actually does for landlords: answer questions, send reminders, cut busywork. An honest look at where AI helps and where it does not.',
    excerpt:
      'AI for landlords is more than a buzzword, and less than the hype. An honest look at what AI property management actually does today, where it helps, and where a human still decides.',
    category: 'Accommodation management',
    primaryKeyword: 'AI property management',
    datePublished: '2026-11-26',
    dateModified: '2026-11-26',
    readingMinutes: 6,
    image: {
      src: '/screenshots/payments.png',
      width: 3024,
      height: 1570,
      alt: 'A PulseHub payments screen, the kind of live data an AI assistant reads to answer a landlord’s questions',
      label: 'PulseHub · the data AI reads',
    },
  },
  {
    slug: 'appfolio-alternative',
    title: 'AppFolio Alternative for Renting by the Room',
    heading: 'An AppFolio Alternative for Renting by the Room',
    description:
      'Looking for an AppFolio alternative for renting by the room? PulseHub runs co-living, rooming houses and SROs by the room and bed, with one bill per resident.',
    excerpt:
      'AppFolio is built around whole-unit leases. If you rent by the room, here is an honest look at PulseHub as an alternative for co-living, rooming houses and SROs.',
    category: 'Comparisons',
    primaryKeyword: 'appfolio alternative',
    datePublished: '2026-11-26',
    dateModified: '2026-11-26',
    readingMinutes: 7,
    image: {
      src: '/screenshots/us-dashboard.png',
      width: 3024,
      height: 1700,
      alt: 'A PulseHub dashboard in US dollars showing rooms, residents and rent for a room-by-room rental operation',
      label: 'PulseHub · room-level dashboard',
    },
  },
  {
    slug: 'tenant-deposit-management',
    title: 'Tenant Deposit Management: Hold and Settle',
    heading: 'Tenant Deposit Management: How to Track, Hold and Settle Deposits',
    description:
      'How to manage tenant deposits: record what you hold, settle against the final bill at move-out, and see the refund due. PulseHub tracks deposits per resident.',
    excerpt:
      'A practical guide to managing tenant deposits room by room: recording what you hold, settling against the final bill at move-out, and showing exactly what to refund.',
    category: 'Accommodation management',
    primaryKeyword: 'tenant deposit management',
    datePublished: '2026-11-26',
    dateModified: '2026-11-26',
    readingMinutes: 6,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard showing residents, their deposits and balances across a portfolio',
      label: 'PulseHub · deposits per resident',
    },
  },
  {
    slug: 'reduce-void-periods',
    title: 'How to Reduce Void Periods in Shared Housing',
    heading: 'How to Reduce Void Periods in Shared Housing',
    description:
      'How to reduce void periods in a rooming house, HMO or co-living: spot empty beds early, run a waiting list, fill rooms faster, and track occupancy.',
    excerpt:
      'Every empty bed is lost income. A practical guide to reducing void periods in shared housing: catching voids early, running a waiting list, and filling rooms from your own page.',
    category: 'Accommodation management',
    primaryKeyword: 'reduce void periods',
    datePublished: '2026-11-26',
    dateModified: '2026-11-26',
    readingMinutes: 6,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard showing occupancy and empty beds across a shared-housing portfolio',
      label: 'PulseHub · occupancy at a glance',
    },
  },
  {
    slug: 'ask-pulse-whatsapp-ai-assistant',
    title: 'Meet Ask Pulse: Your AI Assistant on WhatsApp',
    heading: 'Meet Ask Pulse: Run Your Accommodation Business from WhatsApp',
    description:
      "Ask Pulse is an AI assistant that runs your rentals from WhatsApp: ask who's paid, deposits, available beds and profit, mark payments and send reminders.",
    excerpt:
      'Introducing Ask Pulse, the AI assistant built into WhatsApp. Ask who has paid, who owes, deposits, available beds and this month’s profit, mark payments and send reminders, without opening a dashboard.',
    category: 'Product',
    primaryKeyword: 'AI property management assistant',
    datePublished: '2026-11-26',
    dateModified: '2026-11-26',
    readingMinutes: 5,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard, the live data that Ask Pulse reads to answer questions in WhatsApp',
      label: 'PulseHub · the data behind Ask Pulse',
    },
  },
  {
    slug: 'how-to-manage-a-rooming-house',
    title: 'How to Manage a Rooming House (US Guide)',
    heading: 'How to Manage a Rooming House: Rooms, Rent and Utilities',
    description:
      'How to manage a rooming house in the US: set up rooms and beds, screen residents, collect per-room rent, split utilities, hold deposits and stay organized.',
    excerpt:
      'A practical US guide to running a rooming house: setting up rooms and beds, screening residents, collecting per-room rent, splitting utilities, holding deposits and keeping the place organized.',
    category: 'Accommodation management',
    primaryKeyword: 'how to manage a rooming house',
    datePublished: '2026-11-22',
    dateModified: '2026-11-22',
    readingMinutes: 8,
    image: {
      src: '/screenshots/us-dashboard.png',
      width: 3024,
      height: 1700,
      alt: 'A PulseHub dashboard in US dollars showing rooms, residents, rent collected and occupancy for a rooming house',
      label: 'PulseHub · US dashboard',
    },
  },
  {
    slug: 'sro-management-software',
    title: 'SRO Management Software for US Operators',
    heading: 'SRO (Single Room Occupancy) Management Software',
    description:
      'SRO management software for single room occupancy operators in the US: rent by the room, one bill per resident, split utilities, deposits and occupancy, in USD.',
    excerpt:
      'What single room occupancy (SRO) operators need from management software, and how PulseHub handles rent by the room, one bill per resident, split utilities, deposits and bed-level occupancy in the US.',
    category: 'Accommodation management',
    primaryKeyword: 'SRO management software',
    datePublished: '2026-11-22',
    dateModified: '2026-11-22',
    readingMinutes: 7,
    image: {
      src: '/screenshots/us-tenants.png',
      width: 3024,
      height: 1700,
      alt: 'A PulseHub residents screen in US dollars showing single room occupancy tenants, their rooms and rent status',
      label: 'PulseHub · US residents',
    },
  },
  {
    slug: 'how-to-manage-a-pg',
    title: 'How to Manage a PG: A Practical Guide for Owners',
    heading: 'How to Manage a PG: A Practical Guide for Owners and Managers',
    description:
      'How to manage a PG, step by step: beds and admissions, one monthly bill for rent, mess and electricity, deposits, WhatsApp reminders and reports.',
    excerpt:
      'A practical guide to running a PG without the paperwork: admissions and resident records, bed allocation, one monthly bill for rent, mess and electricity, deposits, WhatsApp reminders and reports, all in one place.',
    category: 'Accommodation management',
    primaryKeyword: 'how to manage a pg',
    datePublished: '2026-11-22',
    dateModified: '2026-11-22',
    readingMinutes: 8,
    image: {
      src: '/screenshots/in-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A PulseHub PG dashboard in rupees showing occupancy, rent collected and outstanding dues',
      label: 'PulseHub · PG dashboard in rupees',
    },
  },
  {
    slug: 'occupancy-management-software',
    title: 'Occupancy Management Software for Accommodation Operators',
    heading: 'Occupancy Management Software: Fill Beds and Cut Void Periods',
    description:
      'Occupancy management software to track beds and rooms in real time, cut void periods, run waiting lists and see occupancy across every property.',
    excerpt:
      'Track occupancy down to the bed, catch voids before they cost you, run a waiting list and compare occupancy across a portfolio. Occupancy management software built for room and bed-level accommodation.',
    category: 'Accommodation management',
    primaryKeyword: 'occupancy management software',
    datePublished: '2026-11-22',
    dateModified: '2026-11-22',
    readingMinutes: 7,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A PulseHub dashboard showing bed-level occupancy, voids and revenue across an accommodation portfolio',
      label: 'PulseHub · occupancy at a glance',
    },
  },
  {
    slug: 'bedspace-management-software-dubai',
    title: 'Bedspace Management Software for Dubai & the UAE',
    heading: 'Bedspace and Partition Room Management Software for Dubai and the UAE',
    description:
      'Software for bedspace and partition-room operators in Dubai and the UAE: track beds and occupancy, record rent and deposits in dirhams, send WhatsApp receipts and reminders, and fill rooms from your own listing page.',
    excerpt:
      'Run bedspace and partition rooms in Dubai and the UAE from one place: bed-level occupancy, rent and deposits in dirhams, WhatsApp receipts and reminders, split utility bills and a public listing page to fill empty beds.',
    category: 'Accommodation management',
    primaryKeyword: 'bedspace management software dubai',
    datePublished: '2026-11-08',
    dateModified: '2026-11-08',
    readingMinutes: 8,
    image: {
      src: '/screenshots/ae-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A PulseHub UAE dashboard showing occupancy, rent collected and outstanding dues in dirhams for a bedspace operation',
      label: 'PulseHub · UAE dashboard in dirhams',
    },
  },
  {
    slug: 'hostel-mess-management-software-bangladesh',
    title: 'Hostel & Mess Management Software in Bangladesh',
    heading: 'Hostel and Mess Management Software for Bangladesh',
    description:
      'Manage hostels, messes and student accommodation in Bangladesh: track beds and occupancy, collect monthly rent and mess bills, split shared costs fairly, send WhatsApp reminders and keep one clear balance per resident.',
    excerpt:
      'Run hostels and messes in Bangladesh from one place: bed-level occupancy, monthly rent and mess billing, a fair split of shared costs, WhatsApp receipts and reminders, and one running balance per resident.',
    category: 'Hostel management',
    primaryKeyword: 'hostel management software bangladesh',
    datePublished: '2026-11-08',
    dateModified: '2026-11-08',
    readingMinutes: 8,
    image: {
      src: '/screenshots/bd-dashboard.png',
      width: 2880,
      height: 1800,
      alt: 'A PulseHub hostel dashboard for a Bangladesh property showing occupancy, rent collected and outstanding dues in taka',
      label: 'PulseHub · hostel dashboard in taka',
    },
  },
  {
    slug: 'coho-alternative',
    title: 'COHO Alternative: PulseHub vs COHO',
    heading: 'COHO Alternative: How PulseHub Compares for HMO and Co-Living',
    description:
      'Looking for a COHO alternative for HMO and co-living? An honest PulseHub vs COHO comparison: markets, bed-level billing, utilities, compliance and pricing.',
    excerpt:
      'An honest look at COHO and how PulseHub compares as an alternative for HMO and co-living operators: markets covered, room and bed-level billing, utilities, compliance and pricing, plus who each one suits.',
    category: 'Comparisons',
    primaryKeyword: 'COHO alternative',
    datePublished: '2026-11-04',
    dateModified: '2026-11-21',
    readingMinutes: 9,
    image: {
      src: '/screenshots/payments.png',
      width: 3024,
      height: 1570,
      alt: 'A per-resident bill showing room rent plus a metered share of the electricity bill for the month',
      label: 'One bill per resident · rent + metered utilities',
    },
  },
  {
    slug: 'best-dormitory-bedspace-software-philippines',
    title: 'Best Dormitory & Bedspace Software (PH)',
    heading: 'Best Dormitory and Bedspace Management Software in the Philippines (2026)',
    description:
      'Compare dormitory and bedspace software in the Philippines, grouped by how you let: monthly by the bed or nightly by the channel. See where PulseHub fits.',
    excerpt:
      'The market splits in two: monthly bed-level tools (PulseHub, Collo, Smapey) and nightly OTA hotel systems (Cloudbeds, eZee, Mangobeds, BedBooking). An honest, evidence-based comparison with prices, and where PulseHub fits.',
    category: 'Comparisons',
    primaryKeyword: 'dormitory management software philippines',
    datePublished: '2026-11-07',
    dateModified: '2026-11-29',
    readingMinutes: 9,
    image: {
      src: '/screenshots/ph-dashboard.png',
      width: 3024,
      height: 1600,
      alt: 'A Philippine dormitory and bedspace management dashboard showing occupancy, rent collected and outstanding dues in pesos',
      label: 'PulseHub · dormitory dashboard in pesos',
    },
  },
  {
    slug: 'student-accommodation-rent-collection',
    title: 'Student Accommodation Rent Collection Software',
    heading: 'Rent Collection and Arrears for Student Accommodation',
    description:
      'How rent collection works in student accommodation: one bill per resident, part-payments and receipts, arrears visible per bed, and reminders sent automatically. PulseHub records and chases rent, it is not a payment gateway.',
    excerpt:
      'Student rent is collected by the bed, not by the flat: a bill per resident, paid in parts and at different times. How by-the-bed collection, arrears chasing and guarantor records should work, and the honest line on what the software does with the money.',
    category: 'Student accommodation',
    primaryKeyword: 'student accommodation rent collection',
    datePublished: '2026-11-07',
    dateModified: '2026-11-07',
    readingMinutes: 8,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A student accommodation dashboard showing rent collected, outstanding balances and arrears across the portfolio in pounds',
      label: 'Dashboard · rent collected & arrears',
    },
  },
  {
    slug: 'pbsa-management-software',
    title: 'PBSA Management Software for Independent Operators',
    heading: 'PBSA Management Software for Independent and Mid-Sized Operators',
    description:
      'PBSA management software for independent and mid-sized operators: room and bed occupancy, one bill per resident, deposits, guarantor records, maintenance and portfolio reporting, without the per-bed cost of enterprise platforms.',
    excerpt:
      'The enterprise PBSA platforms are built, and priced, for large towers with their own booking engines. A guide for the independent operator who wants that control without the weight, and an honest account of where PulseHub fits.',
    category: 'Student accommodation',
    primaryKeyword: 'PBSA management software',
    datePublished: '2026-11-07',
    dateModified: '2026-11-07',
    readingMinutes: 8,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A purpose-built student accommodation dashboard showing occupancy, rent collected and net position across a scheme in pounds',
      label: 'Dashboard · occupancy, rent & performance',
    },
  },
  {
    slug: 'room-rental-management-software',
    title: 'Room Rental Management Software',
    heading: 'Room Rental Management Software for Letting by the Room',
    description:
      'Room rental management software lets a property by the room, not the whole unit: one bill per resident, room and bed occupancy, deposits, arrears and a public page to fill rooms. PulseHub records payments, it is not a payment gateway.',
    excerpt:
      'Letting by the room breaks ordinary landlord software, which assumes one tenant, one unit, one rent. What room rental software does, the features that matter, and the honest line on what it does with the money.',
    category: 'Shared housing',
    primaryKeyword: 'room rental management software',
    datePublished: '2026-11-07',
    dateModified: '2026-11-07',
    readingMinutes: 8,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A room rental dashboard showing occupancy by room and bed, rent collected and outstanding balances across a portfolio',
      label: 'Dashboard · occupancy, rent & arrears',
    },
  },
  {
    slug: 'split-utility-bills-shared-house',
    title: 'How to Split Utility Bills in a Shared House',
    heading: 'How to Split Utility Bills in a Shared House',
    description:
      'How to split utility bills fairly in a shared house: metered electricity by reading and by each resident’s dates, fixed costs like broadband split evenly, and how software puts each share on one clear bill.',
    excerpt:
      'Split metered electricity by a reading and by each resident’s dates, split fixed costs evenly, and make every share traceable. How to handle mid-period move-ins and the honest line on what the software does with the money.',
    category: 'Shared housing',
    primaryKeyword: 'how to split utility bills shared house',
    datePublished: '2026-11-07',
    dateModified: '2026-11-07',
    readingMinutes: 7,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A shared-house dashboard showing rent and split utility charges per resident across the property',
      label: 'Dashboard · rent & split utilities',
    },
  },
  {
    slug: 'how-to-run-a-hostel',
    title: 'How to Run a Hostel: An Operator’s Guide',
    heading: 'How to Run a Hostel: A Practical Operator’s Guide',
    description:
      'How to run a hostel: set up beds, fill them from your own page, bill each resident with part-payments and receipts, and keep every hostel’s money straight in one system.',
    excerpt:
      'A practical guide to running a hostel day to day: setting up beds, pricing, filling rooms, admissions, billing and collections, costs, and where management software earns its place (and how it differs from a booking site).',
    category: 'Hostel management',
    primaryKeyword: 'how to run a hostel',
    datePublished: '2026-11-07',
    dateModified: '2026-11-07',
    readingMinutes: 9,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A hostel dashboard showing occupancy, rent collected, outstanding dues and profit for the month',
      label: 'Dashboard · occupancy, rent & profit',
    },
  },
  {
    slug: 'student-accommodation-management-software-australia',
    title: 'Student Accommodation Management Software in Australia',
    heading: 'Student Accommodation Management Software in Australia: A Practical Guide',
    description:
      'Student accommodation management software for Australia: run rooms, students and rent in dollars, with bonds recorded, your own page to fill rooms, and every property in one view.',
    excerpt:
      'A practical guide to student accommodation management software for Australia: what it does, why a generic rental tool does not fit, the features that matter for share houses and student digs, and how to choose.',
    category: 'Student accommodation',
    primaryKeyword: 'student accommodation management software Australia',
    datePublished: '2026-11-07',
    dateModified: '2026-11-07',
    readingMinutes: 8,
    image: {
      src: '/screenshots/us-dashboard.png',
      width: 3024,
      height: 1700,
      alt: 'An Australian student accommodation dashboard showing occupancy, rent collected in dollars, outstanding dues and profit for the month',
      label: 'Dashboard · rent in dollars, occupancy & profit',
    },
  },
  {
    slug: 'student-housing-management-software',
    title: 'Student Housing Management Software (US)',
    heading: 'Student Housing Management Software for Off-Campus Operators',
    description:
      'Student housing management software for US off-campus operators: by-the-bed leasing, one bill per resident in dollars, cosigner records, deposits, arrears and every property in one view.',
    excerpt:
      'A guide to student housing management software for off-campus operators in the US: by-the-bed leasing, one dollar bill per resident, cosigner records, and how it differs from generic landlord tools and enterprise leasing suites.',
    category: 'Student accommodation',
    primaryKeyword: 'student housing management software',
    datePublished: '2026-11-07',
    dateModified: '2026-11-07',
    readingMinutes: 8,
    image: {
      src: '/screenshots/us-dashboard.png',
      width: 3024,
      height: 1700,
      alt: 'A student housing dashboard showing occupancy, rent collected in dollars, outstanding dues and profit for the month',
      label: 'Dashboard · rent in dollars, occupancy & profit',
    },
  },
  {
    slug: 'labour-accommodation-software-saudi-arabia',
    title: 'Labour Accommodation Software in Saudi Arabia',
    heading: 'Labour Accommodation Software in Saudi Arabia',
    description:
      'Labour accommodation software for Saudi Arabia: run worker camps by the bed, bill the worker or employer in riyals, with deposits, maintenance and every site in one view.',
    excerpt:
      'A practical guide to labour and staff accommodation software for Saudi Arabia: what it does, why a hotel or rental tool does not fit worker camps, the features that matter, how billing the employer works, and how to choose.',
    category: 'Staff accommodation',
    primaryKeyword: 'labour accommodation software Saudi Arabia',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 9,
    image: {
      src: '/screenshots/sa-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A Saudi labour accommodation dashboard showing occupancy, rent collected in riyal, outstanding dues and profit for the month',
      label: 'Dashboard · rent in riyal, occupancy & profit',
    },
  },
  {
    slug: 'kos-management-software-indonesia',
    title: 'Kos Management Software in Indonesia',
    heading: 'Kos Management Software in Indonesia',
    description:
      'Kos management software for Indonesia: run a boarding house room by room, one monthly bill in rupiah for rent and electricity, WhatsApp receipts, every kos in one view.',
    excerpt:
      'A practical guide to kos management software for Indonesia: what it does, why a generic rental tool does not fit a kos-kosan, the features that matter, from rupiah billing to WhatsApp receipts, and how to choose.',
    category: 'Hostel management',
    primaryKeyword: 'kos management software Indonesia',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 8,
    image: {
      src: '/screenshots/id-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'An Indonesian kos dashboard showing occupancy, rent collected in rupiah, outstanding dues and profit for the month',
      label: 'Dashboard · rent in rupiah, occupancy & profit',
    },
  },
  {
    slug: 'hostel-management-software-nepal',
    title: 'Hostel Management Software in Nepal',
    heading: 'Hostel Management Software in Nepal',
    description:
      'Hostel management software for Nepal: run beds and students, one bill per resident in rupees for rent and meals, mess costs tracked, with every hostel in one view.',
    excerpt:
      'A practical guide to hostel management software for Nepal: what it does, why a generic rental tool does not fit a bed-and-mess hostel, the features that matter, and how to choose.',
    category: 'Hostel management',
    primaryKeyword: 'hostel management software Nepal',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 8,
    image: {
      src: '/screenshots/np-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A Nepali hostel dashboard showing occupancy, rent collected in rupees, outstanding dues and profit for the month',
      label: 'Dashboard · rent in rupees, occupancy & profit',
    },
  },
  {
    slug: 'hostel-management-software-ghana',
    title: 'Hostel Management Software in Ghana',
    heading: 'Hostel Management Software in Ghana: A Practical Guide',
    description:
      'Hostel management software for Ghana: run beds, students and rent in cedis, with instant receipts, mobile-money payments recorded, and every hostel in one view.',
    excerpt:
      'A practical guide to hostel management software for Ghana: what it does, why a generic rental tool does not fit, the features that matter for a Ghanaian student hostel, and how to choose one that fills rooms and keeps the money straight.',
    category: 'Hostel management',
    primaryKeyword: 'hostel management software Ghana',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 8,
    image: {
      src: '/screenshots/gh-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A Ghanaian hostel dashboard showing occupancy, rent collected in cedis, outstanding dues and profit for the month',
      label: 'Dashboard · rent in cedis, occupancy & profit',
    },
  },
  {
    slug: 'rooming-house-management-software-australia',
    title: 'Rooming House Management Software in Australia',
    heading: 'Rooming House Management Software in Australia',
    description:
      'Rooming house software for Australia: run houses room by room, one bill per resident in Australian dollars, bonds, maintenance and every house in one view.',
    excerpt:
      'A practical guide to rooming house management software for Australia: what it does, why a standard rental tool does not fit room-by-room letting, the features that matter, and how to choose.',
    category: 'Shared housing',
    primaryKeyword: 'rooming house management software Australia',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 8,
    image: {
      src: '/screenshots/us-dashboard.png',
      width: 3024,
      height: 1700,
      alt: 'A rooming house dashboard showing occupancy, rent collected in dollars, outstanding dues and profit for the month',
      label: 'Dashboard · rent in dollars, occupancy & profit',
    },
  },
  {
    slug: 'student-accommodation-management-software-south-africa',
    title: 'Student Accommodation Management Software in South Africa',
    heading: 'Student Accommodation Management Software in South Africa',
    description:
      'Student accommodation software for South Africa: run rooms and beds, one bill per resident in rand, NSFAS and other payments recorded, deposits and every residence in one view.',
    excerpt:
      'A practical guide to student accommodation management software for South Africa: what it does, why a generic rental tool does not fit private residences, the features that matter (including how NSFAS payments are handled), and how to choose.',
    category: 'Student accommodation',
    primaryKeyword: 'student accommodation management software South Africa',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 9,
    image: {
      src: '/screenshots/za-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A South African student accommodation dashboard showing occupancy, rent collected in rand, outstanding dues and profit for the month',
      label: 'Dashboard · rent in rand, occupancy & profit',
    },
  },
  {
    slug: 'student-accommodation-management-software-ireland',
    title: 'Student Accommodation Management Software in Ireland',
    heading: 'Student Accommodation Management Software in Ireland',
    description:
      'Student accommodation software for Ireland: run rooms and beds, one bill per resident in euro, deposits and arrears, your own page to fill rooms, with no per-bed fees.',
    excerpt:
      'A practical guide to student accommodation management software for Ireland: what it does, why a generic rental tool does not fit digs and shared houses, the features that matter for smaller operators, and how to choose.',
    category: 'Student accommodation',
    primaryKeyword: 'student accommodation management software Ireland',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 9,
    image: {
      src: '/screenshots/ie-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'An Irish student accommodation dashboard showing occupancy, rent collected in euro, outstanding dues and profit for the month',
      label: 'Dashboard · rent in euro, occupancy & profit',
    },
  },
  {
    slug: 'student-housing-management-software-canada',
    title: 'Student Housing Management Software in Canada',
    heading: 'Student Housing Management Software in Canada',
    description:
      'Student housing software for Canada: run off-campus rooms and beds, one bill per resident in Canadian dollars, deposits and arrears, your own page to fill rooms, every property in one view.',
    excerpt:
      'A practical guide to student housing management software for Canada: what it does, why a regular rental tool does not fit off-campus student houses, the features that matter, and how to choose.',
    category: 'Student accommodation',
    primaryKeyword: 'student housing management software Canada',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 8,
    image: {
      src: '/screenshots/us-dashboard.png',
      width: 3024,
      height: 1700,
      alt: 'A student housing dashboard showing occupancy, rent collected in dollars, outstanding dues and profit for the month',
      label: 'Dashboard · rent in dollars, occupancy & profit',
    },
  },
  {
    slug: 'hostel-management-software-nigeria',
    title: 'Hostel Management Software in Nigeria',
    heading: 'Hostel Management Software in Nigeria: A Practical Guide',
    description:
      'Hostel management software for Nigeria: run beds, students and rent in naira, with instant receipts, your own page to fill rooms, and every hostel in one view.',
    excerpt:
      'A practical guide to hostel management software for Nigeria: what it does, why a generic rental tool does not fit, the features that matter for a Nigerian student hostel, and how to choose one that fills rooms and keeps the money straight.',
    category: 'Hostel management',
    primaryKeyword: 'hostel management software Nigeria',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 8,
    image: {
      src: '/screenshots/ng-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A Nigerian hostel dashboard showing occupancy, rent collected in naira, outstanding dues and profit for the month',
      label: 'Dashboard · rent in naira, occupancy & profit',
    },
  },
  {
    slug: 'hostel-management-software-kenya',
    title: 'Hostel Management Software in Kenya',
    heading: 'Hostel Management Software in Kenya: A Practical Guide',
    description:
      'Hostel management software for Kenya: run beds, students and rent in shillings, with instant receipts, mobile-money payments recorded, and every hostel in one view.',
    excerpt:
      'A practical guide to hostel management software for Kenya: what it does, why a generic rental tool does not fit, the features that matter for a Kenyan student hostel or bedsitter, and how to choose one that keeps the money straight.',
    category: 'Hostel management',
    primaryKeyword: 'hostel management software Kenya',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 8,
    image: {
      src: '/screenshots/ke-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A Kenyan hostel dashboard showing occupancy, rent collected in shillings, outstanding dues and profit for the month',
      label: 'Dashboard · rent in shillings, occupancy & profit',
    },
  },
  {
    slug: 'hostel-management-software-pakistan',
    title: 'Hostel Management Software in Pakistan',
    heading: 'Hostel Management Software in Pakistan: A Practical Guide',
    description:
      'Hostel management software for Pakistan: run beds, residents, rent, mess and AC billing in rupees, with WhatsApp reminders and guest registration, across every hostel.',
    excerpt:
      'A practical guide to hostel management software for Pakistan: what it does, why a school ERP or hotel tool does not fit, the features that matter for a Pakistani hostel, from rupee billing to WhatsApp reminders and guest registration, and how to choose.',
    category: 'Hostel management',
    primaryKeyword: 'hostel management software Pakistan',
    datePublished: '2026-11-06',
    dateModified: '2026-11-06',
    readingMinutes: 9,
    image: {
      src: '/screenshots/pk-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'A Pakistan hostel dashboard showing net profit, rent collected, outstanding dues, AC units, kitchen costs and staff salaries in rupees',
      label: 'Dashboard · occupancy, rent, mess & AC, in rupees',
    },
  },
  {
    slug: 'rentok-alternative',
    title: 'RentOk Alternative: PulseHub vs RentOk',
    heading: 'RentOk Alternative: How PulseHub Compares for PG and Hostel Operators',
    description:
      'Looking for a RentOk alternative for your PG or hostel? An honest PulseHub vs RentOk comparison: payments, bed-level billing, food and electricity, markets and pricing.',
    excerpt:
      'An honest look at RentOk and how PulseHub compares as an alternative for PG and hostel operators: markets, the mobile-app vs web split, payments and KYC, food and metered electricity billing, and who each one suits.',
    category: 'Comparisons',
    primaryKeyword: 'RentOk alternative',
    datePublished: '2026-11-05',
    dateModified: '2026-11-05',
    readingMinutes: 8,
    image: {
      src: '/screenshots/in-payments.png',
      width: 3024,
      height: 1650,
      alt: 'A PG payments screen in rupees showing each resident’s rent and a metered share of electricity, with paid, pending and overdue status',
      label: 'One bill per resident · rent + metered electricity',
    },
  },
  {
    slug: 'how-to-choose-student-accommodation-management-software',
    title: 'How to Choose Student Accommodation Management Software',
    heading: 'How to Choose Student Accommodation Management Software: A Buyer’s Guide',
    description:
      'How to choose student accommodation management software: match it to your rent cycles, insist on room and bed-level occupancy, check UK compliance, and weigh pricing.',
    excerpt:
      'A practical buyer’s guide to choosing student accommodation management software: start from how you operate, the features that actually matter, the questions to ask on a demo, and how to match the tool to your size.',
    category: 'Student accommodation',
    primaryKeyword: 'how to choose student accommodation management software',
    datePublished: '2026-11-05',
    dateModified: '2026-11-05',
    readingMinutes: 10,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A student accommodation dashboard showing occupancy, rent collected, outstanding dues and profit for the month',
      label: 'Dashboard · occupancy, rent & profit',
    },
  },
  {
    slug: 'how-to-start-a-co-living-business',
    title: 'How to Start a Co-Living Business',
    heading: 'How to Start a Co-Living Business: An Operator’s Guide',
    description:
      'How to start a co-living business: lease vs own, the occupancy and margins that decide it, how to fill rooms, and the day-to-day operations most guides skip.',
    excerpt:
      'A practical, operations-first guide to starting a co-living business: the two models (lease vs own), the numbers that actually decide profit, how to fill rooms, and the day-to-day running most guides gloss over.',
    category: 'Co-living',
    primaryKeyword: 'how to start a co-living business',
    datePublished: '2026-11-04',
    dateModified: '2026-11-04',
    readingMinutes: 11,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A co-living dashboard showing occupancy, rent collected, outstanding dues and profit for the month',
      label: 'Dashboard · occupancy, rent & profit',
    },
  },
  {
    slug: 'worker-accommodation-management-software',
    title: 'Worker & Staff Accommodation Management Software',
    heading: 'Worker and Staff Accommodation Management Software',
    description:
      'Worker and staff accommodation software: run camps, hostels and worker housing by the bed, with rent, utilities, deposits and occupancy across every site.',
    excerpt:
      'A practical guide to worker and staff accommodation management software: what it does, why generic hotel or rental tools miss, the features that matter for bed-level housing, and how to choose one.',
    category: 'Staff accommodation',
    primaryKeyword: 'worker accommodation management software',
    datePublished: '2026-11-04',
    dateModified: '2026-11-04',
    readingMinutes: 10,
    image: {
      src: '/screenshots/all-properties.png',
      width: 3024,
      height: 1722,
      alt: 'A worker accommodation portfolio dashboard comparing occupancy, costs and net profit across several sites',
      label: 'Every site · occupancy, costs & profit',
    },
  },
  {
    slug: 'what-is-a-property-management-system',
    title: 'What Is a Property Management System (PMS)?',
    heading: 'What Is a Property Management System (PMS)?',
    description:
      'A property management system (PMS) is software that runs a property’s daily operations. What a PMS does, the three main kinds, and how to choose one.',
    excerpt:
      'A plain-English guide to property management systems: what a PMS is, what it does, the three kinds you will come across (hotel, real-estate and room-level), and how to pick one for your operation.',
    category: 'Property management',
    primaryKeyword: 'what is a property management system',
    datePublished: '2026-11-02',
    dateModified: '2026-11-07',
    readingMinutes: 11,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'A property management system dashboard showing occupancy, rent collected, outstanding dues and profit for the month',
      label: 'Dashboard · occupancy, rent & profit',
    },
  },
  {
    slug: 'bills-included-hmo-fair-usage',
    title: 'Bills-Included HMO: Set a Fair-Usage Cap',
    heading: 'Bills-Included HMO: How to Set a Fair-Usage Cap and Bill the Excess',
    description:
      'Run a bills-included HMO fairly: set a fair-usage cap, measure it, bill the excess at cost (not profit, per Ofgem), and handle a tenant who leaves mid-period.',
    excerpt:
      'A practical guide for UK HMO landlords on fair-usage caps: how to set the allowance, measure usage, bill the excess at cost within Ofgem rules, write the clause, and handle mid-period leavers.',
    category: 'HMO management',
    primaryKeyword: 'bills included HMO fair usage',
    datePublished: '2026-10-30',
    dateModified: '2026-10-30',
    readingMinutes: 12,
    image: {
      src: '/screenshots/payments.png',
      width: 3024,
      height: 1570,
      alt: 'PulseHub payments screen showing HMO rent and metered utility charges per resident with paid and overdue balances in pounds',
      label: 'Payments · rent, utilities & balances',
    },
  },
  {
    slug: 'how-to-run-a-boarding-house',
    title: 'How to Run a Boarding House in the Philippines',
    heading: 'How to Run a Boarding House in the Philippines: An Operator’s Guide',
    description:
      'How to run a boarding house in the Philippines: set room-and-board rates, fill rooms, collect rent, feed boarders profitably, keep the peace and scale.',
    excerpt:
      'A practical, step-by-step guide to running a boarding house in the Philippines: pricing room and board, filling rooms, collecting rent, feeding boarders profitably, and growing to a second house.',
    category: 'Boarding houses',
    primaryKeyword: 'how to run a boarding house',
    datePublished: '2026-10-28',
    dateModified: '2026-10-28',
    readingMinutes: 10,
    image: {
      src: '/screenshots/ph-residents.png',
      width: 3024,
      height: 1714,
      alt: 'PulseHub Residents screen for a Philippine boarding house showing active boarders, the waiting list, deposits, notices and check-out',
      label: 'Boarders · waiting list, deposits & check-out',
    },
  },
  {
    slug: 'boarding-house-management-software',
    title: 'Boarding House Management Software (Philippines)',
    heading: 'Boarding House Management Software: A Guide for Philippine Operators',
    description:
      'What boarding house management software does for Philippine operators: rooms, beds, rent billed with board and electricity, deposits and several houses.',
    excerpt:
      'A practical guide to boarding house management software for Philippine operators: what it does, why board and meals change the billing, and how to choose a tool for rooms, rent and several houses.',
    category: 'Boarding houses',
    primaryKeyword: 'boarding house management software',
    datePublished: '2026-10-27',
    dateModified: '2026-10-27',
    readingMinutes: 8,
    image: {
      src: '/screenshots/ph-dashboard.png',
      width: 3024,
      height: 1600,
      alt: 'PulseHub boarding house dashboard in pesos showing net profit, rent collected, outstanding dues, electricity and kitchen costs',
      label: 'Dashboard · profit, rent & kitchen costs in ₱',
    },
  },
  {
    slug: 'dormitory-bedspace-management-software',
    title: 'Dormitory & Bedspace Management: Operator Guide',
    heading: 'A Philippine Operator’s Guide to Dormitory and Bedspace Management Software',
    description:
      'What dormitory and bedspace management software does for Philippine operators: beds, residents, rent with meals and electricity, deposits and branches.',
    excerpt:
      'A practical guide for Philippine dormitory and bedspace operators: what the software does, why letting by the bed is different, and how to choose a tool for rent, meals, deposits and several branches in pesos.',
    category: 'Dormitory & bedspace',
    primaryKeyword: 'dormitory and bedspace management software',
    datePublished: '2026-10-26',
    dateModified: '2026-10-26',
    readingMinutes: 8,
    image: {
      src: '/screenshots/ph-branches.png',
      width: 3024,
      height: 1726,
      alt: 'PulseHub All Branches view comparing occupancy, collections, pending dues, deposits, costs and net profit across dormitory branches in Makati, Quezon City and Cebu',
      label: 'All branches · Makati, Quezon City & Cebu',
    },
  },
  {
    slug: 'co-living-management-software-guide',
    title: 'What Co-Living Management Software Does: A Guide',
    heading: 'Co-Living Management Software: Features and How to Choose',
    description:
      'What co-living management software does for operators: rooms, residents, all-inclusive billing, occupancy and multiple buildings, and how to choose one.',
    excerpt:
      'A practical guide to co-living management software: what it does, why the operations side is different from a community app, and how to choose a tool for rooms, all-inclusive rent and multiple buildings.',
    category: 'Co-living',
    primaryKeyword: 'co-living management software guide',
    datePublished: '2026-10-24',
    dateModified: '2026-10-24',
    readingMinutes: 8,
    image: {
      src: '/screenshots/all-properties.png',
      width: 3024,
      height: 1722,
      alt: 'PulseHub co-living view comparing occupancy, revenue, costs and net profit across buildings',
      label: 'All properties · occupancy, revenue & profit',
    },
  },
  {
    slug: 'pg-management-software',
    title: 'PG Management Software in India: Features',
    heading: 'PG Management Software in India: Features and How to Choose',
    description:
      'What PG management software does for paying guest accommodation in India: beds, residents, rent, meals, electricity and payments, and how to choose one.',
    excerpt:
      'A practical guide to PG management software for Indian paying guest operators: what it does, how it bills rent with meals and electricity, records UPI, bank-transfer and cash payments, and how to choose one.',
    category: 'PG management',
    primaryKeyword: 'PG management software in India',
    datePublished: '2026-10-23',
    dateModified: '2026-10-23',
    readingMinutes: 7,
    image: {
      src: '/screenshots/in-dashboard.png',
      width: 3024,
      height: 1650,
      alt: 'PulseHub PG dashboard in rupees showing net profit, rent collected, outstanding dues, electricity and kitchen costs',
      label: 'Dashboard · rent, dues & costs in ₹',
    },
  },
  {
    slug: 'how-to-set-up-a-hostel',
    title: 'How to Set Up a Hostel in Management Software',
    heading: 'How to Set Up and Configure a Hostel in Management Software',
    description:
      'How to set up a hostel in management software: map floors, rooms and beds, build packages, set your billing day and deposits, and open for residents.',
    excerpt:
      'A step-by-step guide to setting up a hostel in management software: mapping floors, rooms and beds, building packages, billing days and deposits, admissions, and your public page.',
    category: 'Hostel management',
    primaryKeyword: 'how to set up a hostel',
    datePublished: '2026-11-30',
    dateModified: '2026-11-30',
    readingMinutes: 8,
    image: {
      src: '/screenshots/residents.png',
      width: 3024,
      height: 1582,
      alt: 'PulseHub residents screen showing bed allocation, deposits, the waiting list and check-outs while setting up a hostel',
      label: 'Residents · beds, deposits & admissions',
    },
  },
  {
    slug: 'hostel-management-software',
    title: 'Hostel Management Software Features & How to Choose',
    heading: 'Hostel Management Software: Features and How to Choose',
    description:
      'What hostel management software does for long-stay residential hostels: managing beds, residents, rent, meals and occupancy, and how to choose one.',
    excerpt:
      'A practical guide to hostel management software for long-stay and residential hostels: what it does, how it differs from hostel booking systems and spreadsheets, and how to choose one.',
    category: 'Hostel management',
    primaryKeyword: 'hostel management software features',
    datePublished: '2026-10-22',
    dateModified: '2026-10-22',
    readingMinutes: 9,
    image: {
      src: '/screenshots/residents.png',
      width: 3024,
      height: 1582,
      alt: 'PulseHub hostel residents screen showing bed allocation, deposits, a waiting list and check-outs',
      label: 'Residents · beds, deposits & check-outs',
    },
  },
  {
    slug: 'accommodation-management-system',
    title: 'Accommodation Management System: Buyer’s Guide',
    heading: 'Accommodation Management System: Features, Benefits and How to Choose',
    description:
      'What an accommodation management system is, the features that matter for HMO, student, hostel and co-living operators, and how to choose the right one.',
    excerpt:
      'A practical guide to accommodation management systems for operators who let by the room: what the software does, the features that matter, how it differs from a hotel PMS and spreadsheets, and how to choose one.',
    category: 'Accommodation management',
    primaryKeyword: 'accommodation management system',
    datePublished: '2026-10-21',
    dateModified: '2026-10-21',
    readingMinutes: 12,
    image: {
      src: '/screenshots/dashboard.png',
      width: 3020,
      height: 1612,
      alt: 'PulseHub accommodation management dashboard showing occupancy, rent collected, outstanding balances and performance across properties',
      label: 'Dashboard · occupancy, rent & performance',
    },
  },
  {
    slug: 'hmo-compliance',
    title: 'HMO Compliance Checklist & Rules (England)',
    heading: 'HMO Compliance in England: The Checklist, Rules and Records',
    description:
      'An HMO compliance checklist for England: the licence, gas, EICR, fire and EPC records to track, renewal dates, and how software keeps every property compliant.',
    excerpt:
      'A practical, England-focused guide to HMO compliance: whether you need a licence, the records and certificates to track, local authority requirements, and how to stay organised.',
    category: 'HMO management',
    primaryKeyword: 'HMO compliance checklist',
    datePublished: '2026-09-30',
    dateModified: '2026-11-30',
    readingMinutes: 13,
    image: {
      src: '/screenshots/complaints.png',
      width: 3018,
      height: 1716,
      alt: 'PulseHub maintenance and complaints screen showing reported issues, their status and resolution history',
      label: 'Maintenance & issues · status and history',
    },
  },
  {
    slug: 'hmo-tenant-management',
    title: 'HMO Tenant Management: Move-In to Move-Out',
    heading: 'HMO Tenant Management: From Move-In to Move-Out',
    description:
      'How to manage an HMO tenant from move-in to move-out: what to record at each stage, how to handle room changes and deposits, and how to close the record cleanly.',
    excerpt:
      'The HMO tenant lifecycle stage by stage: what to record at move-in, how to run an active tenancy and its changes, and how to handle move-out and final settlement.',
    category: 'HMO management',
    primaryKeyword: 'HMO tenant management',
    datePublished: '2026-09-28',
    dateModified: '2026-09-28',
    readingMinutes: 10,
    image: {
      src: '/screenshots/residents.png',
      width: 3024,
      height: 1582,
      alt: 'PulseHub Residents screen showing active tenants, deposits, notice periods and check-outs across an HMO',
      label: 'Residents · deposits, notice & check-out',
    },
  },
  {
    slug: 'hmo-rent-tracking',
    title: 'HMO Rent Tracking: Payments and Arrears',
    heading: 'How to Track HMO Rent, Payments and Arrears in the UK',
    description:
      'How to track HMO rent, payments and arrears across multiple properties and rooms: what to record, a simple system that scales, and how to keep balances accurate.',
    excerpt:
      'Why rent tracking gets hard across multiple HMOs, exactly what to record per room and tenant, a step-by-step system, and how to stay on top of arrears.',
    category: 'HMO management',
    primaryKeyword: 'HMO rent tracking',
    datePublished: '2026-09-25',
    dateModified: '2026-09-25',
    readingMinutes: 10,
    image: {
      src: '/screenshots/payments.png',
      width: 3024,
      height: 1570,
      alt: 'PulseHub payments screen showing HMO rent due, part-payments, deposits and overdue balances per room and tenant',
      label: 'Payments · rent, part-payments & arrears',
    },
  },
  {
    slug: 'student-accommodation-management',
    title: 'Student Accommodation Management: UK Guide',
    heading: 'Student Accommodation Management: A Complete Guide for UK Operators',
    description:
      'A practical guide to student accommodation management for UK operators: rooms, residents, rent, occupancy and the software that keeps it all in one place.',
    excerpt:
      'How UK student accommodation is run day to day, what operators need to track across rooms and residents, and how to manage it without spreadsheet sprawl.',
    category: 'Student accommodation',
    primaryKeyword: 'student accommodation management',
    datePublished: '2026-09-23',
    dateModified: '2026-09-23',
    readingMinutes: 10,
    image: {
      src: '/screenshots/residents.png',
      width: 3024,
      height: 1582,
      alt: 'PulseHub resident management screen showing student applications, deposits, notices and check-outs across the letting cycle',
      label: 'Residents · applications & check-outs',
    },
  },
  {
    slug: 'manage-multiple-hmo-properties-without-spreadsheets',
    title: 'Manage Multiple HMOs Without Spreadsheets',
    heading: 'How to Manage Multiple HMO Properties Without Spreadsheets',
    description:
      'Run several HMOs without spreadsheets: what to track per room and tenant, a weekly rhythm to stay on top, and how to move off Excel without losing data.',
    excerpt:
      'Why spreadsheets break once you run more than one HMO, what to track across a portfolio, a repeatable weekly system, and how to move off Excel without losing data.',
    category: 'HMO management',
    primaryKeyword: 'manage multiple HMO properties',
    datePublished: '2026-09-20',
    dateModified: '2026-09-20',
    readingMinutes: 8,
    image: {
      src: '/screenshots/all-properties.png',
      width: 3024,
      height: 1722,
      alt: 'PulseHub All Properties view comparing occupancy, revenue, costs and net profit across an HMO portfolio',
      label: 'All properties · portfolio',
    },
  },
  {
    slug: 'hmo-management-software',
    title: 'HMO Management Software: Features & How to Choose',
    heading: 'HMO Management Software: How to Manage Multiple Properties, Tenants and Rent',
    description:
      'A practical guide to HMO management software for UK landlords: how it handles rooms, tenants, rent, occupancy and multiple properties, and what to look for.',
    excerpt:
      'What HMO management software actually does, how it helps you run rooms, tenants, rent and occupancy across several properties, and how to choose the right system.',
    category: 'HMO management',
    primaryKeyword: 'HMO management software features',
    datePublished: '2026-09-16',
    dateModified: '2026-09-17',
    readingMinutes: 9,
    image: {
      src: '/screenshots/all-properties.png',
      width: 3024,
      height: 1722,
      alt: 'PulseHub multi-property dashboard showing occupancy, revenue, costs and net profit across an HMO portfolio',
      label: 'All properties · portfolio',
    },
  },
]

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}

export function postPath(slug: string) {
  return `${BLOG_BASE}/${slug}`
}

/** Newest first. */
export function sortedBlogPosts() {
  return [...blogPosts].sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1))
}

export function formatBlogDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
