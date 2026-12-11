import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CalendarCheck,
  ClipboardCheck,
  Headphones,
  HeartPulse,
  Lock,
  ShieldCheck,
  Stethoscope,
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
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Benefits", href: "#benefits" },
  // {
  //   label: "Qualifying Conditions",
  //   shortLabel: "Conditions",
  //   href: "#conditions",
  // // },
  { label: "FAQ", href: "#faq" },
  // { label: "Contact", href: "#contact" },
];

export type TrustBadge = { title: string; icon: LucideIcon };

export const trustBadges: TrustBadge[] = [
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
  image: string;
  imageAlt: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Book Your Appointment",
    description:
      "Submit our secure, HIPAA-compliant online form with your basic details, Texas ID, and medical history. Once completed, schedule your Texas medical marijuana evaluation online for $149.",
    image: "/images/process1.png",
    imageAlt: "Patient completing the online medical marijuana application form",
  },
  {
    step: 2,
    title: "Consult With a MMJ Licensed Physician",
    description:
      "Meet online through a secure video or audio visit with a licensed Texas physician, who reviews your symptoms and decides whether medical cannabis suits your condition.",
    image: "/images/process2.png",
    imageAlt: "Licensed Texas physician conducting a secure telehealth evaluation",
  },
  {
    step: 3,
    title: "Get Approved",
    description:
      "Once apporved by your doctor, you prescription will be added to Texas Compassionate Use Registry (CURT), allowing you to purchase low - THC cannabis with your ID at licensed dispensaries.",
    image: "/images/process3.png",
    imageAlt: "Patient receiving physician approval for Texas medical marijuana evaluation",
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
    title: "Licensed Texas Physicians",
    description:
      "Evaluations are performed by physicians licensed in Texas and familiar with state program requirements.",
    icon: Stethoscope,
  },
  {
    title: "Secure Telehealth Consultations",
    description:
      "Connect with your physician through secure video or audio visits from home.",
    icon: ShieldCheck,
  },
  {
    title: "Patient-Focused Support",
    description:
      "Our team is available to help with scheduling questions and general patient guidance.",
    icon: Headphones,
  },
  {
    title: "Convenient Online Process",
    description:
      "Apply, consult, and receive next steps through a streamlined digital experience.",
    icon: ClipboardCheck,
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear evaluation fees with no hidden state card fees for the physician evaluation.",
    icon: Wallet,
  },
  {
    title: "Privacy-Focused Platform",
    description:
      "We prioritize protecting your personal and medical information throughout the process.",
    icon: Lock,
  },
];