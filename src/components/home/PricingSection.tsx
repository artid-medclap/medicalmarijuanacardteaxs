"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { pricingPlans } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { Check, RefreshCw, Stethoscope } from "lucide-react";

function SaveRibbon() {
  return (
    <>
      <span className="sr-only">50 percent off</span>
      <div
        className="pointer-events-none absolute right-0 top-0 z-10 h-[7.25rem] w-[7.25rem] overflow-hidden"
        aria-hidden
      >
        <span className="absolute right-[-2.15rem] top-[1.45rem] w-[10.5rem] rotate-45 bg-accent py-1.5 text-center text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_6px_16px_-8px_rgb(71_179_45/70%)]">
          50% off
        </span>
      </div>
    </>
  );
}

function PricingCard({
  plan,
  index,
}: {
  plan: (typeof pricingPlans)[number];
  index: number;
}) {
  const Icon = index === 0 ? Stethoscope : RefreshCw;

  return (
    <li className="flex">
      <ScrollReveal
        delay={index * 140}
        className="flex h-full w-full"
        startHidden
      >
        <article
          className={cn(
            "group relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-primary/15 bg-white px-6 pb-0 pt-7 shadow-[0_14px_35px_-22px_rgb(0_107_114/35%)] transition-[transform,border-color,box-shadow,background] duration-500 ease-premium hover:-translate-y-3 hover:border-primary/35 hover:bg-[linear-gradient(145deg,#ffffff_0%,#eaf6f5_62%,#edf8df_100%)] hover:shadow-[0_30px_70px_-28px_rgb(0_107_114/48%)] sm:px-8 sm:pt-8"
          )}
        >
          <SaveRibbon />
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl transition-transform duration-700 group-hover:translate-x-4 group-hover:-translate-y-2"
            aria-hidden
          />

          <div className="relative flex items-start pr-10">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-[transform,background-color,color,box-shadow] duration-500 group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_12px_25px_-12px_rgb(0_107_114/55%)]">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
          </div>

          <div className="mt-6">
            <h3 className="text-h3 font-semibold text-foreground">{plan.name}</h3>
            <p className="mt-3 text-body leading-relaxed text-muted">
              {plan.description}
            </p>
          </div>

          <div className="mt-6 flex items-end gap-3">
            <span className="text-5xl font-bold tracking-tight text-primary transition-transform duration-500 group-hover:scale-[1.03]">
              ${plan.price}
            </span>
            {plan.previousPrice ? (
              <span className="pb-1.5 text-lg text-muted line-through">
                ${plan.previousPrice}
              </span>
            ) : null}
          </div>

          <div className="mt-7 h-px bg-primary/15" aria-hidden />
          <ul className="mt-7 flex-1 space-y-4">
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-body leading-relaxed text-muted"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Button
            href={plan.ctaHref}
            size="lg"
            className={cn(
              "mx-[-24px] mt-8 min-h-16 w-[calc(100%+48px)] rounded-none border-0 text-base font-bold text-white shadow-none transition-[filter,box-shadow] duration-500 group-hover:brightness-105 group-hover:shadow-[0_-10px_30px_-18px_rgb(0_107_114/45%)] sm:mx-[-32px] sm:w-[calc(100%+64px)]",
              "bg-[linear-gradient(100deg,#006b72_0%,#48d6e0_100%)]"
            )}
          >
            {plan.cta}
          </Button>
        </article>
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