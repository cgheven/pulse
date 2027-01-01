export const screenshots = {
  dashboard: {
    src: '/screenshots/dashboard.png',
    width: 3020,
    height: 1612,
    alt: 'PulseHub accommodation management dashboard showing rent collection and business performance',
  },
  aiReceptionistChat: {
    src: '/screenshots/ai-receptionist-guest.png',
    width: 736,
    height: 1200,
    alt: 'WhatsApp chat where the PulseHub AI Receptionist for Maple House Guesthouse answers a guest about room availability and nightly rates and sends a booking link',
  },
  aiPropertyAssistantChat: {
    src: '/screenshots/ai-property-assistant.png',
    width: 744,
    height: 1200,
    alt: 'WhatsApp chat where the PulseHub AI Property Assistant lists today\u2019s guest checkouts and sends checkout reminders to the front desk',
  },
  payments: {
    src: '/screenshots/payments.png',
    width: 3024,
    height: 1570,
    alt: 'PulseHub payments screen showing rent, utility charges, and payment statuses',
  },
  properties: {
    src: '/screenshots/all-properties.png',
    width: 3024,
    height: 1722,
    alt: 'PulseHub multi-property dashboard showing occupancy, revenue, costs, and net profit',
  },
  residents: {
    src: '/screenshots/residents.png',
    width: 3024,
    height: 1582,
    alt: 'PulseHub resident management screen showing applications, deposits, notices, and check-outs',
  },
  residentsWaiting: {
    src: '/screenshots/residents-waiting.png',
    width: 3010,
    height: 1562,
    alt: 'PulseHub Residents screen on the waiting list, showing incoming tenants with move-in dates, deposits received and an activate action',
  },
  complaints: {
    src: '/screenshots/complaints.png',
    width: 3018,
    height: 1716,
    alt: 'PulseHub complaints screen showing maintenance requests and resolution statuses',
  },
  website: {
    src: '/screenshots/uk-website.png',
    width: 1814,
    height: 1692,
    alt: 'A public PulseHub property website showing rooms with photos, monthly rent in pounds, available seats, amenities, a WhatsApp button and a join waitlist button',
  },
  invoice: {
    src: '/screenshots/invoice.png',
    width: 1232,
    height: 1504,
    alt: 'A PulseHub resident invoice showing monthly rent and metered electricity charges with the total amount due in pounds',
  },
  receipt: {
    src: '/screenshots/payment-receipt.png',
    width: 1118,
    height: 1512,
    alt: 'A PulseHub payment receipt showing the receipt number, payment method, a rent and electricity breakdown, and the total paid in pounds',
  },
  checkout: {
    src: '/screenshots/checkout.png',
    width: 990,
    height: 1560,
    alt: 'The PulseHub check-out screen calculating a resident final electricity charge from meter readings and settling it against the deposit to show the refund due',
  },
} as const

