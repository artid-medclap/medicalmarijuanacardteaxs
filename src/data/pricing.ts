export type PricingPlan = {
  id: string;
  name: string;
  price: number;
  previousPrice?: number;
  featured?: boolean;
  badge?: string;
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
    badge: "Most Popular",
    features: [
      "Licensed physician evaluation",
      "Online consultation",
      "CURT-related physician process",
      "Secure patient platform",
      "Patient support",
    ],
    cta: "Get Your Card",
    ctaHref: "#apply",
  },
  {
    id: "renewal",
    name: "Renewal Evaluation",
    price: 129,
    previousPrice: 179,
    features: [
      "Physician evaluation",
      "Renewal support",
      "Online process",
      "Patient support",
    ],
    cta: "Renew Your Card",
    ctaHref: "#apply",
  },
];