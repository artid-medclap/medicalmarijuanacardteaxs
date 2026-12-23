"use client";

import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { faqPageItems } from "@/data/faq";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

export default function FAQPage() {
  const baseId = useId();
  // The first answer starts open; opening another closes the current one
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative isolate overflow-hidden bg-primary py-20 mt-14 text-white md:py-28">
        {/* Background decoration */}
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          aria-hidden="true"
        >
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-[50px] border-white/20" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[50px] border-white/20" />
        </div>

        <Container className="relative z-10">
          <ScrollReveal>
            <div className="mx-auto max-w-4xl text-center">
            
              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                Frequently Asked Questions
              </h1>


             
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section id="faq" className="bg-white py-14 md:py-13">
        <Container>


          <div className="mx-auto mt-3 max-w-4xl space-y-7">
            {faqPageItems.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-button-${index}`;

              return (
                <ScrollReveal key={item.question}>
                  <article
                    className={cn(
                      "relative overflow-hidden rounded-xl shadow-[var(--shadow-soft)] transition-colors duration-300",
                      isOpen
                        ? "bg-primary"
                        : "bg-primary/5"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute inset-y-0 left-0 w-[6px]",
                        isOpen
                          ? "bg-gradient-to-b from-accent via-primary-warm to-primary"
                          : "bg-primary"
                      )}
                      aria-hidden="true"
                    />
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        className={cn(
                          "flex w-full items-center justify-between gap-6 px-7 py-4 text-left text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] sm:px-10 sm:text-body",
                          isOpen
                            ? "text-white focus-visible:outline-white"
                            : "text-primary focus-visible:outline-primary"
                        )}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenIndex((current) =>
                            current === index ? null : index
                          )
                        }
                      >
                        <span>{item.question}</span>
                        {/* <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
                            isOpen
                              ? "border-white/50 text-white"
                              : "border-primary/50 text-primary"
                          )}
                          aria-hidden
                        > */}
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        {/* </span> */}
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={cn(
                        "grid transition-all duration-300 motion-reduce:transition-none",
                        isOpen
                          ? "visible grid-rows-[1fr] opacity-100"
                          : "invisible grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={cn(
                            "px-9 pb-12 text-sm leading-relaxed sm:px-9 sm:text-body",
                            isOpen ? "text-white/85" : "text-muted"
                          )}
                        >
                          {item.answer}
                          {item.linkText && item.linkUrl && (
                            <>
                              {" "}
                              <a
                                href={item.linkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                  "font-semibold underline underline-offset-2 hover:opacity-80",
                                  isOpen
                                    ? "text-white"
                                    : "text-primary"
                                )}
                              >
                                {item.linkText}
                              </a>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ================= QUESTION CTA SECTION ================= */}
      <section className="relative isolate overflow-hidden bg-primary py-16 text-white md:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgb(71 179 45 / 35%), transparent 45%), radial-gradient(circle at 80% 0%, rgb(0 107 114 / 25%), transparent 40%)",
          }}
        />
        <Container className="relative z-10">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-h2 font-bold tracking-tight text-white">
                Still Have Any Questions?
              </h2>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
                <Link
                  href="tel:+18886445228"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-[var(--radius-button)] bg-accent px-8 py-3.5 text-body font-bold text-white shadow-[0_12px_32px_-8px_rgb(71_179_45/55%)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3da028]"
                >
                  Call Us
                </Link>
                <a
                  href="https://medicalmarijuanadoctortexas.com/#form"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-[var(--radius-button)] border-2 border-white/90 px-8 py-3.5 text-body font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-primary"
                >
                  Book Your Evaluation
                </a>
              </div>
            
              
              <p className="mt-4 text-xs text-white/65">
                This page is general information, not medical or legal advice.
                Laws can change.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
