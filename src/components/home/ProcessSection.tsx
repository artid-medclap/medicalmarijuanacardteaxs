"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/homepage";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const INNER_RING_RADIUS = 47.2;
const OUTER_RING_RADIUS = 50.8;
const RING_DASHARRAY = [30, 18, 22, 16, 28, 20] as const;
const OUTER_RING_DASHARRAY = "55 25";

function ringGapDotPositions(radius: number, count: number) {
  const circumference = 2 * Math.PI * radius;
  const gapMids: number[] = [];
  let offset = 0;
  let index = 0;

  while (offset < circumference && gapMids.length < 8) {
    const segment = RING_DASHARRAY[index % RING_DASHARRAY.length];
    const isGap = index % 2 === 1;
    const length = Math.min(segment, circumference - offset);

    if (isGap && length > 14) {
      gapMids.push(offset + length / 2);
    }

    offset += length;
    index += 1;
  }

  const step = Math.max(1, Math.floor(gapMids.length / count));
  return gapMids
    .filter((_, i) => i % step === 0)
    .slice(0, count)
    .map((arc) => {
      const radians = arc / radius;
      return {
        cx: 50 + radius * Math.cos(radians),
        cy: 50 + radius * Math.sin(radians),
      };
    });
}

const INNER_RING_DOTS = ringGapDotPositions(INNER_RING_RADIUS, 3);

function ProcessImageRing({
  radius,
  dots = [],
  duration,
  reverse = false,
  dashArray = RING_DASHARRAY.join(" "),
  active,
}: {
  radius: number;
  dots?: readonly { cx: number; cy: number }[];
  duration: string;
  reverse?: boolean;
  dashArray?: string;
  active: boolean;
}) {
  return (
    <g>
      <animateTransform
        attributeName="transform"
        type="rotate"
        from={reverse ? "360 50 50" : "0 50 50"}
        to={reverse ? "0 50 50" : "360 50 50"}
        dur={duration}
        repeatCount="indefinite"
        begin={active ? "0s" : "indefinite"}
        restart={active ? "always" : "never"}
      />
      <circle
        cx="50"
        cy="50"
        r={radius}
        stroke="var(--color-accent)"
        strokeWidth="0.75"
        strokeLinecap="round"
        strokeDasharray={dashArray}
      />
      {dots.map((dot) => (
        <circle
          key={`${radius}-${dot.cx}-${dot.cy}`}
          cx={dot.cx}
          cy={dot.cy}
          r="2.8"
          fill="var(--color-accent)"
        />
      ))}
    </g>
  );
}

