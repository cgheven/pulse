import { SolutionPage } from '@/components/solution-page'
import { pageMetadata } from '@/lib/seo'
import { routes } from '@/lib/navigation'
import { Gauge, Puzzle, Receipt, Send } from 'lucide-react'

export const metadata = pageMetadata({
  title: 'WhatsApp Rent Reminders and Payment Receipts',
  description:
    'Send residents automatic rent reminders on WhatsApp before and after rent is due, and share receipts by a WhatsApp-safe link. An optional PulseHub add-on.',
  path: routes.whatsappReminders,
})

export default function WhatsappRemindersPage() {
  return (
    <SolutionPage
      path={routes.whatsappReminders}
      title="WhatsApp Rent Reminders and Payment Receipts"
      eyebrow="WhatsApp Reminders"
      heading="Remind Residents About Rent on WhatsApp, Automatically"
      text="Send residents automatic rent reminders on WhatsApp before rent is due and when it falls overdue, with a sensible cap so no one is spammed. WhatsApp Reminders is an optional add-on to your PulseHub plan."
      problemHeading="Chasing rent by hand does not scale"
      problem="When every reminder is a message you type yourself, late rent turns into a daily job: who to chase, who you already messaged, who paid since. Automatic reminders take that routine off your plate so residents hear about rent on time and your team stops tracking who still needs a nudge."
      outcomesHeading="Reminders and receipts, without the manual chasing"
      outcomes={[
        {
          icon: Send,
          title: 'Automatic reminders over WhatsApp',
          description:
            'Residents are reminded about rent on WhatsApp before it is due and when it is overdue, from your PulseHub data, so no one has to send each message by hand.',
        },
        {
          icon: Gauge,
          title: 'A cap so residents are not spammed',
          description:
            'There is a hard limit on how many times a resident is chased, so reminders stay useful and your residents are not buried in messages.',
        },
        {
          icon: Receipt,
          title: 'Share receipts and invoices on WhatsApp',
          description:
            'PulseHub generates numbered receipt PDFs and single-use, WhatsApp-safe links to a resident invoice or receipt, so you can send proof of payment without exposing anyone else’s data. This is part of core PulseHub.',
        },
        {
          icon: Puzzle,
          title: 'An optional add-on, priced separately',
          description:
            'WhatsApp Reminders is a Marketplace add-on, not part of the core plan. PulseHub records payments and shows what is due or paid; it is not a payment gateway.',
        },
      ]}
      faqs={[
        {
          question: 'Is WhatsApp Reminders included in my plan?',
          answer:
            'No. WhatsApp Reminders is an optional add-on from the PulseHub Marketplace, billed separately from the core plan. You can see current plans on the pricing page.',
        },
        {
          question: 'What exactly does the add-on do?',
          answer:
            'It sends residents automatic rent reminders over WhatsApp, drawn from your PulseHub rent data, before rent is due and when it is overdue, with a cap on how often a resident is chased.',
        },
        {
          question: 'Will it spam my residents?',
          answer:
            'No. There is a hard limit on how many reminders a resident receives for a balance, so the messages stay useful rather than becoming a stream of chases.',
        },
        {
          question: 'Can residents pay rent from the reminder?',
          answer:
            'PulseHub records payments and keeps each resident balance and receipt visible, but it is not a payment gateway. A reminder or shared link shows the invoice or receipt, and residents pay you the way they already do.',
        },
        {
          question: 'Can I send rent receipts on WhatsApp too?',
          answer:
            'Yes. PulseHub generates numbered receipt PDFs and single-use, WhatsApp-safe links to an invoice or receipt, which is part of core PulseHub. The paid add-on is specifically the automatic WhatsApp reminders.',
        },
        {
          question: 'How do I start using it?',
          answer:
            'Start a 14-day free trial of PulseHub with no card required, then add WhatsApp Reminders from the in-app Marketplace. You can also book a demo to see it with your own operation in mind.',
        },
      ]}
      ctaHeading="Let the reminders chase rent, so your team does not have to."
      ctaText="Start a free trial of PulseHub, then add WhatsApp Reminders from the Marketplace, or book a demonstration first."
      relatedGuide={{
        href: '/blog/rent-collection-software',
        label: 'Rent collection software for shared accommodation',
      }}
    />
  )
}
