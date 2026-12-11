import { BenefitSection } from "@/components/home/BenefitSection";
import { ConditionSection } from "@/components/home/ConditionSection";
import { ContactSection } from "@/components/home/ContactSection";
import { CTASection } from "@/components/home/CTASection";
import { FAQSection } from "@/components/home/FAQSection";
import { HomeHeroSection } from "@/components/home/HomeHeroSection";
import { PricingSection } from "@/components/home/PricingSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TrustBarBadges } from "@/components/home/TrustBarBadges";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <TrustBarBadges />
      <ProcessSection />
      <BenefitSection />
      <ConditionSection />
      <WhyChooseSection />
      <PricingSection />
      <CTASection />
      <FAQSection />
      {/* <ContactSection /> */}
    </>
  );
}