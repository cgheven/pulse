import { SolutionPage } from '@/components/solution-page'
import { pageMetadata } from '@/lib/seo'
import { routes } from '@/lib/navigation'
import { ArrowLeftRight, BarChart3, ScrollText, Wallet } from 'lucide-react'

export const metadata = pageMetadata({
  title: 'Accounts and Cash Book Software for Rentals',
  description:
    'Keep a cash book for your properties: bank, cash and wallet accounts with running balances, transfers, a ledger per account, and profit across sites.',
  path: routes.accounts,
})

export default function AccountsCashBookPage() {
  return (
    <SolutionPage
      path={routes.accounts}
      title="Accounts and Cash Book Software for Shared Housing"
      eyebrow="Accounts and Cash Book"
      heading="Keep a Cash Book for Every Property in One Place"
      text="Track your bank, cash and wallet accounts with running balances, move money between them, and keep a ledger per account, next to the rent you collect and the expenses you pay, across every property."
      problemHeading="The money lives in too many places"
      problem="Rent comes in to a bank account, petty cash sits in a drawer, and a mobile wallet holds the rest, so no single figure tells you how much you actually have. A cash book that sits with your rooms and rent keeps every account's balance correct and shows where the money went."
      outcomesHeading="Every account, movement and balance in one cash book"
      outcomes={[
        {
          icon: Wallet,
          title: 'Track bank, cash and wallet accounts',
          description:
            'Keep each money account, whether a bank account, petty cash or a mobile wallet, with its own running balance, so you always know what is actually in each one.',
        },
        {
          icon: ArrowLeftRight,
          title: 'Move money between accounts',
          description:
            'Record transfers between accounts, such as banking the week’s cash takings, and both balances stay correct without a separate spreadsheet to reconcile.',
        },
        {
          icon: ScrollText,
          title: 'A ledger per account',
          description:
            'Every payment in and every expense out is recorded against its account, so each account has a clear ledger you can read back line by line.',
        },
        {
          icon: BarChart3,
          title: 'See income, expenses and profit',
          description:
            'Rent collected, expenses by category with receipts, and staff cost including salary advances feed the dashboard and the all-branches view, with export to PDF or spreadsheet and a private mode that hides amounts.',
        },
      ]}
      faqs={[
        {
          question: 'What kinds of accounts can I keep?',
          answer:
            'You can keep bank, cash and mobile-wallet accounts, each with its own running balance, so the money in each place is tracked separately rather than lumped together.',
        },
        {
          question: 'Can I move money between accounts?',
          answer:
            'Yes. You can record a transfer between two accounts, for example moving cash takings into the bank, and both account balances update so the cash book stays correct.',
        },
        {
          question: 'Does it track expenses and staff costs too?',
          answer:
            'Yes. Expenses are recorded by category with receipts, and staff cost includes salaries and salary advances, where an advance is money out now that is recovered from later pay.',
        },
        {
          question: 'Can I see profit across several properties?',
          answer:
            'Yes. Income, expenses and profit show on the dashboard for the selected property, and the all-branches view compares them across every property. You can export to PDF or a spreadsheet.',
        },
        {
          question: 'Does PulseHub move or process the money?',
          answer:
            'No. PulseHub is a cash book that records payments, transfers and expenses and keeps your balances. It is not a payment gateway and does not move money on your behalf.',
        },
        {
          question: 'Does this replace my accountant or tax filing?',
          answer:
            'No. This is operational bookkeeping for your properties, not statutory accounting or tax-filing software. You can export the figures to share with your accountant.',
        },
      ]}
      ctaHeading="Keep one cash book for every account and every property."
      ctaText="Start a free trial, or book a demonstration to see the cash book alongside rooms, rent and expenses."
    />
  )
}
