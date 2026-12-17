
"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { prepChecklistItems } from "@/data/homepage";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const FIRST_GROUP = prepChecklistItems.slice(0, 3);
const SECOND_GROUP = prepChecklistItems.slice(3);

function LadderCard({
  title,
  icon: Icon,
  index,
  active,
  previous,
  distance,
  revealed,
}: {
  title: string;
  icon: (typeof prepChecklistItems)[number]["icon"];
  index: number;
  active: boolean;
  previous: boolean;
  distance: number;
  revealed: boolean;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const fromLeft = index % 2 === 0;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -10, y: px * 14 });
  };

  const isPrevious = revealed && previous;
  const blur = isPrevious ? Math.min(7, distance * 3.2) : 0;
  const opacity = revealed
    ? isPrevious
      ? Math.max(0.42, 1 - distance * 0.22)
      : 1
    : 0;

  const scale = isPrevious
    ? Math.max(0.96, 1 - distance * 0.02)
    : hovering
      ? 1.03
      : 1;

  const lift = revealed ? (hovering ? -6 : 0) : 28;
  const depth = hovering ? 28 : 0;

  return (
    <article
      data-ladder-card
      data-index={index}
      className={cn(
        "prep-ladder-card w-full lg:w-[94%]",
        fromLeft ? "mr-auto" : "ml-auto",
        active && "is-active",
        hovering && "is-hovering",
        revealed ? "is-revealed" : "is-hidden"
      )}
      onPointerEnter={() => setHovering(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setHovering(false);
        setTilt({ x: 0, y: 0 });
      }}
      style={{
        transform: `translateY(${lift}px) translateZ(${depth}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${scale})`,
        filter: `blur(${blur}px)`,
        opacity: revealed ? opacity : 0,
        transitionDelay: revealed ? `${(index % 3) * 110}ms` : "0ms",
      }}
    >
      {/* Icon positioned just before the content */}
      <div className="flex items-center justify-center gap-3">
        <span className="prep-check-icon shrink-0">
          <Icon className="h-5 w-5" aria-hidden />
        </span>

        <p className="min-w-0 whitespace-nowrap text-left text-sm font-medium leading-snug text-foreground sm:text-body">
          {title}
        </p>
      </div>
    </article>
  );
}

// function MediaCard() {
//   const rest = { x: 4, y: -6 };
//   const [tilt, setTilt] = useState(rest);

//   const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
//     const rect = event.currentTarget.getBoundingClientRect();
//     const px = (event.clientX - rect.left) / rect.width - 0.5;
//     const py = (event.clientY - rect.top) / rect.height - 0.5;
//     setTilt({ x: py * -10, y: px * 12 });
//   };
// }
//   return (
//     <aside
//       className="prep-media-card w-full space-y-3 p-5 md:p-7"
//       onPointerMove={handlePointerMove}
//       onPointerLeave={() => setTilt(rest)}
//       style={{
//         transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
//       }}
//     >
//       <h3 className="text-h3 font-semibold text-primary">
//         What if you don&apos;t have your medical records ready?
//       </h3>

//       <p className="text-body leading-relaxed text-muted">
//         No problem. You can still complete your evaluation. Our licensed
//         physicians will review your symptoms and medical history during your
//         consultation.
//       </p>

//       <p className="prep-info-chip flex items-start gap-3 rounded-2xl bg-primary/8 px-4 py-3 text-sm font-medium leading-relaxed text-foreground">
//         <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
//         Having your records can help, but they are not always required.
//       </p>
//     </aside>
//   );
// }

export function BenefitSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondVisible, setSecondVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onScroll = () => {
      const cards = listRef.current?.querySelectorAll<HTMLElement>(
        "[data-ladder-card]"
      );

      if (!cards?.length) {
        return;
      }

      const viewport = window.innerHeight || 1;
      const focusY = viewport * 0.42;
      let best = 0;
      let bestDist = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const dist = Math.abs(mid - focusY);

        if (dist < bestDist) {
          bestDist = dist;
          best = index;
        }
      });

      setActiveIndex(best);

      const firstGroupLast = cards[2];

      if (firstGroupLast) {
        const rect = firstGroupLast.getBoundingClientRect();

        if (rect.top < viewport * 0.62) {
          setSecondVisible(true);
        }
      }
    };

    if (prefersReducedMotion) {
      setSecondVisible(true);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const renderGroup = (
    items: typeof prepChecklistItems,
    offset: number,
    revealed: boolean
  ) =>
    items.map((item, localIndex) => {
      const index = offset + localIndex;

      return (
        <li key={item.title} className="prep-ladder-step relative">
          {localIndex < items.length - 1 || offset === 0 ? (
            <span className="prep-ladder-rail" aria-hidden />
          ) : null}

          <LadderCard
            title={item.title}
            icon={item.icon}
            index={index}
            active={activeIndex === index}
            previous={index < activeIndex}
            distance={Math.abs(activeIndex - index)}
            revealed={revealed}
          />
        </li>
      );
    });

  return (
    <section
      id="benefits"
      className="relative overflow-hidden bg-surface py-14 md:py-20"
    >
      <div
        className="prep-section-glow pointer-events-none absolute inset-0"
        aria-hidden
      />

      <Container className="relative">
        <ScrollReveal>
          <h2 className="mx-auto mt-3 max-w-3xl text-center text-h2 font-bold tracking-tight text-foreground">
            What Do You Need to Get a Medical Marijuana Prescription in Texas?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-center text-body leading-relaxed text-muted">
            Before your evaluation, keep these details ready to make the process
            easier.
          </p>
        </ScrollReveal>

        <p className="mt-8 text-center">
          <span className="inline-flex rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white">
            Your preparation checklist
          </span>
        </p>

        <div ref={listRef} className="prep-ladder mx-auto mt-8 max-w-xl">
          <ol className="prep-check-stage space-y-6 md:space-y-7">
            {renderGroup(FIRST_GROUP, 0, true)}
          </ol>

          <ol className="prep-check-stage mt-6 space-y-6 md:mt-7 md:space-y-7">
            {renderGroup(SECOND_GROUP, 3, secondVisible)}
          </ol>
        </div>

        <ScrollReveal className="mt-10" delay={160} startHidden>
          <div className="prep-media-stage mx-auto w-full max-w-3xl">
             <aside
      className="prep-media-card w-full space-y-3 p-5 md:p-7"
    >
      <h3 className="text-h3 font-semibold text-primary">
        What if you don't have your medical records ready?
      </h3>

      <p className="text-body leading-relaxed text-muted">
        No problem. You can still complete your evaluation. Our licensed
        physicians will review your symptoms and medical history during your
        consultation.
      </p>

      <p className="prep-info-chip flex items-start gap-3 rounded-2xl bg-primary/8 px-4 py-3 text-sm font-medium leading-relaxed text-foreground">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
        Having your records can help, but they are not always required.
      </p>
    </aside>
          </div>
        </ScrollReveal>

     <ScrollReveal className="mt-6 text-center" delay={200} startHidden>
          <Button href="#apply" size="lg">
            Start Your Evaluation
          </Button>
        </ScrollReveal>
      </Container>
    </section>
  );
}
