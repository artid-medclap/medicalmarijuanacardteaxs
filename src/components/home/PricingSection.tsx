"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { pricingPlans } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { Check, RefreshCw, Sparkles, Stethoscope } from "lucide-react";
import { useState, type PointerEvent } from "react";

function PricingCard({
  plan,
  index,
}: {
  plan: (typeof pricingPlans)[number];
  index: number;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const Icon = index === 0 ? Stethoscope : RefreshCw;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -12, y: px * 14 });
  };

  return (
    <li className="flex">
      <ScrollReveal
        delay={index * 140}
        className="flex h-full w-full"
        startHidden
      >
        <div className="relative h-full w-full">
          <span
            className={cn(
              "pointer-events-none absolute inset-4 -z-10 rounded-[var(--radius-card)] bg-primary/20 blur-2xl transition-all duration-500 ease-premium",
              hovering
                ? "translate-y-7 scale-[1.04] opacity-90"
                : "translate-y-4 scale-[0.96] opacity-55"
            )}
            aria-hidden
          />
          <span
            className={cn(
              "pointer-events-none absolute inset-x-8 bottom-0 -z-20 h-20 rounded-full bg-primary/25 blur-xl transition-all duration-500 ease-premium",
              hovering
                ? "translate-y-9 scale-110 opacity-80"
                : "translate-y-6 scale-95 opacity-45"
            )}
            aria-hidden
          />
          <article
            className={cn(
              "group relative flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-card)] border bg-card p-6 shadow-[0_18px_50px_-24px_rgb(26_31_36/35%),0_8px_24px_-18px_rgb(0_107_114/28%)] transition-[transform,border-color,box-shadow] duration-500 ease-premium will-change-transform motion-reduce:transition-none sm:p-8",
              plan.featured
                ? "border-primary/35 ring-1 ring-primary/15"
                : "border-border/80",
              hovering &&
                "border-primary/45 shadow-[0_32px_70px_-30px_rgb(0_107_114/42%),0_14px_34px_-20px_rgb(26_31_36/30%)]"
            )}
            onPointerEnter={() => setHovering(true)}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => {
              setHovering(false);
              setTilt({ x: 0, y: 0 });
            }}
            style={{
              transform: `perspective(1200px) translateY(${hovering ? -14 : 0}px) translateZ(${hovering ? 24 : 0}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl transition-transform duration-700 ease-premium group-hover:translate-x-4 group-hover:-translate-y-3"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-8 bottom-0 h-24 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500 group-hover:opacity-90"
            aria-hidden
          />
          {plan.featured ? (
            <div className="absolute right-0 top-0 rounded-bl-[var(--radius-card)] bg-accent px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white">
              Most popular
            </div>
          ) : null}

          <div className="relative flex items-start justify-between gap-4">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-[0_10px_24px_-14px_rgb(0_107_114/55%)] transition-[transform,background-color,color] duration-500 ease-premium group-hover:-translate-y-1 group-hover:bg-primary group-hover:text-white"
              style={{ transform: "translateZ(34px)" }}
            >
              <Icon className="h-7 w-7" aria-hidden />
            </div>
            {plan.badge ? (
              <span
                className="inline-flex items-center gap-1.5 rounded-full bg-accent-warm/25 px-3 py-1.5 text-xs font-bold text-foreground"
                style={{ transform: "translateZ(20px)" }}
              >
                <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden />
                {plan.badge}
              </span>
            ) : null}
          </div>

          <div className="relative mt-6" style={{ transform: "translateZ(26px)" }}>
            <h3 className="text-h3 font-semibold text-foreground">{plan.name}</h3>
            <p className="mt-3 text-body leading-relaxed text-muted">
              {plan.description}
            </p>
          </div>

          <div
            className="relative mt-7 flex items-end gap-3"
            style={{ transform: "translateZ(32px)" }}
          >
            <span className="text-5xl font-bold tracking-tight text-primary">
              ${plan.price}
            </span>
            {plan.previousPrice ? (
              <span className="pb-1.5 text-lg text-muted line-through">
                ${plan.previousPrice}
              </span>
            ) : null}
          </div>

          <div
            className="relative mt-7 h-px bg-gradient-to-r from-primary/30 via-primary/10 to-transparent"
            aria-hidden
          />
          <ul className="relative mt-7 flex-1 space-y-3.5" style={{ transform: "translateZ(16px)" }}>
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-body leading-relaxed text-muted"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/12 text-success">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Button
            href={plan.ctaHref}
            size="lg"
            className="relative mt-8 w-full shrink-0 shadow-[0_14px_30px_-18px_rgb(0_107_114/70%)]"
          >
            {plan.cta}
          </Button>
          </article>
        </div>
      </ScrollReveal>
    </li>
  );
}

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-surface py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-primary/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-24 h-72 w-72 rounded-full bg-accent/8 blur-3xl"
        aria-hidden
      />

      <Container className="relative">
        <ScrollReveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Clear rates. No surprises.
          </p>
          <h2 className="mx-auto mt-3 max-w-4xl text-center text-h2 font-bold tracking-tight text-foreground">
            Transparent Pricing for Your Medical Marijuana Evaluation in Texas
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-body leading-relaxed text-muted">
            Whether you&apos;re applying for the first time or renewing an
            existing prescription, know what to expect before you book. Choose
            the evaluation that fits your needs.
          </p>
        </ScrollReveal>

        <ul className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
        </ul>
      </Container>
    </section>
  );
}