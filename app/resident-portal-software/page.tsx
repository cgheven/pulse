import { SolutionPage } from '@/components/solution-page'
import { pageMetadata } from '@/lib/seo'
import { routes } from '@/lib/navigation'
import { CalendarDays, KeyRound, MessagesSquare, Receipt, Wifi } from 'lucide-react'

export const metadata = pageMetadata({
  title: 'Resident Portal Software for Shared Housing',
  description:
    'Give every resident a login to view invoices, file complaints, give notice, log leaves and see the WiFi password and mess menu, in one self-service portal.',
  path: routes.residentPortal,
})

export default function ResidentPortalPage() {
  return (
    <SolutionPage
      path={routes.residentPortal}
      title="Resident Portal Software"
      eyebrow="Resident Portal"
      heading="Give Every Resident Their Own Self-Service Login"
      text="Each resident gets their own login the moment they are added, so they can see their invoices, file complaints, give notice, log leaves and find the WiFi password and mess menu without messaging your team."
      problemHeading="Residents message you for everything"
      problem="Rent queries, complaints, notice, leave requests, the WiFi password and this week's menu all land in your WhatsApp and your manager's inbox. A resident portal moves that routine back-and-forth into a space residents can check themselves, so your team answers fewer repeat questions and residents are not left waiting."
      outcomesHeading="What residents can do for themselves"
      outcomes={[
        {
          icon: KeyRound,
          title: 'A login created automatically',
          description:
            'Every resident gets their own portal login the moment they are added to the system. There is no separate setup and nothing for your team to issue by hand.',
        },
        {
          icon: Receipt,
          title: 'See invoices and balances',
          description:
            'Residents can view their own invoices and what they owe, so rent questions become a quick self-check instead of a message to your manager. PulseHub records payments; it is not a payment gateway.',
        },
        {
          icon: MessagesSquare,
          title: 'File complaints and give notice',
          description:
            'Residents can raise a complaint, give notice to vacate and log leaves from the portal, and each one lands with your team with its own record instead of being lost in a chat thread.',
        },
        {
          icon: Wifi,
          title: 'Find the WiFi password and menu',
          description:
            'The WiFi password and the current mess menu sit in the portal, so new residents stop asking for them and your team stops repeating the same reply.',
        },
      ]}
      faqs={[
        {
          question: 'Do residents need to install an app?',
          answer:
            'No. The resident portal is a web login, so residents sign in from their phone or laptop browser. There is no app store download to manage.',
        },
        {
          question: 'How does a resident get access?',
          answer:
            'Every resident is given their own login credentials automatically as soon as they are added to PulseHub, so access is part of admission rather than a separate step.',
        },
        {
          question: 'What can a resident see and do in the portal?',
          answer:
            'A resident can view their invoices, file complaints, give notice to vacate, add leaves, see the WiFi password and see the mess menu. It is a self-service portal for their own stay, not a view of other residents or your operations.',
        },
        {
          question: 'Can residents pay rent through the portal?',
          answer:
            'PulseHub records payments and keeps each resident invoice and balance visible, but it is not a payment gateway. Residents pay you the way they already do, and the portal shows what is invoiced and outstanding.',
        },
        {
          question: 'Does the portal replace WhatsApp and the complaint QR codes?',
          answer:
            'It sits alongside them. The portal gives residents a logged-in home for invoices, complaints, notice, leaves, the WiFi password and the menu. Your existing channels can keep working for anyone who prefers them.',
        },
        {
          question: 'Is the resident portal available on every plan?',
          answer:
            'The resident portal is part of the PulseHub platform. Start a 14-day free trial with no card required, or book a demo and we will walk you through it with your own operation in mind.',
        },
      ]}
      demo={{
        videoId: 'oh9SI6RSbUQ',
        videoTitle: 'PulseHub resident portal demo',
        heading: 'See the resident portal in action',
        subtitle:
          'A short walkthrough of what a resident sees when they log in: invoices, complaints, notice, leaves, the WiFi password and the mess menu.',
        name: 'How to use your PulseHub resident portal: student and tenant guide',
        description:
          'A walkthrough of the PulseHub resident portal, where a resident logs in to view their invoices, file complaints, give notice, log leaves, and find the WiFi password and mess menu.',
        uploadDate: '2026-12-05',
      }}
      ctaHeading="Give your residents a portal, and give your team fewer repeat questions."
      ctaText="Start a free trial, or book a demonstration to see the resident portal with your own operation in mind."
      relatedGuide={{
        href: '/blog/resident-portal-dormitory-philippines',
        label: 'How a resident portal works for dormitories and shared housing',
      }}
    />
  )
}