function ProcessPortrait({
  image,
  imageAlt,
  tiltFrom,
}: {
  image: string;
  imageAlt: string;
  tiltFrom: "left" | "right";
}) {
  const rest = tiltFrom === "left" ? { x: 6, y: -10 } : { x: 6, y: 10 };
  const [tilt, setTilt] = useState(rest);
  const [hovering, setHovering] = useState(false);
  const ringRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ringRef.current;
    if (!svg) {
      return;
    }

    if (hovering) {
      svg.unpauseAnimations();
    } else {
      svg.pauseAnimations();
    }
  }, [hovering]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -12, y: px * 16 });
  };

  return (
    <div
      className="process-portrait-stage mx-auto w-full max-w-[280px] sm:max-w-[320px]"
      onPointerEnter={() => setHovering(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setHovering(false);
        setTilt(rest);
      }}
    >
      <div
        className="process-portrait relative aspect-square w-full overflow-visible"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <div className="process-portrait-glow" aria-hidden />
        <div className="absolute inset-[2.8%] overflow-hidden rounded-full bg-white shadow-[var(--shadow-card-hover)]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 18vw, 55vw"
          />
        </div>
        <svg
          ref={ringRef}
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible"
          fill="none"
          aria-hidden
        >
          <ProcessImageRing
            radius={INNER_RING_RADIUS}
            dots={INNER_RING_DOTS}
            duration="18s"
            active={hovering}
          />
          <ProcessImageRing
            radius={OUTER_RING_RADIUS}
            duration="24s"
            reverse
            dashArray={OUTER_RING_DASHARRAY}
            active={hovering}
          />
        </svg>
        {/* <span className="absolute -left-0.5 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-step text-sm font-bold text-foreground shadow-[var(--shadow-soft)] ring-2 ring-white">
          {step}
        </span> */}
      </div>
    </div>
  );
}

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollShift, setScrollShift] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const onScroll = () => {
      const node = sectionRef.current;
      if (!node) {
        return;
      }

      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const traveled = viewport - rect.top;
      const range = rect.height + viewport;
      const progress = Math.min(1, Math.max(0, traveled / range));
      setScrollShift(progress);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="process-section-bg relative overflow-hidden py-12 md:py-16"
    >
      <div
        className="process-section-wash pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          transform: `translate3d(0, ${scrollShift * 36}px, 0)`,
        }}
      />
      <div
        className="relative"
        style={{
          transform: `translate3d(0, ${scrollShift * -22}px, 0)`,
        }}
      >
      <Container>
        <ScrollReveal>
          <SectionHeading
            title=" How to Get Evaluated for Medical Marijuana: Step by Step"
            description="Your medical marijuana evaluation starts with a few simple steps. From sharing your medical records to speaking with your Texas-registered physician, here's what you can expect throughout the process."
            
          />
        </ScrollReveal>

        <ol className="relative mx-auto mt-8 max-w-4xl space-y-5 lg:space-y-0">
          {processSteps.map((step, index) => {
            const imageRight = index % 2 === 1;

            return (
              <li key={step.step} className="relative">
                <div className="grid items-center gap-3 lg:grid-cols-2 lg:gap-6 lg:py-1">
                  <ScrollReveal
                    startHidden
                    delay={index * 220}
                    from={imageRight ? "right" : "left"}
                    className={cn(
                      "relative z-10 flex justify-center",
                      imageRight && "lg:order-2"
                    )}
                  >
                    <ProcessPortrait
                      image={step.image}
                      imageAlt={step.imageAlt}
                      tiltFrom={imageRight ? "right" : "left"}
                    />
                  </ScrollReveal>
                  <ScrollReveal
                    startHidden
                    delay={index * 220 + 160}
                    from={imageRight ? "left" : "right"}
                    className={cn(
                      "relative z-10 mx-auto w-full max-w-md",
                      imageRight
                        ? "lg:order-1 lg:mx-0 lg:justify-self-end"
                        : "lg:mx-0"
                    )}
                  >
                    <article
                      className={cn(
                        "process-copy-box",
                        imageRight && "lg:text-right"
                      )}
                    >
                      <h3 className="text-h3 font-semibold text-primary">
                        {step.step}. {step.title}
                      </h3>
                      <p className=" mt-2 text-sm leading-relaxed text-muted sm:text-body">
                        {step.description}
                      </p>
                      {/* <p className="mt-2 text-sm leading-relaxed text-muted sm:text-body">
                        {step.descriptionLink ? (
                          <>
                            {step.description.split(step.descriptionLink.text)[0]}
                            <a
                              href={step.descriptionLink.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-accent"
                            >
                              {step.descriptionLink.text}
                            </a>
                            {step.description.split(step.descriptionLink.text)[1]}
                          </>
                        ) : (
                          step.description
                        )}
                      </p> */}
                    </article>
                  </ScrollReveal>
                </div>
                {index < processSteps.length - 1 ? (
                  <svg
                    className="pointer-events-none absolute inset-x-0 top-1/2 z-0 hidden h-full w-full overflow-visible lg:block"
                    aria-hidden
                  >
                    <line
                      x1={imageRight ? "75%" : "25%"}
                      y1="0"
                      x2={imageRight ? "25%" : "75%"}
                      y2="100%"
                      stroke="rgb(0 107 114 / 32%)"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                ) : null}
              </li>
            );
          })}
        </ol>

        <ScrollReveal className="mx-auto mt-8 max-w-2xl text-center" delay={120} startHidden>
          <p className="text-sm leading-relaxed text-muted">
            <span className="font-semibold text-primary">
              No card, no extra paperwork:
            </span>{" "}
            Texas does not issue a separate medical marijuana card. Your
            physician enters your prescription into the CURT, and this is all
            you need to get started.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-6 text-center" delay={200} startHidden>
          <Button href="#apply" size="lg">
            Start Your Evaluation
          </Button>
        </ScrollReveal>
      </Container>
      </div>
    </section>
  );
}