/** Real product screenshots from the Pakistan market (rupee pricing, AC and kitchen billing). */
export const pakistanScreenshots = {
  dashboard: {
    src: '/screenshots/pk-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Pakistan hostel dashboard showing net profit, rent collected, outstanding dues, AC units, kitchen costs and staff salaries in rupees',
  },
  spaces: {
    src: '/screenshots/pk-spaces.png',
    width: 2990,
    height: 1720,
    alt: 'PulseHub Spaces screen showing hostel rooms with room type, capacity, monthly rent in rupees and AC status',
  },
  tenants: {
    src: '/screenshots/pk-tenants.png',
    width: 3016,
    height: 1712,
    alt: 'PulseHub Tenants screen showing active residents, waiting list, deposits, notice periods and check-out, with CNIC and phone search',
  },
  payments: {
    src: '/screenshots/pk-payments.png',
    width: 3024,
    height: 1722,
    alt: 'PulseHub Payments screen showing monthly rent collection in rupees, AC billing, paid and pending status and WhatsApp receipts',
  },
  branches: {
    src: '/screenshots/pk-branches.png',
    width: 3024,
    height: 1652,
    alt: 'PulseHub All Branches view comparing occupancy, collections, pending dues, deposits, costs and net profit across hostels',
  },
  website: {
    src: '/screenshots/pk-website.png',
    width: 1818,
    height: 1616,
    alt: 'A public PulseHub hostel website showing rooms with photos, monthly rent in rupees, available seats, amenities, a WhatsApp button and a join waitlist button',
  },
  invoice: {
    src: '/screenshots/pk-invoice.png',
    width: 1104,
    height: 1526,
    alt: 'A PulseHub hostel invoice in rupees showing monthly rent and metered AC charges with the total amount due',
  },
  receipt: {
    src: '/screenshots/pk-payment-receipt.png',
    width: 996,
    height: 1506,
    alt: 'A PulseHub payment receipt in rupees showing the receipt number, payment method, a rent and AC charges breakdown, and the total paid',
  },
  checkout: {
    src: '/screenshots/pk-checkout.png',
    width: 670,
    height: 1578,
    alt: 'The PulseHub check-out screen pro-rating a resident final month, settling outstanding dues against the deposit, and showing the amount to collect or refund in rupees',
  },
} as const

/** Real product screenshots from the Philippines market (peso pricing, meal and AC billing, multi-branch). */
export const philippinesScreenshots = {
  dashboard: {
    src: '/screenshots/ph-dashboard.png',
    width: 3024,
    height: 1600,
    alt: 'PulseHub Philippines dormitory dashboard showing net profit, rent collected, outstanding dues, electricity units, kitchen costs and staff salaries in pesos',
  },
  spaces: {
    src: '/screenshots/ph-spaces.png',
    width: 3024,
    height: 1700,
    alt: 'PulseHub Spaces screen showing dormitory rooms with room type, capacity, monthly rent in pesos and AC status',
  },
  residents: {
    src: '/screenshots/ph-residents.png',
    width: 3024,
    height: 1714,
    alt: 'PulseHub Residents screen showing active residents, waiting list, deposits, notice periods and check-out, with phone and ID search',
  },
  payments: {
    src: '/screenshots/ph-payments.png',
    width: 3024,
    height: 1716,
    alt: 'PulseHub Payments screen showing monthly rent collection in pesos, meal and AC billing, paid, pending and partial status and WhatsApp receipts',
  },
  branches: {
    src: '/screenshots/ph-branches.png',
    width: 3024,
    height: 1726,
    alt: 'PulseHub All Branches view comparing occupancy, collections, pending dues, deposits, costs and net profit across dormitory branches in Makati, Quezon City and Cebu',
  },
  website: {
    src: '/screenshots/ph-website.png',
    width: 1628,
    height: 1710,
    alt: 'A public PulseHub dormitory website showing rooms with photos, monthly rent in pesos, available seats, amenities, a WhatsApp button and a join waitlist button',
  },
  invoice: {
    src: '/screenshots/ph-invoice.png',
    width: 1330,
    height: 1516,
    alt: 'A PulseHub dormitory invoice in pesos showing monthly rent and food charges with the total amount due',
  },
  receipt: {
    src: '/screenshots/ph-payment-receipt.png',
    width: 1178,
    height: 1460,
    alt: 'A PulseHub payment receipt in pesos showing the receipt number, payment method, a rent and food charges breakdown, and the total paid',
  },
  checkout: {
    src: '/screenshots/ph-checkout.png',
    width: 1340,
    height: 1396,
    alt: 'The PulseHub check-out screen settling a resident deposit against any dues and showing the refund due in pesos',
  },
} as const

