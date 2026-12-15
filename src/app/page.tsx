import { BenefitSection } from "@/components/home/BenefitSection";
import { ConditionSection } from "@/components/home/ConditionSection";
import { ContactSection } from "@/components/home/ContactSection";
import { CTASection } from "@/components/home/CTASection";
import { CurtProcessSection } from "@/components/home/CurtProcessSection";
import { FAQSection } from "@/components/home/FAQSection";
import { HomeHeroSection } from "@/components/home/HomeHeroSection";
import { PatientStoriesSection } from "@/components/home/PatientStoriesSection";
import { PricingSection } from "@/components/home/PricingSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { RenewalSection } from "@/components/home/RenewalSection";
import { TexasDoctorsSection } from "@/components/home/TexasDoctorsSection";
import { TexasProgramBenefitsSection } from "@/components/home/TexasProgramBenefitsSection";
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
      <RenewalSection/>
      <TexasProgramBenefitsSection />
      <PricingSection />
      <WhyChooseSection />
      <PatientStoriesSection />
      <TexasDoctorsSection />
      <CurtProcessSection />
      <FAQSection />
      <CTASection />
      {/* <ContactSection /> */}
    </>
  );
}