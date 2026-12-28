import { AboutCtaSection } from '@/components/landing/about-cta';
import { CanvasSection } from '@/components/landing/canvas-section';
import { FeaturesSection } from '@/components/landing/features-section';
import { LandingHeader } from '@/components/landing/landing-header';
import { LandingHero } from '@/components/landing/landing-hero';
import { PricingSection } from '@/components/landing/pricing-section';
import { SamplesSection } from '@/components/landing/samples-section';
import { SiteFooter } from '@/components/landing/site-footer';

export default function MarketingHomePage() {
  return (
    <main className="kinetic-stage relative min-h-dvh overflow-hidden pt-4 pb-4 sm:pt-7 sm:pb-7 lg:pt-9 lg:pb-9">
      {/* Ambient light blobs behind the glass panels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 size-[28rem] rounded-full bg-brand/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] -right-32 size-[30rem] rounded-full bg-[#3f8fb8]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-8rem] -left-24 size-[26rem] rounded-full bg-brand/20 blur-[120px]"
      />

      <div className="relative flex flex-col gap-5 sm:gap-7">
        {/* Hero panel */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-3 sm:px-6">
          <div className="glass-panel relative overflow-hidden rounded-[1.9rem] sm:rounded-[2.5rem]">
            <LandingHeader />
            <div
              aria-hidden="true"
              className="mx-4 h-px bg-gradient-to-l from-transparent via-foreground/15 to-transparent sm:mx-7 lg:mx-9"
            />
            <LandingHero />
          </div>
        </div>

        <FeaturesSection />
        <CanvasSection />
        <SamplesSection />
        <PricingSection />
        <AboutCtaSection />
        <SiteFooter />
      </div>
    </main>
  );
}