/** Real product screenshots from the India market (rupee pricing, metered electricity billing, multi-city branches). */
export const indiaScreenshots = {
  dashboard: {
    src: '/screenshots/in-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub India PG and hostel dashboard showing net profit, rent collected, outstanding dues, electricity units, kitchen costs and staff salaries in rupees',
  },
  spaces: {
    src: '/screenshots/in-spaces.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Spaces screen showing PG rooms with room type, capacity, monthly rent in rupees, AC and attached-washroom status',
  },
  residents: {
    src: '/screenshots/in-residents.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen showing active residents, waiting list, deposits, notice periods and check-out, with phone and ID search',
  },
  payments: {
    src: '/screenshots/in-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in rupees, metered electricity billing, paid, pending and overdue status and WhatsApp receipts',
  },
  branches: {
    src: '/screenshots/in-branches.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub all-branches overview comparing occupancy, collections, pending dues, deposits, costs and net profit across PGs in Bengaluru, Pune and Hyderabad',
  },
  reports: {
    src: '/screenshots/in-reports.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Reports screen showing income, expenses, profit, payments collected and expense breakdown with PDF and Excel export, in rupees',
  },
  website: {
    src: '/screenshots/in-website.png',
    width: 2014,
    height: 1340,
    alt: 'A public PulseHub PG website showing rooms with photos, monthly rent in rupees, available seats, amenities like meals, WiFi and power backup, a WhatsApp button and a join waitlist button',
  },
  memberLedger: {
    src: '/screenshots/in-member-ledger.png',
    width: 1024,
    height: 1396,
    alt: 'A resident payment timeline in PulseHub showing rent, food and metered electricity charges, part-payments, a security deposit held, notices and check-out, in rupees',
  },
  invoice: {
    src: '/screenshots/in-invoice.png',
    width: 1104,
    height: 1331,
    alt: 'A PulseHub PG invoice in rupees showing monthly rent and metered electricity charges with the total amount due',
  },
  receipt: {
    src: '/screenshots/in-payment-receipt.png',
    width: 996,
    height: 1336,
    alt: 'A PulseHub payment receipt in rupees showing the receipt number, payment method, bank account, a rent and electricity breakdown, and the total paid',
  },
  checkout: {
    src: '/screenshots/in-checkout.png',
    width: 515,
    height: 1331,
    alt: 'The PulseHub check-out screen pro-rating a resident final month by nights stayed, settling outstanding dues against the deposit, and showing the refund due in rupees',
  },
} as const

/** Real product screenshots from the US market (dollar pricing). Reusable across the dollar cluster. */
export const usScreenshots = {
  dashboard: {
    src: '/screenshots/us-dashboard.png',
    width: 3024,
    height: 1700,
    alt: 'PulseHub US dashboard showing net profit, rent collected, outstanding dues and electricity units for the month in US dollars',
  },
  payments: {
    src: '/screenshots/us-payments.png',
    width: 3024,
    height: 1700,
    alt: 'PulseHub Payments screen showing monthly rent collection in US dollars, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  allProperties: {
    src: '/screenshots/us-all-properties.png',
    width: 3024,
    height: 1700,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several US properties in dollars',
  },
  tenants: {
    src: '/screenshots/us-tenants.png',
    width: 3024,
    height: 1700,
    alt: 'PulseHub Residents screen showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  complaints: {
    src: '/screenshots/us-complaints.png',
    width: 3024,
    height: 1700,
    alt: 'PulseHub Complaints screen showing resident maintenance requests with their status and history',
  },
  feedback: {
    src: '/screenshots/us-feedback.png',
    width: 3024,
    height: 1700,
    alt: 'PulseHub Feedback screen showing private resident ratings for room, cleanliness, staff and facilities',
  },
  advanceBooking: {
    src: '/screenshots/us-advance-booking.png',
    width: 3024,
    height: 1700,
    alt: 'PulseHub advance booking and waiting list screen showing incoming residents with move-in dates and deposits received',
  },
  reconciliation: {
    src: '/screenshots/us-reconciliation.png',
    width: 3024,
    height: 1700,
    alt: 'PulseHub reconciliation screen matching recorded payments against bank deposits in US dollars',
  },
  invoice: {
    src: '/screenshots/us-invoice.png',
    width: 1837,
    height: 2280,
    alt: 'A PulseHub resident invoice in US dollars showing monthly rent and a metered electricity charge with the total amount due',
  },
  receipt: {
    src: '/screenshots/us-payment-receipt.png',
    width: 1648,
    height: 2299,
    alt: 'A PulseHub payment receipt in US dollars showing the receipt number, payment method, a rent and electricity breakdown, and the total paid',
  },
  checkout: {
    src: '/screenshots/us-checkout.png',
    width: 960,
    height: 2176,
    alt: 'The PulseHub check-out screen calculating a resident final electricity charge, settling outstanding dues against the deposit, and showing the amount to collect or refund in US dollars',
  },
  memberLedger: {
    src: '/screenshots/us-member-ledger.png',
    width: 1024,
    height: 2632,
    alt: 'A resident payment timeline in PulseHub showing rent and electricity charges, part-payments, a deposit held, notices and check-out, in US dollars',
  },
  website: {
    src: '/screenshots/us-website.png',
    width: 1920,
    height: 2040,
    alt: 'A public PulseHub property listing page showing rooms with photos, monthly rent, available beds, amenities, a message button and a join-waitlist button',
  },
} as const

