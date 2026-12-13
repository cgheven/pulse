import { SolutionPage } from '@/components/solution-page'
import { pageMetadata } from '@/lib/seo'
import { routes } from '@/lib/navigation'
import { BellRing, Fingerprint, ListChecks, Puzzle } from 'lucide-react'

export const metadata = pageMetadata({
  title: 'Biometric Attendance Software for Hostels',
  description:
    'Log resident check-ins by fingerprint or face at biometric terminals, and optionally alert an emergency contact on a late return. Both are optional add-ons.',
  path: routes.attendance,
})

export default function AttendancePage() {
  return (
    <SolutionPage
      path={routes.attendance}
      title="Biometric Attendance Software for Hostels"
      eyebrow="Biometric Attendance"
      heading="Log Resident Attendance With a Biometric Terminal"
      text="Residents check in and out with a fingerprint or face at a biometric terminal, and each entry is logged automatically against their record. Attendance Terminals is an optional add-on to your PulseHub plan."
      problemHeading="Paper attendance registers do not keep up"
      problem="A signing-in book is easy to skip, hard to search, and tells you nothing in real time. Biometric check-ins record who came and went automatically, so attendance sits with the resident record instead of in a notebook at the gate."
      outcomesHeading="Attendance captured at the door, logged automatically"
      outcomes={[
        {
          icon: Fingerprint,
          title: 'Fingerprint or face check-ins',
          description:
            'Residents check in and out at a biometric terminal, and each check-in is captured automatically, so there is no signing-in book to keep and no entry to type up later.',
        },
        {
          icon: ListChecks,
          title: 'Attendance against each resident',
          description:
            'Every check-in is logged against the resident record, so the history of who came and went lives in the same place you manage rooms, rent and documents.',
        },
        {
          icon: BellRing,
          title: 'Optional late-return alerts',
          description:
            'Late Return Alerts, a separate add-on that works with Attendance Terminals, can automatically alert a resident emergency contact when they return later than expected.',
        },
        {
          icon: Puzzle,
          title: 'Optional add-ons, priced separately',
          description:
            'Attendance Terminals and Late Return Alerts are PulseHub Marketplace add-ons, each billed separately from the core plan rather than included in it.',
        },
      ]}
      faqs={[
        {
          question: 'Is attendance included in my plan?',
          answer:
            'No. Attendance Terminals is an optional add-on from the PulseHub Marketplace, billed separately from the core plan. You can see current plans on the pricing page.',
        },
        {
          question: 'How do residents check in?',
          answer:
            'Residents check in and out with a fingerprint or face at a biometric attendance terminal, and each check-in is logged automatically against their resident record.',
        },
        {
          question: 'What are Late Return Alerts?',
          answer:
            'Late Return Alerts is a separate add-on that works alongside Attendance Terminals. It can automatically alert a resident emergency contact when the resident returns later than expected.',
        },
        {
          question: 'Where is the attendance history kept?',
          answer:
            'Check-ins are recorded against the resident record in PulseHub, so attendance sits with the same profile that holds their room, rent and documents, rather than in a separate register.',
        },
        {
          question: 'How do I start using it?',
          answer:
            'Start a 14-day free trial of PulseHub with no card required, then add Attendance Terminals from the in-app Marketplace. You can also book a demo to see it with your own site in mind.',
        },
      ]}
      ctaHeading="Replace the signing-in book with biometric attendance."
      ctaText="Start a free trial of PulseHub, then add Attendance Terminals from the Marketplace, or book a demonstration first."
    />
  )
}
