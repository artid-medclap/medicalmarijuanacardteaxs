
"use client";

import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { trustBadges } from "@/data/homepage";

export function TrustBarBadges() {
  return (
    <section
      aria-label="Trust indicators"
      className="overflow-hidden border-y border-primary-hover bg-primary py-5 text-white"
    >
      <Container>
        <ScrollReveal>
          <div className="trust-marquee relative overflow-hidden">
            <div className="trust-marquee-track flex w-max">
              {/* Original badges */}
              <div className="trust-marquee-group flex shrink-0 items-stretch gap-3 pr-3">
                {trustBadges.map((badge) => {
                  const Icon = badge.icon;

                  return (
                    <div
                      key={badge.title}
                      className="group flex min-w-[250px] items-center gap-3 rounded-[var(--radius-button)] border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors duration-300 hover:border-white/25 hover:bg-white/10 sm:min-w-[290px]"
                    >
                      <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 group-hover:bg-accent group-hover:scale-105">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>

                      <span className="text-body font-semibold leading-snug text-white">
                        {badge.title}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Duplicate badges for seamless looping */}
              <div
                className="trust-marquee-group flex shrink-0 items-stretch gap-3 pr-3"
                aria-hidden="true"
              >
                {trustBadges.map((badge) => {
                  const Icon = badge.icon;

                  return (
                    <div
                      key={`duplicate-${badge.title}`}
                      className="group flex min-w-[250px] items-center gap-3 rounded-[var(--radius-button)] border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors duration-300 hover:border-white/25 hover:bg-white/10 sm:min-w-[290px]"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 group-hover:bg-accent group-hover:scale-105">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>

                      <span className="text-body font-semibold leading-snug text-white">
                        {badge.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
