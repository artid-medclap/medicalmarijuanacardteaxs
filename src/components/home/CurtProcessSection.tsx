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
import { useState, type PointerEvent } from "react";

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
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const Icon = step.icon;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  };

  return (
    <li className="flex justify-end">
      <ScrollReveal
        delay={index * 140}
        className="flex w-full justify-end"
        startHidden
      >
        <div className="relative w-full max-w-[330px]">
          <span
            className={cn(
              "pointer-events-none absolute inset-5 -z-10 rounded-full bg-primary/20 blur-2xl transition-all duration-500 ease-premium",
              hovering
                ? "translate-y-7 scale-[1.08] opacity-90"
                : "translate-y-4 scale-[0.96] opacity-55"
            )}
            aria-hidden
          />
          <span
            className={cn(
              "pointer-events-none absolute inset-x-10 bottom-0 -z-20 h-20 rounded-full bg-primary/25 blur-xl transition-all duration-500 ease-premium",
              hovering
                ? "translate-y-8 scale-110 opacity-80"
                : "translate-y-5 scale-95 opacity-45"
            )}
            aria-hidden
          />
          <article
            className={cn(
              "group relative flex aspect-square w-full flex-col items-center justify-center overflow-visible rounded-full border border-border/80 bg-card px-8 py-10 text-center shadow-[0_22px_55px_-28px_rgb(26_31_36/38%),0_10px_26px_-18px_rgb(0_107_114/30%)] transition-[transform,border-color,box-shadow] duration-500 ease-premium will-change-transform motion-reduce:transition-none",
              hovering &&
                "border-primary/35 shadow-[0_34px_72px_-30px_rgb(0_107_114/44%),0_16px_36px_-22px_rgb(26_31_36/32%)]"
            )}
          onPointerEnter={() => setHovering(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => {
            setHovering(false);
            setTilt({ x: 0, y: 0 });
          }}
            style={{
              transform: `perspective(1100px) translateY(${hovering ? -14 : 0}px) translateZ(${hovering ? 24 : 0}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/8 blur-2xl"
            aria-hidden
          />
          <div
            className="relative z-[3] flex h-20 w-20 items-center justify-center rounded-full bg-primary text-white shadow-[0_12px_30px_-10px_rgb(0_107_114/45%)] transition-[transform,background-color] duration-500 ease-premium group-hover:scale-105 group-hover:bg-accent"
            style={{ transform: "translateZ(28px)" }}
          >
            <Icon className="h-9 w-9" aria-hidden />
          </div>
          <h3
            className="relative z-[3] mt-5 text-xl font-semibold text-primary"
            style={{ transform: "translateZ(20px)" }}
          >
            {step.title}
          </h3>
          <p
            className="relative z-[3] mt-3 text-[16px] leading-relaxed text-muted"
            style={{ transform: "translateZ(14px)" }}
          >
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
          <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-accent">
            After your prescription
          </p>
          <h2 className="mt-3 max-w-4xl text-center mx-auto text-h2 font-bold tracking-tight text-foreground">
            What Happens After Your Prescription Is Entered into CURT?
          </h2>
          <p className="mt-4 max-w-3xl text-center mx-auto text-body leading-relaxed text-muted">
            Once your physician enters your prescription into the Compassionate
            Use Registry of Texas (CURT), you&apos;re one step closer to accessing
            medical cannabis. Here&apos;s what happens next:
          </p>
        </ScrollReveal>

        <ol className="relative ml-auto mr-0 mt-10 grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-14 xl:gap-20">
          {curtSteps.map((step, index) => (
            <CurtStepCard key={step.title} step={step} index={index} />
          ))}
        </ol>

        <ScrollReveal delay={160} className="mt-10" startHidden>
          <div className="mx-auto max-w-6xl rounded-[var(--radius-card)] border border-primary/20 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
            <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Who does what?
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-primary/10 bg-surface-alt/70 p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Stethoscope className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="text-h3 font-semibold text-foreground">
                    Your physician
                  </h3>
                </div>
                <p className="mt-3 text-body leading-relaxed text-muted">
                  Evaluates your health and enters your prescription into CURT.
                </p>
              </div>
              <div className="rounded-2xl border border-primary/10 bg-surface-alt/70 p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Building2 className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="text-h3 font-semibold text-foreground">
                    Dispensing organization
                  </h3>
                </div>
                <p className="mt-3 text-body leading-relaxed text-muted">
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
