"use client";

import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { whyChooseItems } from "@/data/homepage";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type PointerEvent } from "react";

type CardDepth = {
  blur: number;
  scale: number;
  opacity: number;
};

const DEFAULT_DEPTH: CardDepth = { blur: 0, scale: 1, opacity: 1 };

function WhyChooseCard({
  item,
  index,
  depth,
}: {
  item: (typeof whyChooseItems)[number];
  index: number;
  depth: CardDepth;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const Icon = item.icon;
  const isBuried = depth.blur > 0.4;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (isBuried || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -6, y: px * 8 });
  };

  return (
    <li
      data-why-card
      className="sticky"
      style={{
        top: `calc(6rem + ${index * 14}px)`,
        zIndex: index + 1,
      }}
    >
      <div
        className="origin-top transition-[transform,filter,opacity] duration-200 ease-out will-change-[transform,filter,opacity] motion-reduce:transform-none motion-reduce:filter-none motion-reduce:opacity-100"
        style={{
          transform: `scale(${depth.scale})`,
          filter: depth.blur > 0.05 ? `blur(${depth.blur.toFixed(2)}px)` : "none",
          opacity: depth.opacity,
        }}
      >
        <article
          className={cn(
            "group relative overflow-hidden rounded-[22px] border border-border/90 bg-card p-6 shadow-[0_18px_40px_-16px_rgb(0_107_114/18%)] transition-[transform,border-color,box-shadow] duration-500 ease-premium will-change-transform motion-reduce:transition-none sm:p-7",
            hovering &&
              !isBuried &&
              "border-primary/35 shadow-[var(--shadow-card-hover)]"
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
          style={{
            transform: `perspective(1100px) translateY(${hovering && !isBuried ? -4 : 0}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-primary/8 blur-2xl transition-transform duration-700 ease-premium group-hover:translate-x-3 group-hover:-translate-y-2"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-primary/60"
            aria-hidden
          />

          <div className="relative flex items-start gap-4">
            <div
              className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-[inset_0_0_0_1px_rgb(0_107_114/12%)] transition-[transform,background-color,color] duration-500 ease-premium",
                hovering && !isBuried
                  ? "scale-105 bg-primary text-white"
                  : "bg-primary/10 text-primary"
              )}
              style={{ transform: "translateZ(24px)" }}
              aria-hidden
            >
              <Icon className="h-6 w-6" />
            </div>

            <div className="min-w-0 flex-1" style={{ transform: "translateZ(18px)" }}>
              <h3 className="text-h3 font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-body">
                {item.description}
              </p>
            </div>
          </div>
        </article>
      </div>
    </li>
  );
}

export function WhyChooseSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const [depths, setDepths] = useState<CardDepth[]>(() =>
    whyChooseItems.map(() => DEFAULT_DEPTH)
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    let frameId = 0;

    const updateDepths = () => {
      frameId = 0;
      const cards = listRef.current?.querySelectorAll<HTMLElement>("[data-why-card]");
      if (!cards?.length) {
        return;
      }

      const rects = Array.from(cards, (card) => card.getBoundingClientRect());
      const nextDepths: CardDepth[] = rects.map((rect, index) => {
        let buried = 0;
        const threshold = Math.max(1, rect.height * 0.78);

        for (let j = index + 1; j < rects.length; j += 1) {
          const overlap = Math.max(0, rect.bottom - rects[j].top);
          if (overlap > 0) {
            buried += Math.min(1, overlap / threshold);
          }
        }

        return {
          blur: Math.min(8, buried * 3.1),
          scale: Math.max(0.88, 1 - buried * 0.042),
          opacity: Math.max(0.58, 1 - buried * 0.13),
        };
      });

      setDepths(nextDepths);
    };

    const scheduleUpdate = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateDepths);
      }
    };

    updateDepths();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <section
      id="why-choose"
      className="relative overflow-x-clip bg-surface-alt py-12 md:py-16"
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
            Patient-focused care
          </p>
          <h2 className="mx-auto mt-3 max-w-4xl text-center text-h2 font-bold tracking-tight text-foreground">
            Why choose Medical Marijuana Doctor Texas
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-body leading-relaxed text-muted">
            At Medical Marijuana Doctor Texas, we bring together physician-led
            evaluations, patient assistance, and secure online access to make
            each step easier to understand.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={120} className="mt-5" startHidden>
          <div className="mx-auto max-w-2xl rounded-full border border-primary/15 bg-white/80 px-5 py-3 text-center shadow-[var(--shadow-soft)] backdrop-blur-sm">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
              What Makes Your Experience Different?
            </p>
          </div>
        </ScrollReveal>

        <ol
          ref={listRef}
          className="relative mx-auto mt-8 flex max-w-2xl flex-col gap-8 pb-8 sm:gap-10 sm:pb-12"
        >
          {whyChooseItems.map((item, index) => (
            <WhyChooseCard
              key={item.title}
              item={item}
              index={index}
              depth={depths[index] ?? DEFAULT_DEPTH}
            />
          ))}
        </ol>
      </Container>
    </section>
  );
}