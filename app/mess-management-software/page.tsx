import { SolutionPage } from '@/components/solution-page'
import { pageMetadata } from '@/lib/seo'
import { routes } from '@/lib/navigation'
import { CalendarDays, Coins, ReceiptText, UtensilsCrossed } from 'lucide-react'

export const metadata = pageMetadata({
  title: 'Mess Management Software for Hostels and PGs',
  description:
    'Run your mess from one platform: publish the weekly menu, set meal packages, bill meals on the monthly invoice and track kitchen cost per person per meal.',
  path: routes.mess,
})

export default function MessManagementPage() {
  return (
    <SolutionPage
      path={routes.mess}
      title="Mess Management Software for Hostels and PGs"
      eyebrow="Mess Management"
      heading="Run Your Mess and Meal Billing From One Platform"
      text="Publish the weekly menu, set which residents are on meals, bill meals as part of the monthly rent, and see what the kitchen costs you per person per meal, all in the same place you run rooms and rent."
      problemHeading="The mess runs on a separate set of registers"
      problem="Menus on a whiteboard, meal charges added by hand, and kitchen spend tracked in a notebook make it hard to know whether the mess pays for itself. When meals sit in the same system as rooms and rent, each resident is billed correctly and you can see the kitchen's real cost next to its income."
      outcomesHeading="Menu, meal billing and kitchen cost in one place"
      outcomes={[
        {
          icon: CalendarDays,
          title: 'Publish the weekly menu',
          description:
            'Set a weekly menu per property with meal times, including kitchen-closed days. It shows on the property listing, in the welcome email and in the resident portal, so residents stop asking what is for dinner.',
        },
        {
          icon: UtensilsCrossed,
          title: 'Set meal packages per resident',
          description:
            'Offer room-only or room-with-food packages, and price breakfast, lunch and dinner individually or as an all-meals bundle. Each resident is on the package they chose, so only meal-takers are billed for meals.',
        },
        {
          icon: ReceiptText,
          title: 'Bill meals on the monthly invoice',
          description:
            'Meals roll into the same monthly bill as rent, electricity and any add-ons, so a resident gets one invoice and you are not collecting mess money on the side.',
        },
        {
          icon: Coins,
          title: 'Track kitchen cost per meal',
          description:
            'Record kitchen expenses such as groceries, gas and the cook wage separately, and PulseHub works out the cost per person per meal from the residents whose package includes food, so you can see if the mess pays for itself.',
        },
      ]}
      faqs={[
        {
          question: 'Can I run a menu for more than one property?',
          answer:
            'Yes. The weekly menu is set per property, so each site can run its own menu and meal times, including days the kitchen is closed.',
        },
        {
          question: 'How are residents billed for meals?',
          answer:
            'Meals are billed through the resident package. A resident on a food package has their meal charge included in the one monthly bill alongside rent, electricity and any add-ons, so there is a single invoice per resident.',
        },
        {
          question: 'Can I price individual meals?',
          answer:
            'Yes. Breakfast, lunch and dinner can be priced individually, or offered as an all-meals bundle, and a package can be room-only or room-with-food.',
        },
        {
          question: 'How do I know if the mess is profitable?',
          answer:
            'PulseHub records kitchen expenses such as groceries, gas and the cook wage separately, then calculates the cost per person per meal from the residents whose package includes food. You can compare that cost against the meal income on your reports.',
        },
        {
          question: 'Where do residents see the menu?',
          answer:
            'The weekly menu appears on the property listing page, in the welcome email a resident gets on admission, and in the resident portal, so residents can check it themselves.',
        },
        {
          question: 'Is this a food-ordering or delivery app?',
          answer:
            'No. PulseHub manages the mess for shared accommodation: the menu, meal packages, meal billing and kitchen cost. It is not a food-ordering, delivery or restaurant point-of-sale system.',
        },
      ]}
      ctaHeading="Bring your mess, meal billing and kitchen costs into one platform."
      ctaText="Start a free trial, or book a demonstration to see mess and meal management alongside rooms and rent."
      relatedGuide={{
        href: '/blog/hostel-mess-management-software-bangladesh',
        label: 'Hostel mess management software: menus, meal plans and billing',
      }}
    />
  )
}
