import { StartTrialButton, WhatsAppDemoButton } from '@/components/tracked-cta'
import { HeroWhatsAppShowcase } from '@/components/hero-whatsapp-showcase'

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-14 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8">
      <div className="mx-auto grid w-full min-w-0 max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 max-w-xl text-center lg:col-span-5 lg:text-left">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Accommodation management software
          </p>
          <h1 className="mt-5 text-balance font-display text-[clamp(2.4rem,6.2vw,4.25rem)] font-medium leading-[1.03] tracking-tight text-foreground">
            Run your entire property from <span className="text-primary">WhatsApp</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            An AI Receptionist answers guest bookings 24/7, an AI Property Assistant runs your front desk by
            message, and a full PMS keeps rooms, residents, rent and reports in order underneath. One platform
            for guesthouses, hotels, hostels, HMOs, co-living and boarding houses.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <StartTrialButton
              location="hero"
              size="lg"
              className="min-h-12 whitespace-normal bg-primary px-6 text-base hover:bg-primary/90"
            />
            <WhatsAppDemoButton
              location="hero"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-normal rounded-lg bg-[#25D366] px-6 text-base font-semibold text-white transition-colors hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
            />
          </div>
          <p className="mt-4 text-center font-mono text-xs uppercase tracking-wide text-muted-foreground lg:text-left">
            Free trial · No card required
          </p>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <HeroWhatsAppShowcase />
        </div>
      </div>
    </section>
  )
}
