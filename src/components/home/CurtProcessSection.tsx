"use client";

import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";
import {
  Building2,
  CheckCircle2,
  ShoppingBag,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

type CurtStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const curtSteps: CurtStep[] = [
  {
    title: "Prescription verification",
    description:
      "A licensed Texas dispensing organization can check your eligibility through CURT.",
    icon: CheckCircle2,
  },
  {
    title: "Contact a dispensary",
    description:
      "You can contact or visit a licensed dispensing organization to learn about available cannabis products.",
    icon: Building2,
  },
  {
    title: "Complete your purchase",
    description:
      "Once your prescription is verified, you can purchase the products prescribed by your physician.",
    icon: ShoppingBag,
  },
];

function CurtStepCard({
  step,
  index,
}: {
  step: CurtStep;
  index: number;
}) {
  const Icon = step.icon;

  return (
    <li className="relative flex w-full justify-center">
      <ScrollReveal
        delay={index * 140}
        className="flex w-full justify-center"
        startHidden
      >
        <div className="relative w-full max-w-[300px]">
          {index > 0 && (
            <span
              className="pointer-events-none absolute right-full top-[52%] hidden h-[3px] w-12 -translate-y-1/2 bg-gradient-to-r from-accent/20 to-primary/35 lg:block"
              aria-hidden
            />
          )}
          {index < curtSteps.length - 1 && (
            <span
              className="pointer-events-none absolute left-full top-[52%] hidden h-[3px] w-12 -translate-y-1/2 bg-gradient-to-r from-primary/35 to-accent/20 lg:block"
              aria-hidden
            />
          )}
          <article
            className={cn(
              "group relative min-h-[200px] w-full overflow-hidden rounded-tr-[18px] rounded-bl-[18px] border border-primary/25 bg-white p-5 shadow-[var(--shadow-card)] transition-[transform,background-color,box-shadow,border-color] duration-500 ease-premium hover:-translate-y-2 hover:border-primary/40 hover:bg-gradient-to-br hover:from-primary/[0.07] hover:to-accent/[0.07] hover:shadow-[var(--shadow-card-hover)]"
            )}
          >
            <div className="absolute left-0 right-0 top-0 h-1.5 rounded-tr-[18px] bg-gradient-to-r from-primary via-primary/70 to-accent/80" />
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-primary to-accent text-lg font-bold text-white shadow-[0_10px_24px_-10px_rgb(0_107_114/55%)]">
                <Icon className="h-7 w-7" aria-hidden />
              </div>
              <h4 className="pt-1 text-[17px] font-bold leading-snug text-foreground">
                {step.title}
              </h4>
            </div>
            <p className="mt-5 text-[14px] leading-relaxed text-muted">
              {step.description}
            </p>
          </article>
        </div>
      </ScrollReveal>
    </li>
  );
}

export function CurtProcessSection() {
  return (
    <section
      id="curt-process"
      className="relative overflow-hidden bg-surface py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-24 h-72 w-72 rounded-full bg-accent/8 blur-3xl"
        aria-hidden
      />

      <Container className="relative">
        <ScrollReveal>
          <h2 className="mt-3 max-w-4xl text-center mx-auto text-h2 font-bold tracking-tight text-foreground">
            What Happens After Your Prescription Is Entered into CURT?
          </h2>
          <p className="mt-4 max-w-3xl text-center mx-auto text-body leading-relaxed text-muted">
            Once your physician enters your prescription into the Compassionate
            Use Registry of Texas (CURT), you&apos;re one step closer to accessing
            medical cannabis. Here&apos;s what happens next:
          </p>
        </ScrollReveal>

        <ol className="relative mx-auto mt-10 grid max-w-6xl grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-12">
          {curtSteps.map((step, index) => (
            <CurtStepCard key={step.title} step={step} index={index} />
          ))}
        </ol>

        <ScrollReveal delay={160} className="mt-10" startHidden>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-tr-[18px] rounded-bl-[18px] border border-primary/25 bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
            <div className="absolute left-0 right-0 top-0 h-1.5 rounded-tr-[18px] bg-gradient-to-r from-primary via-primary/70 to-accent/80" />
            <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Who does what?
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-tr-[18px] rounded-bl-[18px] border border-primary/25 bg-surface-alt/70 p-4 transition-[background-color,border-color] duration-500 ease-premium hover:border-primary/40 hover:bg-primary/[0.04]">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Stethoscope className="h-6 w-6" aria-hidden />
                  </span>
                  <h4 className="pt-1 text-[17px] font-bold leading-snug text-foreground">
                    Your physician
                  </h4>
                </div>
               <p className="mt-5 text-[14px] leading-relaxed text-muted">
                  Evaluates your health and enters your prescription into CURT.
                </p>
              </div>
              <div className="rounded-tr-[18px] rounded-bl-[18px] border border-primary/25 bg-surface-alt/70 p-4 transition-[background-color,border-color] duration-500 ease-premium hover:border-primary/40 hover:bg-primary/[0.04]">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Building2 className="h-6 w-6" aria-hidden />
                  </span>
                  <h4 className="pt-1 text-[17px] font-bold leading-snug text-foreground">
                    Dispensing organization
                  </h4>
                </div>
               <p className="mt-5 text-[14px] leading-relaxed text-muted">
                  Verifies your eligibility and provides the prescribed cannabis
                  products.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
