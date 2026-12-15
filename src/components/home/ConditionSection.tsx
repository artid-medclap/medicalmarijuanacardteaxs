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
import { cn } from "@/lib/utils";
import { useState, type PointerEvent } from "react";

const LEFT_COLUMN = qualifyingConditions.filter((_, index) => index % 2 === 0);
const RIGHT_COLUMN = qualifyingConditions.filter((_, index) => index % 2 === 1);

function OrbitCard({
  name,
  icon: Icon,
}: {
  name: string;
  icon: (typeof qualifyingConditions)[number]["icon"];
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 12 });
  };

  return (
    <article
      className="condition-orbit-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      <span className="prep-check-icon">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <p className="min-w-0 text-sm font-semibold leading-snug text-foreground md:text-body">
        {name}
      </p>
    </article>
  );
}

function OrbitColumn({
  items,
  direction,
}: {
  items: typeof qualifyingConditions;
  direction: "up" | "down";
}) {
  const loop = [...items, ...items];

  return (
    <div className={cn("condition-orbit-col", direction === "down" && "is-down")}>
      <div className="condition-orbit-track">
        {loop.map((condition, index) => (
          <OrbitCard
            key={`${condition.name}-${index}`}
            name={condition.name}
            icon={condition.icon}
          />
        ))}
      </div>
    </div>
  );
}

export function ConditionSection() {
  return (
    <section
      id="conditions"
      className="process-section-bg relative overflow-hidden py-14 md:py-20"
    >
      <div className="process-section-wash pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-left lg:col-span-6">
            <ScrollReveal>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                Who may qualify
              </p>
              <h2 className="mt-3 text-h2 font-bold tracking-tight text-foreground">
                Qualifying conditions in Texas
              </h2>
              <p className="mt-3 text-body leading-relaxed text-muted">
                {conditionsIntro}
              </p>
              <p className="mt-3 text-body leading-relaxed text-muted">
                {conditionsDisclaimer}
              </p>
            </ScrollReveal>

            <ScrollReveal className="mt-6 border-t border-primary/15 pt-6" delay={120} startHidden>
              <h3 className="text-h3 font-semibold text-primary">
                {multipleConditionsTitle}
              </h3>
              <p className="mt-2.5 text-body leading-relaxed text-muted">
                {multipleConditionsCopy}
              </p>
              <Button href="#apply" size="lg" className="prep-cta mt-6">
                Talk to a Physician
              </Button>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <div
              className="condition-orbit mx-auto max-w-2xl lg:max-w-none"
              aria-label="Qualifying conditions"
            >
              <OrbitColumn items={LEFT_COLUMN} direction="up" />
              <OrbitColumn items={RIGHT_COLUMN} direction="down" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
