import { AiReceptionistLanding } from '@/components/ai-receptionist-landing'
import { pageMetadata, jsonLdScript } from '@/lib/seo'
import { routes } from '@/lib/navigation'
import { SITE_NAME, SITE_URL } from '@/lib/site'

const TITLE = 'AI Receptionist for Guesthouses on WhatsApp'
const DESCRIPTION =
  'A 24/7 WhatsApp AI receptionist for guesthouses: it answers guest texts and voice notes with live rates and a booking link, and captures every lead.'

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: routes.aiReceptionist,
})

const faqs = [
  {
    question: 'Does it work with my existing WhatsApp?',
    answer:
      'Yes. The AI receptionist answers on WhatsApp, so guests message the number you already share and it replies for you, around the clock.',
  },
  {
    question: 'Can it really understand voice notes?',
    answer:
      'Yes. A guest can send a voice note or a text and the receptionist understands both, then replies with your live rates and a booking link.',
  },
  {
    question: 'What happens after the 7-day free trial?',
    answer:
      'The AI Receptionist plan is $27 a month, about AED 99, billed in US dollars. No card is needed to start, and one saved booking usually covers months of the subscription.',
  },
  {
    question: 'Where do the rates and availability come from?',
    answer:
      'From your PulseHub data, the same source as your public listing, so guests always hear the rooms that are actually free and your real nightly rate.',
  },
  {
    question: 'Is there a limit on how many messages it answers?',
    answer:
      'Meta includes 1,000 free WhatsApp replies per number each month. Above that, Meta bills you directly at its own rates, with no markup from us.',
  },
  {
    question: 'Is it also part of the full platform?',
    answer:
      'Yes. The AI receptionist is built into every Full PMS plan at no extra cost. On its own, as a standalone plan, it is $27 a month after the free trial.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: TITLE,
      url: `${SITE_URL}${routes.aiReceptionist}`,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}${routes.aiReceptionist}#software`,
      name: `${SITE_NAME} AI Receptionist`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: `${SITE_URL}${routes.aiReceptionist}`,
      description: DESCRIPTION,
      offers: { '@type': 'Offer', price: '27', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: TITLE, item: `${SITE_URL}${routes.aiReceptionist}` },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
}

export default function AiReceptionistPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <AiReceptionistLanding faqs={faqs} />
    </>
  )
}
