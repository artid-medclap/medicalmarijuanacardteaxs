"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";
import {
  Headphones,
  MonitorSmartphone,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { useState, type PointerEvent } from "react";

type StoryCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const storyCards: StoryCard[] = [
  {
    title: "Doctor experience",
    description:
      "Learn how Texas patients describe their experience with physician-led evaluations.",
    icon: Stethoscope,
  },
  {
    title: "A simple process",
    description:
      "Discover how patients describe taking the first step through the online evaluation.",
    icon: MonitorSmartphone,
  },
  {
    title: "Helpful patient support",
    description:
      "See how patients describe getting assistance with next steps and questions.",
    icon: Headphones,
  },
];

function DiamondMovingRings({ reverse = false }: { reverse?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="pointer-events-none absolute h-[258px] w-[258px] rotate-45 overflow-visible sm:h-[274px] sm:w-[274px] lg:h-[258px] lg:w-[258px] xl:h-[296px] xl:w-[296px]"
      fill="none"
      aria-hidden
    >
      <rect
        x="2"
        y="2"
        width="96"
        height="96"
        rx="19"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="56 31.845"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="0"
          to={reverse ? "351.38" : "-351.38"}
          dur={reverse ? "14s" : "11s"}
          repeatCount="indefinite"
        />
      </rect>
    </svg>
  );
}

function StoryCard({
  story,
  index,
}: {
  story: StoryCard;
  index: number;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const Icon = story.icon;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  };

  return (
    <li className="flex items-center justify-center">
      <ScrollReveal
        delay={index * 120}
        className="flex items-center justify-center"
        startHidden
      >
        <article
          className="group relative flex h-[304px] w-[304px] items-center justify-center transition-transform duration-500 ease-premium will-change-transform motion-reduce:transition-none sm:h-[324px] sm:w-[324px] lg:h-[304px] lg:w-[304px] xl:h-[350px] xl:w-[350px]"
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
          style={{
            transform: `perspective(1100px) translateY(${hovering ? -8 : 0}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <DiamondMovingRings reverse={index % 2 === 1} />

          <div
            className={cn(
              "pointer-events-none absolute h-[242px] w-[242px] rotate-45 overflow-hidden rounded-[46px] border bg-card transition-[border-color,box-shadow] duration-500 ease-premium sm:h-[258px] sm:w-[258px] sm:rounded-[50px] lg:h-[242px] lg:w-[242px] lg:rounded-[46px] xl:h-[278px] xl:w-[278px] xl:rounded-[54px]",
              hovering
                ? "border-primary/35 shadow-[var(--shadow-card-hover)]"
                : "border-border/80 shadow-[var(--shadow-card)]"
            )}
            aria-hidden
          >
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/8 blur-2xl transition-transform duration-700 ease-premium group-hover:translate-x-2 group-hover:-translate-y-2" />
          </div>

          <div className="relative z-10 flex max-w-[205px] flex-col items-center text-center sm:max-w-[220px] lg:max-w-[205px] xl:max-w-[238px]">
            <div
              className={cn(
                "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-[inset_0_0_0_1px_rgb(0_107_114/10%)] transition-[transform,background-color,color] duration-500 ease-premium xl:h-14 xl:w-14",
                hovering
                  ? "-translate-y-1 scale-105 bg-primary text-white"
                  : "bg-primary/10 text-primary"
              )}
              style={{ transform: "translateZ(26px)" }}
            >
              <Icon className="h-6 w-6 xl:h-7 xl:w-7" aria-hidden />
            </div>
            <h3
              className="relative mt-3.5 text-[17px] font-semibold leading-snug text-foreground sm:text-[18px] lg:text-[17px] xl:text-h3"
              style={{ transform: "translateZ(18px)" }}
            >
              {story.title}
            </h3>
            <p
              className="relative mt-2 text-[13px] leading-relaxed text-muted sm:text-sm xl:text-[14.5px]"
              style={{ transform: "translateZ(12px)" }}
            >
              {story.description}
            </p>
          </div>
        </article>
      </ScrollReveal>
    </li>
  );
}

export function PatientStoriesSection() {
  return (
    <section
      id="patient-stories"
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
            Patient experiences
          </p>
          <h2 className="mx-auto mt-3 max-w-4xl text-center text-h2 font-bold tracking-tight text-foreground">
            What our patients are saying
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-body leading-relaxed text-muted">
            Real stories from Texas patients who took the first step with
            Medical Marijuana Doctor Texas. See what they say about our doctors
            and how simple the process felt.
          </p>
        </ScrollReveal>

        <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 xl:gap-14 [&>li:last-child]:sm:col-span-2 [&>li:last-child]:lg:col-span-1">
          {storyCards.map((story, index) => (
            <StoryCard key={story.title} story={story} index={index} />
          ))}
        </ul>

        <ScrollReveal delay={160} className="mt-10" startHidden>
          <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-primary/20 bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
              aria-hidden
            />
            <div className="relative text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                Ready to Find Out If You Qualify?
              </p>
              <h3 className="mx-auto mt-3 max-w-3xl text-h2 font-bold tracking-tight text-foreground">
                Take the first step toward understanding your eligibility for the
                Texas Compassionate Use Program.
              </h3>
              <Button href="#apply" size="lg" className="mt-7">
                Start My Evaluation
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
