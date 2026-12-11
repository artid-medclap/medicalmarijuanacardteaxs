import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/homepage";
import Image from "next/image";

const RING_RADIUS = 47.2;
const RING_DASHARRAY = [30, 18, 22, 16, 28, 20] as const;

function ringGapDotPositions(count: number) {
  const circumference = 2 * Math.PI * RING_RADIUS;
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
  return gapMids.filter((_, i) => i % step === 0).slice(0, count).map((arc) => {
    const radians = arc / RING_RADIUS;
    return {
      cx: 50 + RING_RADIUS * Math.cos(radians),
      cy: 50 + RING_RADIUS * Math.sin(radians),
    };
  });
}

const RING_DOTS = ringGapDotPositions(3);

export function ProcessSection() {
  return (
    <section id="process" className="py-16 md:py-24">
      <Container>
        <ScrollReveal>
          <SectionHeading
            title="Three Simple Steps to Get a Medical Marijuana Card in Texas"
            description="We connect you with experienced Texas physicians registered under the Texas Compassionate Use Program (CUP), in compliance with Department of Public Safety (DPS) regulations."
          />
        </ScrollReveal>

        <ol className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <li key={step.step} className="flex min-h-[420px]">
              <ScrollReveal
                delay={index * 120}
                className="flex h-full w-full flex-1"
              >
                <Card hover  className="relative min-h-[420px] overflow-visible">
                  <div className="relative mx-auto aspect-square w-full max-w-[240px] sm:max-w-[260px]">
                    <div className="absolute inset-[2.8%] overflow-hidden rounded-full bg-white shadow-[var(--shadow-soft)]">
                      <Image
                        src={step.image}
                        alt={step.imageAlt}
                        fill
                        className="object-cover transition-transform duration-500 ease-premium group-hover:scale-105"
                        sizes="(min-width: 1024px) 30vw, 80vw"
                      />
                    </div>

                    <svg
                      viewBox="0 0 100 100"
                      className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible"
                      fill="none"
                      aria-hidden
                    >
                      <g>
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="0 50 50"
                          to="360 50 50"
                          dur="18s"
                          repeatCount="indefinite"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r={RING_RADIUS}
                          stroke="var(--color-accent)"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                          strokeDasharray={RING_DASHARRAY.join(" ")}
                        />
                        {RING_DOTS.map((dot) => (
                          <circle
                            key={`${dot.cx}-${dot.cy}`}
                            cx={dot.cx}
                            cy={dot.cy}
                            r="2.8"
                            fill="var(--color-accent)"
                          />
                        ))}
                      </g>
                    </svg>

                    <span className="absolute -left-1 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-step text-body font-bold text-foreground shadow-[var(--shadow-soft)] ring-2 ring-white transition-transform duration-300 ease-premium group-hover:scale-110">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="mt-6 text-center text-h3 font-semibold text-accent">
                    {step.title}
                  </h3>
                  <p className="mt-3 flex-1 text-center text-body leading-relaxed text-muted">
                    {step.description}
                  </p>
                </Card>
              </ScrollReveal>
            </li>
          ))}
        </ol>

        <ScrollReveal className="mt-10 text-center" delay={200}>
          <Button href="#apply" size="lg">
            Apply For Your Texas Medical Marijuana Cannabis Evaluation Card
          </Button>
        </ScrollReveal>
      </Container>
    </section>
  );
}
