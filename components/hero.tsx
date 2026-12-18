import { StartTrialButton, WhatsAppDemoButton } from '@/components/tracked-cta'
import { HeroReceptionistVideo } from '@/components/hero-receptionist-video'

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-20 sm:px-6 sm:pb-12 sm:pt-24 lg:px-8">
      <div className="mx-auto grid w-full min-w-0 max-w-7xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 max-w-xl text-center lg:col-span-5 lg:text-left">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Accommodation management software
          </p>
          <h1 className="mt-5 text-balance font-display text-[clamp(2.4rem,6.2vw,4.25rem)] font-medium leading-[1.03] tracking-tight text-foreground">
            Run your entire property from <span className="text-primary">WhatsApp</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            An AI Receptionist answers guest bookings on WhatsApp 24/7, while a full PMS keeps rooms, rent and
            reports in order underneath. Built for guesthouses, hostels, HMOs and co-living.
          </p>
          <div className="mt-3 flex flex-col justify-center gap-3 sm:mt-5 sm:flex-row lg:justify-start">
            <StartTrialButton
              location="hero"
              size="lg"
              className="min-h-12 whitespace-normal bg-primary px-6 text-base hover:bg-primary/90"
            />
            <WhatsAppDemoButton
              location="hero"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-normal rounded-lg border border-[#25D366]/50 bg-transparent px-6 text-base font-semibold text-[#128C4A] transition-colors hover:bg-[#25D366]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 dark:text-[#25D366]"
            />
          </div>
          <p className="mt-2 text-center font-mono text-xs uppercase tracking-wide text-muted-foreground sm:mt-4 lg:text-left">
            Free trial · No card required
          </p>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <HeroReceptionistVideo />
        </div>
      </div>
    </section>
  )
}
