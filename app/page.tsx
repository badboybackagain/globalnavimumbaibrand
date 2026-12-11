import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { LeadProvider } from "@/components/lead/LeadContext";
import { MobileCtaBar } from "@/components/lead/MobileCtaBar";
import { IntroCurtain } from "@/components/layout/IntroCurtain";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ConnectivitySection } from "@/components/sections/ConnectivitySection";
import { InfrastructureSection } from "@/components/sections/InfrastructureSection";
import { LifestyleSection } from "@/components/sections/LifestyleSection";
import { FutureCitySection } from "@/components/sections/FutureCitySection";
import { LegacySection } from "@/components/sections/LegacySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ClosingSection } from "@/components/sections/ClosingSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <LeadProvider>
        <IntroCurtain />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#f6851f] focus:text-white focus:px-4 focus:py-2 focus:font-futura-medium focus:text-sm"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="brand-stage bg-white">
          <HeroSection />
          <ConnectivitySection />
          <InfrastructureSection />
          <LifestyleSection />
          <FutureCitySection />
          <LegacySection />
          <ContactSection />
          <ClosingSection />
        </main>

        <MobileCtaBar />
      </LeadProvider>
    </SmoothScrollProvider>
  );
}
