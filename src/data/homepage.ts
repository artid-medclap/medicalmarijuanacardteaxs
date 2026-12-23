import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  BadgeDollarSign,
  CalendarCheck,
  ClipboardCheck,
  ClipboardList,
  FileText,
  Headphones,
  HeartPulse,
  IdCard,
  Lock,
  MapPin,
  MonitorSmartphone,
  Pill,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  Users,
  Video,
  Wallet,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  /** Shorter label for compact desktop header */
  shortLabel?: string;
};

export const siteConfig = {
  name: "Medical Marijuana Doctor Texas",
  phone: "+1 888-644-5228",
  phoneHref: "tel:+18886445228",
  email: "contact@medicalmarijuanadoctortexas.com",
  emailHref: "mailto:contact@medicalmarijuanadoctortexas.com",
  address:
    "3730 Kirby Drive, Suite 1205, Houston, TX 77098, United States",
  canonicalUrl: "https://medicalmarijuanadoctortexas.com/",
} as const;

export const navigation: NavItem[] = [
  // { label: "Home", href: "#home" },
  { label: "Process", href: "/#process" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Benefits", href: "/#benefits" },
  // {
  //   label: "Qualifying Conditions",
  //   shortLabel: "Conditions",
  //   href: "#conditions",
  // // },
  { label: "FAQ", href: "/#faq" },
  // { label: "Contact", href: "/#contact" },
];

export type TrustBadge = { title: string; icon: LucideIcon };

export const trustBadges: TrustBadge[] = [
  { title: "Online evaluation", icon: Video },
  { title: "Texas-Registered Physician", icon: Stethoscope },
  { title: "Secure Patient Portal", icon: Lock },
  { title: "Licensed MMJ Doctors", icon: Stethoscope },
  { title: "HIPAA-Compliant Platform", icon: ShieldCheck },
  { title: "Affordable Pricing", icon: Wallet },
  { title: "Money-Back Guarantee", icon: BadgeCheck },
  { title: "Patient Support", icon: Headphones },
];

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  descriptionLink?: { text: string; href: string };
  image: string;
  imageAlt: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Tell us about you",
    description:
      "Complete a short online form with your basic information, medical history, and current health concerns. Keep your Texas ID and any other medical documents ready.",
    image: "/images/process1.png",
    imageAlt: "Patient completing a short online medical marijuana evaluation form",
  },
  {
    step: 2,
    title: "Meet with a physician",
    description:
      "Connect with a Texas-licensed physician through a private online consultation. They will review your history and symptoms.",
    image: "/images/process2.png",
    imageAlt: "Texas-licensed physician meeting a patient through a private online consultation",
  },
  {
    step: 3,
    title: "Get your evaluation report",
    description:
      "If you qualify, your physician will write a medical cannabis prescription and submit it to the Compassionate Use Registry of Texas (CURT).",
    descriptionLink: {
      text: "Compassionate Use Registry of Texas (CURT)",
      href: "https://51.38.134.54/section/compassionate-use-program/faq/compassionate-use-registry-texas-curt?__cpo=aHR0cHM6Ly93d3cuZHBzLnRleGFzLmdvdg",
    },
    image: "/images/process3.png",
    imageAlt: "Physician completing a Texas medical cannabis evaluation report",
  },
  {
    step: 4,
    title: "Visit a licensed dispensary",
    description:
      "Once you are registered, you can visit a licensed Texas dispensary to access your medical cannabis.",
    image: "/images/hero_image.webp",
    imageAlt: "Patient accessing medical cannabis at a licensed Texas dispensary",
  },
];

export type PrepChecklistItem = {
  title: string;
  icon: LucideIcon;
};

export const prepChecklistItems: PrepChecklistItem[] = [
  {
    title:
      "Valid Texas photo ID",
    icon: IdCard,
  },
  {
    title: "Texas residency information and current address",
    icon: MapPin,
  },
  {
    title: "Medical records or diagnosis reports (if available)",
    icon: FileText,
  },
  {
    title: "List of current medications and treatments",
    icon: Pill,
  },
  {
    title: "Details about your symptoms and medical condition",
    icon: ClipboardList,
  },
  {
    title: "Parent or legal guardian information (for patients under 18)",
    icon: Users,
  },
];

export type BenefitItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const benefits: BenefitItem[] = [
  {
    title: "Legal Access Under Texas Program",
    description:
      "Patients may access low-THC medical cannabis when prescribed under the Texas Compassionate Use Program.",
    icon: BadgeCheck,
  },
  {
    title: "Regulated Medical Treatment",
    description:
      "Products are dispensed through licensed facilities with physician oversight.",
    icon: ShieldCheck,
  },
  {
    title: "Physician-Guided Care",
    description:
      "Licensed Texas physicians guide treatment decisions based on your medical history.",
    icon: Stethoscope,
  },
  {
    title: "Convenient Telehealth Evaluation",
    description:
      "Complete your consultation online through a secure, HIPAA-conscious platform.",
    icon: CalendarCheck,
  },
  {
    title: "Patient Privacy",
    description:
      "Your health information is handled with privacy-focused processes and secure technology.",
    icon: Lock,
  },
  {
    title: "Ongoing Medical Guidance",
    description:
      "Physicians can help you understand safe use and responsible treatment planning.",
    icon: HeartPulse,
  },
];

export type TrustReason = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const whyChooseItems: TrustReason[] = [
  {
    title: "24/7 Patient Support",
    description:
      "Have questions about your evaluation or the next steps? Our support team is available around the clock to assist you.",
    icon: Headphones,
  },
  {
    title: "HIPAA-Compliant Telehealth",
    description:
      "Discuss your health concerns through a private online evaluation, with safeguards designed to protect your personal health information.",
    icon: ShieldCheck,
  },
  {
    title: "Texas-Registered Physicians",
    description:
      "Get evaluated by physicians registered with the Texas Compassionate Use Program who can assess your eligibility under state guidelines.",
    icon: Stethoscope,
  },
  {
    title: "100% Money-Back Guarantee",
    description:
      "If your physician does not approve your prescription, you're covered by our money-back guarantee, subject to its terms.",
    icon: BadgeDollarSign,
  },
  {
    title: "Convenient Online Access",
    description:
      "Complete your evaluation from home without making an in-person office visit.",
    icon: MonitorSmartphone,
  },
  {
    title: "Continued Patient Assistance",
    description:
      "From understanding your prescription to getting help with renewal, our team is available to guide you through the process.",
    icon: RefreshCw,
  },
];