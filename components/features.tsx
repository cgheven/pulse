import { Banknote, BarChart3, BedDouble, Bell, Building2, CreditCard, EyeOff, FileText, Landmark, LayoutGrid, Receipt, ScrollText, Shield, Smartphone, Users, Wallet, Wrench, Zap } from 'lucide-react'

/**
 * Capability groups used by the /features page. The homepage no longer renders a
 * feature card grid. The product videos and screenshots carry that story.
 */
export const featureGroups = [
  {
    id: 'rooms',
    heading: 'Property, Rooms and Occupancy',
    subtitle: 'See the layout of each site and which rooms and beds are occupied, available or allocated.',
    columns: 'two' as const,
    items: [
      {
        icon: BedDouble,
        title: 'Rooms and Beds',
        description: 'Organise properties, floors, rooms and beds.',
      },
      {
        icon: LayoutGrid,
        title: 'Occupancy',
        description: 'See which rooms and beds are occupied or available.',
      },
    ],
  },
  {
    id: 'residents',
    heading: 'Resident Records and Member History',
    subtitle: 'Each person’s profile, documents and history, separate from property rent collection.',
    columns: 'three' as const,
    items: [
      {
        icon: Users,
        title: 'Resident Records',
        description: 'Profiles, payment records and communication history.',
      },
      {
        icon: FileText,
        title: 'Documents and Tenancy Details',
        description: 'Tenancy information stored with the resident record.',
      },
      {
        icon: Smartphone,
        title: 'Resident Portal',
        description: 'Each resident gets a login to view invoices, file complaints, give notice, and see the WiFi password and mess menu.',
      },
    ],
  },
  {
    id: 'payments',
    heading: 'Rent and Payments',
    subtitle: 'What is due, paid or outstanding: the rent screen, not the member timeline.',
    columns: 'three' as const,
    items: [
      {
        icon: CreditCard,
        title: 'Rent and Payment Tracking',
        description: 'Schedules, receipts, partial payments and overdue balances.',
      },
      {
        icon: Landmark,
        title: 'Deposits',
        description: 'Deposits kept visible with other payment activity.',
      },
      {
        icon: Bell,
        title: 'Payment Reminders',
        description: 'Upcoming and overdue rent reminders.',
      },
    ],
  },
  {
    id: 'operations',
    heading: 'Maintenance and Shared Costs',
    subtitle: 'Log issues through to resolution, and allocate shared bills.',
    columns: 'two' as const,
    items: [
      {
        icon: Wrench,
        title: 'Maintenance and Complaints',
        description: 'Complaints and maintenance requests, with progress and history.',
      },
      {
        icon: Zap,
        title: 'Utility Metering and Bill Allocation',
        description: 'Record per-room electricity readings, split charges between residents by their join dates, and allocate recurring bills like water, gas and broadband.',
      },
    ],
  },
  {
    id: 'money',
    heading: 'Accounts, Expenses and Staff Pay',
    subtitle: 'The money side of the operation, kept next to the rent you collect.',
    columns: 'three' as const,
    items: [
      {
        icon: Wallet,
        title: 'Accounts and Cash Book',
        description: 'Bank, cash and wallet accounts with running balances, transfers between them and a ledger per account.',
      },
      {
        icon: Receipt,
        title: 'Expenses and Receipts',
        description: 'Expenses recorded by category with receipts, shown against income on your reports.',
      },
      {
        icon: Banknote,
        title: 'Staff and Salary',
        description: 'Staff records with salaries and salary advances, where an advance is paid now and recovered from later pay.',
      },
    ],
  },
  {
    id: 'portfolio',
    heading: 'Reporting and Multiple Properties',
    subtitle: 'The dashboard shows the selected property. Switch site from the header, or compare sites in All Properties.',
    columns: 'two' as const,
    items: [
      {
        icon: BarChart3,
        title: 'Reports and Financial Insights',
        description: 'Occupancy, collections, balances, expenses and performance.',
      },
      {
        icon: Building2,
        title: 'Property Switcher and All Properties',
        description: 'Switch the selected site, or compare occupancy, collections, costs and profit. Plans allow 1, 3 or 10 properties.',
      },
    ],
  },
  {
    id: 'security',
    heading: 'Security, Access and Control',
    subtitle: 'Who can reach what, and a record of what changed.',
    columns: 'three' as const,
    items: [
      {
        icon: Shield,
        title: 'Role-Based Team Access',
        description: 'Managers and partners get access scoped to the right property, checked on the server for every action.',
      },
      {
        icon: ScrollText,
        title: 'Audit Trail',
        description: 'A record of changes across the account, part of the platform data-protection and data-rights tools.',
      },
      {
        icon: EyeOff,
        title: 'Private Mode',
        description: 'Hide every amount on screen with one tap, for when you are not the only one looking.',
      },
    ],
  },
]
