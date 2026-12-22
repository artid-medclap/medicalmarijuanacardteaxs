import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import {
  FileText,
  AlertTriangle,
  BadgeDollarSign,
  ArrowRight,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

type PolicyCard = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

const policyCards: PolicyCard[] = [
  {
    title: "Terms and Conditions",
    description:
      "Rules for accessing and using our website and services, including eligibility, acceptable use, payments, and liability.",
    href: "/policy/term-and-condition",
    icon: FileText,
  },
  {
    title: "Disclaimer",
    description:
      "General and medical disclaimers about the information on our website, physician-patient relationship, and FDA guidance.",
    href: "/policy/disclaimer",
    icon: AlertTriangle,
  },
  {
    title: "Refund Policy",
    description:
      "Our 100% money-back guarantee on evaluation fees, eligibility for refunds, and how to request one.",
    href: "/policy/refund-policy",
    icon: BadgeDollarSign,
  },
];

export const metadata = {
  title: "Policies | Medical Marijuana Doctor Texas",
  description:
    "Review the Terms and Conditions, Disclaimer, and Refund Policy for Medical Marijuana Doctor Texas.",
};

export default function PoliciesPage() {
  return (
    <section className="relative overflow-hidden bg-surface pt-28 pb-14 md:pt-32 md:pb-20">
      <Container>
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em]"
            >
              <Link
                href="/"
                className="text-muted transition-colors hover:text-primary"
              >
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden />
              <span className="text-accent">Policies</span>
            </nav>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Legal &amp; patient guidelines
            </p>
            <h1 className="mt-3 text-h2! font-bold tracking-tight text-foreground">
              Our Policies
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-body">
              Review the terms that govern your use of Medical Marijuana Doctor
              Texas website and services.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
          {policyCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <ScrollReveal key={card.href} delay={index * 90} className="flex h-full">
                <Card hover fill className="overflow-hidden p-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h2 className="text-lg! font-semibold leading-snug! text-foreground transition-colors group-hover:text-primary sm:text-h3!">
                    {card.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {card.description}
                  </p>
                  <div className="mt-6 pt-2">
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-primary-hover"
                    >
                      Read {card.title}{" "}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden
                      />
                    </Link>
                  </div>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
