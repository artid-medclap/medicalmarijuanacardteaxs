"use client";

import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";
import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  MonitorSmartphone,
  Scale,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { useState, type PointerEvent } from "react";

type Benefit = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const benefits: Benefit[] = [
  {
    title: "Legal Access to Low-THC Cannabis",
    description:
      "Eligible patients can access low-THC cannabis through Texas's Compassionate Use Program.",
    icon: Scale,
  },
  {
    title: "Physician Guided Treatment",
    description:
      "Receive an individual medical evaluation from a Texas-registered physician.",
    icon: Stethoscope,
  },
  {
    title: "No Physical Card Required",
    description:
      "Your prescription is recorded in the Compassionate Use Registry of Texas (CURT).",
    icon: BadgeCheck,
  },
  {
    title: "Licensed Dispensary Access",
    description:
      "Obtain prescribed products from licensed Texas dispensing organizations.",
    icon: Building2,
  },
  {
    title: "Access for Multiple Conditions",
    description:
      "The program covers several qualifying medical conditions, including epilepsy, PTSD, cancer, and chronic pain.",
    icon: ClipboardCheck,
  },
  {
    title: "Convenient Online Evaluations",
    description:
      "Eligible patients can consult a registered physician through telehealth without traveling to an office.",
    icon: MonitorSmartphone,
  },
];

const topBenefits = benefits.slice(0, 3);
const bottomBenefits = benefits.slice(3, 6);

