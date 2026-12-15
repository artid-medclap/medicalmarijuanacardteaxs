"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Home, RefreshCw } from "lucide-react";
import Image from "next/image";
import { useState, type PointerEvent, type ReactNode } from "react";

function RenewalCard({
  children,
  delay,
  from,
  image,
  imageAlt,
}: {
  children: ReactNode;
  delay: number;
  from: "left" | "right";
  image: string;
  imageAlt: string;
}) {
  const rest = { x: 4, y: from === "left" ? 6 : -6 };
  const [tilt, setTilt] = useState(rest);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  };

  return (
    <ScrollReveal startHidden from={from} delay={delay} className="flex h-full">
      <article
        className="prep-media-card flex h-full w-full flex-col overflow-hidden"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt(rest)}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <div className="renewal-card-photo relative aspect-[16/9] min-h-56 w-full shrink-0 overflow-hidden sm:min-h-64 lg:min-h-[18rem]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover object-center"
            sizes="(min-width: 1024px) 44vw, 94vw"
            priority={false}
          />
        </div>
        <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">{children}</div>
      </article>
    </ScrollReveal>
  );
}

export function RenewalSection() {
  return (
    <section
      id="renewal"
      className="relative overflow-hidden bg-surface py-14 md:py-20"
    >
      <div className="prep-section-glow pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative">
        <ScrollReveal>
          <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Stay current
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-center text-h2 font-bold tracking-tight text-foreground">
            Medical Marijuana Prescription Renewal in Texas
          </h2>
        </ScrollReveal>

        <div className="prep-media-stage mt-10 grid items-stretch gap-5 lg:grid-cols-2 lg:gap-8">
          <RenewalCard
            from="left"
            delay={80}
            image="/images/renewal-prescription-review.jpg"
            imageAlt="Texas-registered physician reviewing a digital medical marijuana prescription for renewal"
          >
            <div className="flex items-start gap-3">
              <span className="prep-check-icon">
                <RefreshCw className="h-5 w-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-h3 font-semibold text-primary">
                  Stay on top of your prescription
                </h3>
                <p className="mt-2 text-body leading-relaxed text-muted">
                  Keeping track of your medical marijuana prescription can be
                  tricky, especially when Texas does not issue a physical
                  medical marijuana card. If your current prescription is
                  nearing the end of its authorized refills, you can schedule a
                  renewal evaluation with our Texas-registered physicians.
                </p>
              </div>
            </div>
          </RenewalCard>

          <RenewalCard
            from="right"
            delay={180}
            image="/images/renewal-home-evaluation.jpg"
            imageAlt="Patient completing an online medical marijuana renewal evaluation from home"
          >
            <div className="flex flex-1 flex-col">
              <div className="flex items-start gap-3">
                <span className="prep-check-icon">
                  <Home className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-h3 font-semibold text-primary">
                    Ready to Renew Your Prescription?
                  </h3>
                  <p className="mt-2 text-body leading-relaxed text-muted">
                    Get started with an online renewal evaluation from home.
                  </p>
                </div>
              </div>
              <Button
                href="#apply"
                size="lg"
                className="prep-cta mt-5 w-full sm:w-auto"
              >
                Renew Your Prescription
              </Button>
            </div>
          </RenewalCard>
        </div>
      </Container>
    </section>
  );
}
