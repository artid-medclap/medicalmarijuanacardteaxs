"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { useState, type PointerEvent } from "react";

export function HomeHeroSection() {
  const [tilt, setTilt] = useState({ x: 8, y: -10 });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -14, y: px * 16 });
  };

  return (
    <section
      id="home"
      className="hero-scene relative overflow-hidden bg-[linear-gradient(120deg,#f9eeea_0%,#d9efef_40%,#e7f6df_72%,#f9eeea_100%)] pt-32 pb-16 md:pt-40 md:pb-20"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 8, y: -10 })}
    >
      <div className="hero-scene-stage pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="hero-scene-world"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <div className="hero-grad-wash" />
          <span className="hero-orb hero-orb-a" />
          <span className="hero-orb hero-orb-b" />
          <span className="hero-orb hero-orb-d" />
        </div>
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          {/* <p className="animate-hero-in inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-3.5 py-1.5 text-body font-medium text-primary shadow-[var(--shadow-soft)] backdrop-blur-md">
            <BadgeCheck className="h-4 w-4 text-accent" aria-hidden />
            Texas Compassionate Use Program
          </p> */}

          <h1 className="animate-hero-in-delay-1 mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,5.8vw,4.75rem)] font-bold leading-[1.08] tracking-tight text-foreground">
            Get a Texas{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Medical Marijuana
            </span>{" "}
            Card Online
          </h1>

          <p className="animate-hero-in-delay-2 mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            Complete your medical marijuana evaluation from home with a
            Texas-registered physician. Find out if you qualify for the Texas
            Compassionate Use Program (TCUP), with clear guidance at every
            step.
          </p>

          <div className="animate-hero-in-delay-3 mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="#apply" size="lg" className="min-h-12 gap-2 px-7">
              Start Your Evaluation
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Button>
            <Button href="#process" variant="outline" size="lg">
              See How It Works
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
