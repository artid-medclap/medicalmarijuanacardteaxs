"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { RefreshCw } from "lucide-react";

export function RenewalSection() {
  return (
    <section
      id="renewal"
      className="relative overflow-hidden bg-surface py-14 md:py-20"
    >
      <div
        className="prep-section-glow pointer-events-none absolute inset-0"
        aria-hidden
      />

      <Container className="relative">
        <ScrollReveal>
          <article className="mx-auto max-w-6xl text-center">

            <h2 className="mx-auto mt-5 max-w-2xl text-h2 font-bold tracking-tight text-foreground">
              Medical Marijuana Prescription Renewal in Texas
            </h2>

            <p className="mx-auto mt-4 text-base max-w-5xl text-body leading-relaxed text-muted">
              Keeping track of your medical marijuana prescription can be tricky,
              especially when Texas does not issue a physical medical marijuana
              card. If your current prescription is nearing the end of its
              authorized refills, you can schedule a renewal evaluation with our
              Texas-registered physicians.
            </p>

            <div className="mx-auto mt-8 max-w-4xl rounded-[var(--radius-card)] border border-primary/15 bg-[#e7f3f3]/85 p-3 text-center shadow-[var(--shadow-card)] sm:p-6">
              <h3 className="text-h3 font-semibold text-primary">
                Ready to Renew Your Prescription?
              </h3>
              <p className="mt-2 text-body leading-relaxed text-muted">
                Get started with an online renewal evaluation from home.
              </p>
              <Button href="#apply" size="lg" className="prep-cta mt-6">
                Renew Your Prescription
              </Button>
            </div>
          </article>
        </ScrollReveal>
      </Container>
    </section>
  );
}
