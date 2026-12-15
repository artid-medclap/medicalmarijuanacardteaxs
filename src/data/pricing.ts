export type PricingPlan = {
  id: string;
  name: string;
  price: number;
  previousPrice?: number;
  featured?: boolean;
  badge?: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "new-patient",
    name: "New Patient Evaluation",
    price: 149,
    previousPrice: 199,
    featured: true,
    badge: "Save $50",
    description:
      "For patients applying for their first Texas medical marijuana prescription.",
    features: [
      "Consultation with a Texas-licensed physician",
      "Online medical evaluation",
      "CURT prescription if approved",
      "Secure patient portal",
      "Money-back guarantee",
      "Patient support",
    ],
    cta: "Start Your Evaluation",
    ctaHref: "#apply",
  },
  {
    id: "renewal",
    name: "Prescription Renewal",
    price: 129,
    previousPrice: 179,
    badge: "Save $50",
    description:
      "For existing patients looking to renew their Texas medical marijuana prescription.",
    features: [
      "Consultation with a Texas-licensed physician",
      "Online renewal evaluation",
      "CURT prescription if approved",
      "Secure renewal process",
      "Patient support",
    ],
    cta: "Renew Your Prescription",
    ctaHref: "#apply",
  },
];