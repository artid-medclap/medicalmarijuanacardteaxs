"use client";

import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { faqItems } from "@/data/faq";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

export function FAQSection() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-surface-alt py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent"
        aria-hidden
      />
      <Container className="relative mt-3 ">
        <ScrollReveal>
          <h2 className="mx-auto mt-3 max-w-3xl text-center text-h2 font-bold tracking-tight text-foreground">
            Frequently Asked Questions
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollReveal className="h-full">
            <div className="group relative h-full min-h-[420px] overflow-hidden rounded-[var(--radius-card)] border border-border/80 bg-white shadow-[var(--shadow-card)]">
              <Image
                src="/images/hero_image.webp"
                alt="Patient completing a private Texas medical marijuana telehealth evaluation"
                fill
                className="object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-primary/55 via-primary/5 to-transparent"
                aria-hidden
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/40 bg-white/90 p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                  Clear answers, every step
                </p>
                <p className="mt-2 text-body font-semibold leading-relaxed text-foreground">
                  Understand Texas requirements before and after your evaluation.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="relative z-10">
            <ScrollReveal
              delay={120}
              className="space-y-3 rounded-[var(--radius-card)] bg-surface-alt/85 p-2 shadow-[var(--shadow-card)] backdrop-blur-sm"
            >
              {faqItems.map((item, index) => {
                const isOpen = openIndex === index;
                const panelId = `${baseId}-panel-${index}`;
                const buttonId = `${baseId}-button-${index}`;

                return (
                  <article
                    key={item.question}
                    className={cn(
                      "overflow-hidden rounded-[var(--radius-card)] border border-border/80 bg-white shadow-[var(--shadow-soft)] transition-all duration-300 ease-premium",
                      isOpen &&
                        "border-primary/25 shadow-[var(--shadow-card)]"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute inset-y-0 left-0 w-[6px] transition-colors duration-300",
                        isOpen
                          ? "bg-gradient-to-b from-accent via-accent-warm to-primary"
                          : "bg-primary/20"
                      )}
                      aria-hidden="true"
                    />
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition-colors duration-300 ease-premium hover:bg-surface/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:text-body"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenIndex((current) =>
                            current === index ? null : index
                          )
                        }
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 shrink-0 text-primary transition-transform duration-300 ease-premium motion-reduce:transition-none",
                            isOpen && "rotate-180"
                          )}
                          aria-hidden
                        />
                      </button>
                    </h3>
                    <div
                      className={cn(
                        "grid transition-all duration-300 ease-premium motion-reduce:transition-none",
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className="px-5 pb-5 text-sm leading-relaxed text-muted sm:text-body"
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}