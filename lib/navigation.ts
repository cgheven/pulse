export const routes = {
  home: '/',
  features: '/features',
  askPulse: '/ask-pulse',
  aiReceptionist: '/ai-receptionist',
  residentPortal: '/resident-portal-software',
  whatsappReminders: '/whatsapp-rent-reminders',
  mess: '/mess-management-software',
  accounts: '/accounts-cash-book-software',
  attendance: '/biometric-attendance-software',
  pricing: '/pricing',
  lifetime: '/lifetime',
  about: '/about',
  contact: '/contact',
  bookDemo: '/book-demo',
  blog: '/blog',
  guide: '/guide',
  uk: '/uk',
  us: '/us',
  australia: '/australia',
  canada: '/canada',
  newZealand: '/new-zealand',
  singapore: '/singapore',
  malaysia: '/malaysia',
  uae: '/uae',
  pakistan: '/pakistan',
  philippines: '/philippines',
  india: '/india',
  cookies: '/cookie-policy',
  hmo: '/uk-hmo-management-software',
  student: '/student-accommodation-management-software',
  coliving: '/co-living-management-software',
  hostel: '/hostel-management-software',
  guesthouse: '/guesthouse-management-software',
  pg: '/pg-management-software',
  hmoBilling: '/hmo-utility-billing-software',
  sharedHousing: '/property-management-software-for-shared-housing',
} as const

export const solutionLinks = [
  { href: routes.guesthouse, label: 'Guesthouse Management', menuLabel: 'For Guesthouses & Small Hotels' },
  { href: routes.sharedHousing, label: 'Shared Housing', menuLabel: 'Shared & Co-Living Housing' },
  { href: routes.hmo, label: 'HMO Management', menuLabel: 'For HMO Operators' },
  { href: routes.student, label: 'Student Accommodation', menuLabel: 'For Student Accommodation Operators' },
  { href: routes.coliving, label: 'Co-Living Management', menuLabel: 'For Co-living Operators' },
  { href: routes.hostel, label: 'Hostel Management', menuLabel: 'For Hostel Operators' },
  { href: routes.pg, label: 'PG Management', menuLabel: 'For PG & Paying-Guest Operators' },
  { href: routes.hmoBilling, label: 'Utility Billing', menuLabel: 'HMO Bills & Utility Splitting' },
] as const

/** A single top-nav menu entry. `desc` and `badge` are shown in the desktop dropdown. */
export type NavItem = { href: string; label: string; desc?: string; badge?: string }

/**
 * Core product shown in the top-nav "Features" menu, value first. These are the
 * capabilities that sell PulseHub, not every page in the site.
 */
export const featureLinks: NavItem[] = [
  { href: routes.aiReceptionist, label: 'AI Receptionist', desc: 'Answer and book guests 24/7 on WhatsApp' },
  { href: routes.askPulse, label: 'Ask Pulse', desc: 'Ask your property anything, by message', badge: 'New' },
  { href: routes.residentPortal, label: 'Resident Portal', desc: 'Self-service for residents and tenants' },
  { href: routes.whatsappReminders, label: 'WhatsApp Rent Reminders', desc: 'Automatic rent and dues reminders' },
  { href: routes.mess, label: 'Mess Management', desc: 'Meal plans, attendance and mess billing' },
  { href: routes.accounts, label: 'Accounts & Cash Book', desc: 'Money in and out, always reconciled' },
  { href: routes.attendance, label: 'Biometric Attendance', desc: 'Device check-in and check-out' },
]

/**
 * Who PulseHub is for, shown in the top-nav "Who it's for" menu. Each entry points to a real
 * page: Guesthouses & Small Hotels share the guesthouse page, and Dormitories map to the
 * student-accommodation page (there is no separate hotel or dormitory page).
 */
export const audienceLinks: NavItem[] = [
  { href: routes.guesthouse, label: 'Guesthouses & Small Hotels' },
  { href: routes.hostel, label: 'Hostels' },
  { href: routes.student, label: 'Student Accommodation' },
  { href: routes.student, label: 'Dormitories' },
  { href: routes.coliving, label: 'Co-Living' },
  { href: routes.sharedHousing, label: 'Shared Housing' },
  { href: routes.hmo, label: 'HMO Operators' },
  { href: routes.pg, label: 'PG / Paying Guests' },
]
