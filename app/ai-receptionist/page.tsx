import { SolutionPage } from '@/components/solution-page'
import { pageMetadata } from '@/lib/seo'
import { routes } from '@/lib/navigation'
import { BellRing, Clock, Home, UserPlus } from 'lucide-react'

export const metadata = pageMetadata({
  title: 'AI Receptionist for Hostels, HMOs and Hotels',
  description:
    'A 24/7 WhatsApp AI receptionist that answers prospect enquiries with live availability and pricing, captures and qualifies leads, and hands off to your team.',
  path: routes.aiReceptionist,
})

export default function AiReceptionistPage() {
  return (
    <SolutionPage
      path={routes.aiReceptionist}
      title="AI Receptionist for Hostels, HMOs and Hotels"
      eyebrow="AI Receptionist"
      heading="A 24/7 AI Receptionist That Answers Every Enquiry"
      text="When a prospect messages about a room, the AI receptionist replies on WhatsApp day or night with your live availability and real prices, captures them as a lead, and tells them when a bed frees up. Built for hostels, PGs, HMOs, guesthouses and hotels, it comes two ways: as its own plan if answering leads is all you need, or built into every Full PMS plan at no extra cost."
      problemHeading="Enquiries arrive at all hours, then go cold"
      problem="A prospect messages at eleven at night asking whether you have a bed and what it costs. If no one replies until the morning, they have usually messaged the next place already. A receptionist that answers instantly, around the clock, from your live data turns those enquiries into leads instead of losing them."
      outcomesHeading="Every enquiry answered, captured and followed up"
      outcomes={[
        {
          icon: Clock,
          title: 'Answers every enquiry, 24/7',
          description:
            'Prospects who message on WhatsApp get an instant reply at any hour, so no enquiry waits until morning and no one is left on read.',
        },
        {
          icon: Home,
          title: 'Live availability and real prices',
          description:
            'The receptionist answers from your property data, so a prospect hears which beds are actually free and what they really cost, not a stale brochure figure.',
        },
        {
          icon: UserPlus,
          title: 'Captures and qualifies leads',
          description:
            'It collects the prospect details and what they are looking for and records them as a lead, so your team picks up a qualified enquiry rather than a cold number.',
        },
        {
          icon: BellRing,
          title: 'Notifies on availability, hands off to you',
          description:
            'If you are full, it can tell a waiting prospect when a bed frees up, and it hands the conversation to your team whenever a human should take over.',
        },
      ]}
      faqs={[
        {
          question: 'Is the AI receptionist included in my plan?',
          answer:
            'It depends on the plan. The AI receptionist is available on its own as a dedicated plan if answering WhatsApp leads is all you need, and it is also built into every Full PMS plan at no extra cost. You can see both on the pricing page.',
        },
        {
          question: 'Which kinds of property is the AI receptionist for?',
          answer:
            'It is built for accommodation operators of several kinds: hostels, PGs, HMOs, guesthouses and hotels. Wherever prospects message to ask about a room or bed, the receptionist can answer, capture the lead and hand off to your team.',
        },
        {
          question: 'How is this different from Ask Pulse?',
          answer:
            'Ask Pulse is for you, the owner or manager: you message it to ask about your own data, such as who has paid or which beds are free. The AI receptionist is for your prospects: it answers their enquiries, captures them as leads and hands off to your team. They are two different assistants.',
        },
        {
          question: 'Where does it get availability and pricing from?',
          answer:
            'From your PulseHub property data, the same source as your public listing, so the availability and prices a prospect is told stay in step with your rooms and rates.',
        },
        {
          question: 'What happens to the leads it captures?',
          answer:
            'A prospect who enquires is recorded as a lead with their details and what they are after, so your team can follow up. If a human should take over the conversation, the receptionist hands it off.',
        },
        {
          question: 'Can it tell a prospect when a room becomes available?',
          answer:
            'Yes. If you are full, the receptionist can let a waiting prospect know when a bed frees up, so interested enquiries are not lost just because you had no space that day.',
        },
        {
          question: 'How do I start using it?',
          answer:
            'Start a 14-day free trial of PulseHub with no card required. Choose the AI Receptionist plan if you only want the WhatsApp receptionist, or any Full PMS plan to get it built in alongside the full platform. You can also book a demo to see it first.',
        },
      ]}
      ctaHeading="Answer every enquiry, day or night, and turn it into a lead."
      ctaText="Start a free trial of PulseHub on the AI Receptionist plan, or choose a Full PMS plan that includes it. You can also book a demonstration first."
      relatedGuide={{
        href: routes.askPulse,
        label: 'Ask Pulse: the WhatsApp assistant for owners and managers',
      }}
    />
  )
}
