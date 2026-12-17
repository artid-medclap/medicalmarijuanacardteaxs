"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  conditionsDisclaimer,
  conditionsIntro,
  multipleConditionsCopy,
  multipleConditionsTitle,
  qualifyingConditions,
} from "@/data/condition";

export function ConditionSection() {
  return (
    <section
      id="conditions"
      className="process-section-bg relative overflow-hidden py-10 md:py-16"
    >
      <div
        className="process-section-wash pointer-events-none absolute inset-0"
        aria-hidden
      />

      <Container className="relative">
        <ScrollReveal>
          <h2 className="mx-auto mt-3 max-w-3xl text-center text-h2 font-bold leading-tight tracking-tight text-foreground">
            Qualifying conditions in Texas
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-lg leading-relaxed text-muted">
            {conditionsIntro}
          </p>
        </ScrollReveal>

        <ul
          className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3"
          aria-label="Qualifying conditions"
        >
          {qualifyingConditions.map((condition, index) => {
            const Icon = condition.icon;
            const isLast = index === qualifyingConditions.length - 1;

            return (
              <li
                key={condition.name}
                className={
                  isLast
                    ? "min-w-0 sm:col-span-2 sm:w-full sm:max-w-[calc((100%-1rem)/2)] sm:justify-self-center lg:col-span-1 lg:col-start-2 lg:max-w-none"
                    : "min-w-0"
                }
              >
                <ScrollReveal delay={index * 55} startHidden>
                  <article className="group flex h-[82px] w-full items-center gap-3 rounded-full border border-primary/14 bg-surface px-4 py-3 shadow-[var(--shadow-soft)] transition-[transform,box-shadow,border-color,background] duration-500 ease-premium hover:-translate-y-1 hover:border-primary/35 hover:bg-[linear-gradient(165deg,#fffdfb_0%,#cfe6e6_48%,#f3e4de_100%)] hover:shadow-[var(--shadow-card-hover)] md:px-5">
                    <span className="prep-check-icon h-11 w-11 shrink-0 transition-[transform,background-color,color] duration-500 ease-premium group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <p className="min-w-0 text-[16px] font-semibold leading-[1.25] text-foreground">
                      {condition.name}
                    </p>
                  </article>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted md:text-body">
          {conditionsDisclaimer}
        </p>

        <ScrollReveal
          className="mx-auto mt-8 max-w-4xl rounded-[28px] border border-primary/18 bg-surface p-5 text-center shadow-[var(--shadow-card)] sm:p-8"
          delay={120}
          startHidden
        >
          <h3 className="mx-auto max-w-4xl text-h3 font-bold tracking-tight text-primary sm:text-[26px]">
            {multipleConditionsTitle}
          </h3>
          <p className="mx-auto mt-3 max-w-4xl text-body leading-relaxed text-muted">
            {multipleConditionsCopy}
          </p>
          <div className="mt-6">
            <Button
              href="#apply"
              size="lg"
              className="prep-cta min-w-[230px] lg:min-w-[260px]"
            >
              Talk to a Physician
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