/** Real product screenshots from the Malaysia market (ringgit pricing). */
export const malaysiaScreenshots = {
  dashboard: {
    src: '/screenshots/my-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Malaysia dashboard showing net profit, rent collected, outstanding dues and electricity units for the month in ringgit',
  },
  tenants: {
    src: '/screenshots/my-tenants.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  payments: {
    src: '/screenshots/my-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in ringgit, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  allProperties: {
    src: '/screenshots/my-all-properties.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several Malaysian properties in ringgit',
  },
  complaints: {
    src: '/screenshots/my-complaints.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Complaints screen showing resident maintenance requests with their status and history',
  },
  website: {
    src: '/screenshots/my-website.png',
    width: 2048,
    height: 2676,
    alt: 'A public PulseHub property listing page showing rooms with photos, monthly rent, available beds, amenities, a message button and a join-waitlist button',
  },
} as const

/** Real product screenshots from the UAE market (dirham pricing). */
export const uaeScreenshots = {
  dashboard: {
    src: '/screenshots/ae-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub UAE dashboard showing net profit, rent collected, outstanding dues and electricity units for the month in dirhams',
  },
  tenants: {
    src: '/screenshots/ae-tenants.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  payments: {
    src: '/screenshots/ae-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in dirhams, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  allProperties: {
    src: '/screenshots/ae-all-properties.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several UAE properties in dirhams',
  },
  complaints: {
    src: '/screenshots/ae-complaints.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Complaints screen showing resident maintenance requests with their status and history',
  },
  website: {
    src: '/screenshots/ae-website.png',
    width: 2048,
    height: 2676,
    alt: 'A public PulseHub property listing page showing rooms with photos, monthly rent, available beds, amenities, a message button and a join-waitlist button',
  },
} as const

/** Real product screenshots from the Bangladesh market (taka pricing). */
export const bangladeshScreenshots = {
  dashboard: {
    src: '/screenshots/bd-dashboard.png',
    width: 2880,
    height: 1800,
    alt: 'PulseHub hostel dashboard for a Bangladesh property showing net profit, rent collected, outstanding dues and kitchen costs in taka',
  },
  payments: {
    src: '/screenshots/bd-payments.png',
    width: 2880,
    height: 1800,
    alt: 'PulseHub Payments screen showing monthly rent collection in taka, with rent per resident and paid, pending and electricity status, plus WhatsApp receipts',
  },
  residents: {
    src: '/screenshots/bd-residents.png',
    width: 2880,
    height: 1800,
    alt: 'PulseHub Residents screen showing active residents, the waiting list, available beds, deposits in taka and notice periods, with name and phone search',
  },
} as const

