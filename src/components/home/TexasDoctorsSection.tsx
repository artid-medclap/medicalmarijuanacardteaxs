"use client";

import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";
import {
  BadgeCheck,
  ShieldCheck,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useState, type PointerEvent } from "react";

type DoctorFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const doctorFeatures: DoctorFeature[] = [
  {
    title: "CUP-registered physicians",
    description:
      "Registered with the Texas Compassionate Use Program to assess eligibility.",
    icon: BadgeCheck,
  },
  {
    title: "Private medical review",
    description:
      "Your history and health concerns are reviewed during a real consultation.",
    icon: ShieldCheck,
  },
  {
    title: "Personalized determination",
    description:
      "A physician decides whether a low-THC cannabis prescription is appropriate.",
    icon: Stethoscope,
  },
];

function DoctorImage() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -7, y: px * 9 });
  };

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[460px]"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovering(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setHovering(false);
        setTilt({ x: 0, y: 0 });
      }}
      style={{
        transform: `perspective(1100px) translateY(${hovering ? -8 : 0}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className={cn(
          "group relative h-full w-full overflow-hidden rounded-full border-4 border-white bg-white shadow-[var(--shadow-card-hover)] transition-[transform,box-shadow,border-color] duration-500 ease-premium",
          hovering && "scale-[1.025] border-primary/20"
        )}
      >
        <Image
          src="/images/process2.png"
          alt="Texas-registered physician meeting a patient through an online consultation"
          fill
          className="object-cover object-top transition-transform duration-700 ease-premium group-hover:scale-105"
          sizes="(min-width: 1024px) 45vw, 100vw"
        />
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-t from-primary/35 via-transparent to-transparent"
          aria-hidden
        />
      </div>
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/50 bg-white/90 px-4 py-2 text-sm font-bold text-primary shadow-[var(--shadow-soft)] backdrop-blur-sm transition-transform duration-500 ease-premium"
        style={{ transform: `translateX(-50%) translateZ(24px) ${hovering ? "scale(1.04)" : ""}` }}
      >
        Online medical consultations
      </div>
    </div>
  );
}

function DoctorFeatureCard({ feature }: { feature: DoctorFeature }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const FeatureIcon = feature.icon;
  const active = hovering || focused;

  const handlePointerMove = (event: PointerEvent<HTMLLIElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -7, y: px * 9 });
  };

  return (
    <li
      tabIndex={0}
      className={cn(
        "relative flex items-start gap-4 rounded-2xl border p-4 outline-none transition-[transform,background-color,border-color,box-shadow] duration-300 ease-premium will-change-transform motion-reduce:transform-none motion-reduce:transition-none",
        active
          ? "border-primary/35 bg-white shadow-[var(--shadow-card-hover)]"
          : "border-primary/12 bg-surface-alt/75 shadow-[var(--shadow-soft)]"
      )}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          setHovering(true);
        }
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setHovering(false);
        setTilt({ x: 0, y: 0 });
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        transform: `perspective(900px) translateY(${active ? -4 : 0}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-[inset_0_0_0_1px_rgb(0_107_114/12%)] transition-[transform,background-color,color] duration-300 ease-premium",
          active ? "scale-105 bg-primary text-white" : "bg-primary/10 text-primary"
        )}
        style={{ transform: "translateZ(20px)" }}
        aria-hidden
      >
        <FeatureIcon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1" style={{ transform: "translateZ(14px)" }}>
        <p className="text-sm font-bold text-foreground sm:text-[15px]">
          {feature.title}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
          {feature.description}
        </p>
      </div>
    </li>
  );
}

export function TexasDoctorsSection() {
  return (
    <section
      id="texas-doctors"
      className="relative overflow-hidden bg-surface-alt py-16 md:py-24"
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
            Physician-led evaluations
          </p>
          <h2 className="mx-auto mt-3 max-w-4xl text-center text-h2 font-bold tracking-tight text-foreground">
            Meet our Texas doctors
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-body leading-relaxed text-muted">
            Looking for Texas medical marijuana doctors online? Our marijuana
            doctors provide online evaluations for eligible Texas residents.
            Your evaluation is a medical consultation, not just a form to
            complete.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={120} className="mt-10" startHidden>
          <article className="relative grid overflow-hidden rounded-[var(--radius-card)] border border-border/80 bg-card shadow-[var(--shadow-card)] lg:grid-cols-[0.92fr_1.08fr]">
            <div className="flex items-center justify-center p-6 sm:p-8 lg:min-h-[500px] lg:p-10">
              <DoctorImage />
            </div>

            <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/8 blur-3xl"
                aria-hidden
              />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Stethoscope className="h-7 w-7" aria-hidden />
              </div>
              <h3 className="relative mt-5 text-h2 font-bold tracking-tight text-foreground">
                A real consultation with a registered physician
              </h3>
              <p className="relative mt-3 text-body leading-relaxed text-muted">
                A CUP-registered physician reviews your medical history and
                determines whether you qualify for a low-THC cannabis prescription
                under Texas law.
              </p>

              <ul className="relative mt-6 grid grid-cols-1 gap-3">
                {doctorFeatures.map((feature) => (
                  <DoctorFeatureCard key={feature.title} feature={feature} />
                ))}
              </ul>
            </div>
          </article>
        </ScrollReveal>
      </Container>
    </section>
  );
}