function BenefitCard({
  benefit,
  index,
  shape,
}: {
  benefit: Benefit;
  index: number;
  shape: "circle" | "diamond";
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchActive, setTouchActive] = useState(false);
  const Icon = benefit.icon;
  const isCircle = shape === "circle";
  const active = hovering || focused || touchActive;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  };

  return (
    <li className="relative flex items-center justify-center">
      <ScrollReveal
        delay={index * 80}
        className="flex items-center justify-center"
        startHidden
      >
        <article
          tabIndex={0}
          className={cn(
            "group relative flex cursor-pointer items-center justify-center outline-none transition-[transform,background-color,border-color,box-shadow] duration-500 ease-premium will-change-transform motion-reduce:transition-none",
            isCircle
              ? cn(
                  "h-[220px] w-[220px] rounded-full border p-5 sm:h-[230px] sm:w-[230px] lg:h-[224px] lg:w-[224px] xl:h-[246px] xl:w-[246px] xl:p-6",
                  active
                    ? "border-primary bg-primary shadow-[var(--shadow-card-hover)]"
                    : "border-border/80 bg-card shadow-[var(--shadow-card)]"
                )
              : "h-[240px] w-[240px] sm:h-[248px] sm:w-[248px] lg:h-[244px] lg:w-[244px] xl:h-[264px] xl:w-[264px]"
          )}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") {
              setHovering(true);
            }
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") {
              setHovering(false);
              setTilt({ x: 0, y: 0 });
            }
          }}
          onPointerUp={(event) => {
            if (event.pointerType !== "mouse") {
              setTouchActive((prev) => !prev);
            }
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            setTouchActive(false);
          }}
          style={{
            transform: `perspective(1100px) translateY(${active ? -8 : 0}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {isCircle ? (
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
              aria-hidden
            >
              <div
                className={cn(
                  "absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition-all duration-700 ease-premium",
                  active
                    ? "translate-x-2 -translate-y-2 bg-accent/25"
                    : "bg-primary/8"
                )}
              />
              <div
                className={cn(
                  "absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-white/10 blur-2xl transition-opacity duration-500 ease-premium",
                  active ? "opacity-100" : "opacity-0"
                )}
              />
            </div>
          ) : (
            <div
              className={cn(
                "pointer-events-none absolute h-[190px] w-[190px] rotate-45 overflow-hidden rounded-[36px] border transition-[background-color,border-color,box-shadow] duration-500 ease-premium sm:h-[198px] sm:w-[198px] sm:rounded-[38px] lg:h-[194px] lg:w-[194px] lg:rounded-[38px] xl:h-[214px] xl:w-[214px] xl:rounded-[42px]",
                active
                  ? "border-primary bg-primary shadow-[var(--shadow-card-hover)]"
                  : "border-border/80 bg-card shadow-[var(--shadow-card)]"
              )}
              aria-hidden
            >
              <div
                className={cn(
                  "absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl transition-all duration-700 ease-premium",
                  active
                    ? "translate-x-2 -translate-y-2 bg-accent/25"
                    : "bg-primary/8"
                )}
              />
              <div
                className={cn(
                  "absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-white/10 blur-2xl transition-opacity duration-500 ease-premium",
                  active ? "opacity-100" : "opacity-0"
                )}
              />
            </div>
          )}

          <div
            className={cn(
              "relative z-10 flex flex-col items-center text-center transition-transform duration-300 ease-premium",
              isCircle
                ? "max-w-[214px] xl:max-w-[234px]"
                : "max-w-[170px] sm:max-w-[180px] lg:max-w-[174px] xl:max-w-[190px]"
            )}
            style={{ transform: `translateY(${active ? 0 : -4}px)` }}
          >
            <div
              className={cn(
                "relative flex shrink-0 items-center justify-center rounded-2xl transition-[width,height,transform,background-color,color,box-shadow] duration-500 ease-premium",
                active
                  ? "h-10 w-10 -translate-y-0.5 bg-white text-primary shadow-[0_6px_16px_-4px_rgb(0_0_0/20%)]"
                  : "h-12 w-12 bg-primary/10 text-primary shadow-[inset_0_0_0_1px_rgb(0_107_114/10%)]"
              )}
              style={{ transform: "translateZ(24px)" }}
            >
              <Icon
                className={cn(
                  "transition-[width,height] duration-500 ease-premium",
                  active ? "h-6 w-6" : "h-7 w-7"
                )}
                aria-hidden
              />
            </div>

            <h3
              aria-hidden={active}
              className={cn(
                "max-w-[170px] font-semibold leading-snug transition-[font-size,color,opacity,max-height,margin] duration-300 ease-premium",
                active
                  ? "pointer-events-none mt-0 max-h-0 overflow-hidden text-[0px] text-white opacity-0"
                  : "mx-auto text-center mt-2 max-h-16 text-[16px] text-foreground opacity-100 sm:text-[17px] lg:text-[16px] xl:text-[17.5px]"
              )}
              style={{ transform: "translateZ(18px)" }}
            >
              {benefit.title}
            </h3>

            <div
              className={cn(
                "grid transition-[grid-template-rows,opacity,margin] duration-500 ease-premium",
                active
                  ? "mt-1.5 grid-rows-[1fr] opacity-100"
                  : "mt-0 grid-rows-[0fr] opacity-0"
              )}
              style={{ transform: "translateZ(12px)" }}
            >
              <div className="overflow-hidden">
                <p className="mx-auto max-w-[170px] text-[14px] leading-[1.3] text-white/90">
                  {benefit.description}
                </p>
              </div>
            </div>
          </div>
        </article>
      </ScrollReveal>
    </li>
  );
}

function HubConnectorPaths() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      viewBox="0 0 1000 720"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
    >
      <defs>
        <pattern
          id="benefits-dot-track"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <rect
            x="1.5"
            y="1.5"
            width="3.5"
            height="3.5"
            rx="1"
            fill="#006b72"
            fillOpacity="0.22"
          />
        </pattern>
      </defs>

      <g
        stroke="url(#benefits-dot-track)"
        strokeWidth="22"
        strokeLinecap="round"
      >
        <path d="M 157 145 C 157 315, 250 360, 415 360" />
        <path d="M 500 145 L 500 360" />
        <path d="M 843 145 C 843 315, 750 360, 585 360" />
        <path d="M 157 575 C 157 405, 250 360, 415 360" />
        <path d="M 500 575 L 500 360" />
        <path d="M 843 575 C 843 405, 750 360, 585 360" />
      </g>
    </svg>
  );
}

export function TexasProgramBenefitsSection() {
  return (
    <section
      id="texas-program-benefits"
      className="relative overflow-hidden bg-surface-alt py-12 md:py-16"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-primary/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-accent/8 blur-3xl"
        aria-hidden
      />

      <Container className="relative">
        <ScrollReveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Texas Compassionate Use Program
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-center text-h2 font-bold tracking-tight text-foreground">
            Benefits of the Texas Medical Marijuana Program
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-body leading-relaxed text-muted">
            A Texas medical marijuana prescription allows eligible patients to
            access low-THC cannabis under a physician&apos;s guidance. Here are
            some key benefits of the Texas Compassionate Use Program:
          </p>
        </ScrollReveal>

        <div className="relative mx-auto mt-10 max-w-[1120px]">
          <HubConnectorPaths />

          <ol className="relative z-10 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:gap-8 [&>li:last-child]:sm:col-span-2 [&>li:last-child]:lg:col-span-1">
            {topBenefits.map((benefit, index) => (
              <BenefitCard
                key={benefit.title}
                benefit={benefit}
                index={index}
                shape="circle"
              />
            ))}
          </ol>

          <ScrollReveal delay={160} startHidden>
            <div className="relative z-20 my-8 flex justify-center lg:my-10">
              <div className="inline-flex h-[68px] items-center gap-3 rounded-full border-2 border-white bg-primary px-7 text-white shadow-[0_14px_34px_-10px_rgb(0_107_114/45%)] ring-1 ring-primary/25">
                <span
                  className="inline-flex h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_4px_rgb(71_179_45/25%)]"
                  aria-hidden
                />
                <span className="text-sm font-bold uppercase tracking-[0.14em] sm:text-base">
                  Texas CUP Benefits
                </span>
              </div>
            </div>
          </ScrollReveal>

          <ol className="relative z-10 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:gap-8 [&>li:last-child]:sm:col-span-2 [&>li:last-child]:lg:col-span-1">
            {bottomBenefits.map((benefit, index) => (
              <BenefitCard
                key={benefit.title}
                benefit={benefit}
                index={index + 3}
                shape="diamond"
              />
            ))}
          </ol>
        </div>

        <ScrollReveal delay={160} className="mt-10" startHidden>
          <div className="mx-auto max-w-4xl rounded-[var(--radius-card)] border border-primary/20 bg-white/90 p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:p-6">
            <p className="text-sm leading-relaxed text-muted sm:text-body">
              <span className="font-bold text-primary">Note:</span> A physician
              must determine whether a patient qualifies for a prescription under
              Texas law.
            </p>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
