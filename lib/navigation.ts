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
  pg: '/pg-management-software',
  hmoBilling: '/hmo-utility-billing-software',
  sharedHousing: '/property-management-software-for-shared-housing',
} as const

export const solutionLinks = [
  { href: routes.sharedHousing, label: 'Shared Housing', menuLabel: 'Shared & Co-Living Housing' },
  { href: routes.hmo, label: 'HMO Management', menuLabel: 'For HMO Operators' },
  { href: routes.student, label: 'Student Accommodation', menuLabel: 'For Student Accommodation Operators' },
  { href: routes.coliving, label: 'Co-Living Management', menuLabel: 'For Co-living Operators' },
  { href: routes.hostel, label: 'Hostel Management', menuLabel: 'For Hostel Operators' },
  { href: routes.pg, label: 'PG Management', menuLabel: 'For PG & Paying-Guest Operators' },
  { href: routes.hmoBilling, label: 'Utility Billing', menuLabel: 'HMO Bills & Utility Splitting' },
] as const

// About lives in the footer to keep the top nav breathable; Contact is also
// in the top nav so visitors can always reach us in one click.
// `highlight` items get a sparkle + "New" badge in the header to draw attention.
export const primaryNav: { href: string; label: string; highlight?: boolean }[] = [
  { href: routes.askPulse, label: 'Ask Pulse AI', highlight: true },
  { href: routes.features, label: 'Features' },
  { href: routes.pricing, label: 'Pricing' },
  { href: routes.contact, label: 'Contact' },
]