/** Real product screenshots from the Nigeria market (naira pricing). */
export const nigeriaScreenshots = {
  dashboard: {
    src: '/screenshots/ng-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Nigeria hostel dashboard showing net profit, rent collected, outstanding dues, electricity units, kitchen costs and staff salaries in naira',
  },
  payments: {
    src: '/screenshots/ng-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in naira, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  tenants: {
    src: '/screenshots/ng-tenants.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen for a Nigerian hostel showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  allProperties: {
    src: '/screenshots/ng-all-properties.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several Nigerian hostels in naira',
  },
} as const

/** Real product screenshots from the Kenya market (shilling pricing). */
export const kenyaScreenshots = {
  dashboard: {
    src: '/screenshots/ke-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Kenya hostel dashboard showing net profit, rent collected, outstanding dues, electricity units, kitchen costs and staff salaries in shillings',
  },
  payments: {
    src: '/screenshots/ke-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in Kenyan shillings, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  tenants: {
    src: '/screenshots/ke-tenants.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen for a Kenyan hostel showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  allProperties: {
    src: '/screenshots/ke-all-properties.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several Kenyan hostels in shillings',
  },
} as const

/** Real product screenshots from the South Africa market (rand pricing). */
export const southAfricaScreenshots = {
  dashboard: {
    src: '/screenshots/za-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub South Africa student accommodation dashboard showing net profit, rent collected, outstanding dues, electricity units, costs and staff salaries in rand',
  },
  payments: {
    src: '/screenshots/za-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in rand, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  tenants: {
    src: '/screenshots/za-tenants.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen for South African student accommodation showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  allProperties: {
    src: '/screenshots/za-all-properties.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several South African properties in rand',
  },
} as const

/** Real product screenshots from the Ireland market (euro pricing). */
export const irelandScreenshots = {
  dashboard: {
    src: '/screenshots/ie-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Ireland student accommodation dashboard showing net profit, rent collected, outstanding dues, electricity units, costs and staff salaries in euro',
  },
  payments: {
    src: '/screenshots/ie-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in euro, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  tenants: {
    src: '/screenshots/ie-tenants.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen for Irish student accommodation showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  allProperties: {
    src: '/screenshots/ie-all-properties.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several Irish properties in euro',
  },
} as const

/** Real product screenshots from the Saudi Arabia market (riyal pricing). */
export const saudiScreenshots = {
  dashboard: {
    src: '/screenshots/sa-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Saudi Arabia labour accommodation dashboard showing net profit, rent collected, outstanding dues, electricity units, costs and staff salaries in riyal',
  },
  payments: {
    src: '/screenshots/sa-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in Saudi riyal, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  tenants: {
    src: '/screenshots/sa-tenants.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen for Saudi labour accommodation showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  allProperties: {
    src: '/screenshots/sa-all-properties.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several Saudi properties in riyal',
  },
} as const

/** Real product screenshots from the Indonesia market (rupiah pricing). */
export const indonesiaScreenshots = {
  dashboard: {
    src: '/screenshots/id-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Indonesia kos dashboard showing net profit, rent collected, outstanding dues, electricity units, kitchen costs and staff salaries in rupiah',
  },
  payments: {
    src: '/screenshots/id-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in rupiah, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  tenants: {
    src: '/screenshots/id-tenants.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen for an Indonesian kos showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  allProperties: {
    src: '/screenshots/id-all-properties.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several Indonesian kos in rupiah',
  },
} as const

/** Real product screenshots from the Nepal market (rupee pricing). */
export const nepalScreenshots = {
  dashboard: {
    src: '/screenshots/np-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Nepal hostel dashboard showing net profit, rent collected, outstanding dues, electricity units, kitchen costs and staff salaries in rupees',
  },
  payments: {
    src: '/screenshots/np-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in Nepalese rupees, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  tenants: {
    src: '/screenshots/np-tenants.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen for a Nepali hostel showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  allProperties: {
    src: '/screenshots/np-all-properties.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several Nepali hostels in rupees',
  },
} as const

/** Real product screenshots from the Ghana market (cedi pricing). */
export const ghanaScreenshots = {
  dashboard: {
    src: '/screenshots/gh-dashboard.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Ghana hostel dashboard showing net profit, rent collected, outstanding dues, electricity units, kitchen costs and staff salaries in cedis',
  },
  payments: {
    src: '/screenshots/gh-payments.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Payments screen showing monthly rent collection in Ghana cedis, with rent and metered electricity charged per resident and paid, unpaid and partial status',
  },
  tenants: {
    src: '/screenshots/gh-tenants.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub Residents screen for a Ghanaian hostel showing active residents, the waiting list, deposits, notice periods and check-out, with name and phone search',
  },
  allProperties: {
    src: '/screenshots/gh-all-properties.png',
    width: 3024,
    height: 1650,
    alt: 'PulseHub All Properties view comparing occupancy, collections, pending dues, deposits, costs and net profit across several Ghanaian hostels in cedis',
  },
} as const

/**
 * Real UK operator screenshots (Kestrel Living demo, Dec 2026): £ currency, English
 * property names, and the England compliance tracker. Used for first-hand evidence in
 * UK-facing blog posts. Desktop renders are 2880x1800.
 */
export const ukScreenshots = {
  compliance: {
    src: '/screenshots/uk-compliance.png',
    width: 2880,
    height: 1800,
    alt: 'PulseHub Compliance screen for a UK HMO tracking gas safety, EICR, EPC, fire risk assessment, fire alarm and emergency lighting deadlines, with overdue, expiring soon and up-to-date counts and a not-legal-advice note',
  },
  dashboard: {
    src: '/screenshots/uk-dashboard.png',
    width: 2880,
    height: 1800,
    alt: 'PulseHub dashboard for a UK HMO in pounds showing rent collected, outstanding, occupancy and profit this month',
  },
  complaints: {
    src: '/screenshots/uk-complaints.png',
    width: 2880,
    height: 1800,
    alt: 'PulseHub Complaints screen showing maintenance requests and issues with open, in-progress and resolved status, each tagged to a room and resident with resolution notes',
  },
  spaces: {
    src: '/screenshots/uk-spaces.png',
    width: 2880,
    height: 1800,
    alt: 'PulseHub Spaces screen showing rooms and beds in a UK HMO with occupancy and per-bed rent',
  },
  mobileDashboard: {
    src: '/screenshots/uk-m-dashboard.png',
    width: 1170,
    height: 2532,
    alt: 'PulseHub dashboard on a phone for a UK HMO in pounds, showing rent collected, outstanding, occupancy and profit this month',
  },
  mobilePayments: {
    src: '/screenshots/uk-m-payments.png',
    width: 1170,
    height: 2532,
    alt: 'PulseHub rent and payments screen on a phone, showing who has paid and who is outstanding with remind and record actions',
  },
  mobileResidents: {
    src: '/screenshots/uk-m-residents.png',
    width: 1170,
    height: 2532,
    alt: 'PulseHub residents screen on a phone, listing current residents with room, status and balance',
  },
  mobileComplaints: {
    src: '/screenshots/uk-m-complaints.png',
    width: 1170,
    height: 2532,
    alt: 'PulseHub complaints screen on a phone, showing maintenance requests tagged to rooms and residents with open, in-progress and resolved status',
  },
  mobileCompliance: {
    src: '/screenshots/uk-m-compliance.png',
    width: 1170,
    height: 2532,
    alt: 'PulseHub compliance screen on a phone for a UK HMO, tracking gas safety, EICR, EPC and fire safety deadlines',
  },
  mobileSpaces: {
    src: '/screenshots/uk-m-spaces.png',
    width: 1170,
    height: 2532,
    alt: 'PulseHub spaces screen on a phone, showing rooms and beds in a UK HMO with occupancy and per-bed rent',
  },
} as const
