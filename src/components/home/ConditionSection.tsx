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
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";

type Condition = {
  name: string;
  icon: (typeof qualifyingConditions)[number]["icon"];
};

/* ---------- tweak these ---------- */
const VISIBLE_CARD_COUNT = 6; // cards on screen at once
const DRIFT_EVERY_MS = 1500; // one card glides to a new spot this often
const SWAP_EVERY_MS = 2600; // one card fades out and is replaced this often
const FADE_MS = 650; // fade duration (keep in sync with duration-[650ms] below)
/* --------------------------------- */

const RANDOM_CONDITIONS = qualifyingConditions.filter(
  (condition) => condition.name !== "Crohn’s disease"
);

/**
 * Each slot owns a zone of the blob (2 columns x 3 rows) so cards stay
 * spread out. Inside its zone a card picks a random x / y (in %).
 * x / y are 0–100 positions across the free space of the stage, so a card
 * never leaves the blob area, whatever its width.
 */
const ZONES = [
  { x: [0, 32], y: [0, 24] },
  { x: [58, 100], y: [6, 30] },
  { x: [0, 36], y: [38, 62] },
  { x: [54, 100], y: [44, 68] },
  { x: [4, 40], y: [76, 100] },
  { x: [52, 96], y: [80, 100] },
];

const between = ([min, max]: number[]) => min + Math.random() * (max - min);
const pickPoint = (zone: number) => ({
  x: between(ZONES[zone % ZONES.length].x),
  y: between(ZONES[zone % ZONES.length].y),
});
const initialPoint = (zone: number) => {
  const selectedZone = ZONES[zone % ZONES.length];
  return {
    x: (selectedZone.x[0] + selectedZone.x[1]) / 2,
    y: (selectedZone.y[0] + selectedZone.y[1]) / 2,
  };
};

type Slot = {
  id: number; // changes on swap so React remounts the card
  item: Condition;
  x: number;
  y: number;
  visible: boolean;
};

function OrbitCard({ name, icon: Icon }: Condition) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardWidth =
    name.length <= 18 ? 10.5 : name.length <= 34 ? 14.5 : 24;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 12 });
  };

  return (
    <article
      className="condition-orbit-card condition-random-card relative justify-start text-left"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        width: `${cardWidth}rem`,
        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      <span className="prep-check-icon">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <p className="min-w-0 shrink-0 whitespace-nowrap text-left text-[13px] font-semibold leading-none text-foreground sm:text-sm">
        {name}
      </p>
    </article>
  );
}

function FloatingCards() {
  const [slots, setSlots] = useState<Slot[]>(() =>
    RANDOM_CONDITIONS.slice(0, VISIBLE_CARD_COUNT).map((item, i) => ({
      id: i,
      item,
      ...initialPoint(i),
      visible: true,
    }))
  );
  const [announce, setAnnounce] = useState("");

  const slotsRef = useRef(slots);
  const pool = useRef<Condition[]>(RANDOM_CONDITIONS.slice(VISIBLE_CARD_COUNT));
  const hovering = useRef(false);
  const nextId = useRef(VISIBLE_CARD_COUNT);
  const busy = useRef<Set<number>>(new Set());
  const timers = useRef<number[]>([]);

  const commit = useCallback((next: Slot[]) => {
    slotsRef.current = next;
    setSlots(next);
  }, []);

  useEffect(() => {
    commit(
      slotsRef.current.map((slot, i) => ({
        ...slot,
        ...pickPoint(i),
      }))
    );
  }, [commit]);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const pickIdleSlot = () => {
    const free = slotsRef.current
      .map((_, i) => i)
      .filter((i) => !busy.current.has(i));
    return free.length ? free[Math.floor(Math.random() * free.length)] : -1;
  };

  // a card glides to a new random spot inside its zone
  const drift = useCallback(() => {
    const index = pickIdleSlot();
    if (index < 0) return;
    commit(
      slotsRef.current.map((slot, i) =>
        i === index ? { ...slot, ...pickPoint(i) } : slot
      )
    );
  }, [commit]);

  // a card fades out, is replaced by a new condition, then fades in elsewhere
  const swap = useCallback(() => {
    if (pool.current.length < 1) return;
    const index = pickIdleSlot();
    if (index < 0) return;
    busy.current.add(index);

    commit(
      slotsRef.current.map((slot, i) =>
        i === index ? { ...slot, visible: false } : slot
      )
    );

    later(() => {
      const outgoing = slotsRef.current[index].item;
      const pickAt = Math.floor(Math.random() * pool.current.length);
      const [incoming] = pool.current.splice(pickAt, 1);
      pool.current.push(outgoing);

      commit(
        slotsRef.current.map((slot, i) =>
          i === index
            ? {
                id: nextId.current++,
                item: incoming,
                ...pickPoint(i),
                visible: false,
              }
            : slot
        )
      );
      setAnnounce(`New card: ${incoming.name}`);

      // next frame -> fade in at its new position
      later(() => {
        commit(
          slotsRef.current.map((slot, i) =>
            i === index ? { ...slot, visible: true } : slot
          )
        );
        busy.current.delete(index);
      }, 60);
    }, FADE_MS);
  }, [commit, later]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const active = () =>
      !hovering.current && document.visibilityState === "visible";

    const driftTimer = window.setInterval(() => active() && drift(), DRIFT_EVERY_MS);
    const swapTimer = window.setInterval(() => active() && swap(), SWAP_EVERY_MS);

    return () => {
      window.clearInterval(driftTimer);
      window.clearInterval(swapTimer);
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, [drift, swap]);

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-xl sm:aspect-[6/5]"
      aria-label="Qualifying conditions"
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
     

      {slots.map((slot, i) => (
        <div
          key={slot.id}
          className="absolute w-[11.5rem] sm:w-[13.5rem]"
          style={{
            left: `${slot.x}%`,
            top: `${slot.y}%`,
            // keeps the card fully inside the stage at 0% and 100%
            transform: `translate(-${slot.x}%, -${slot.y}%) scale(${slot.visible ? 1 : 0.88})`,
            opacity: slot.visible ? 1 : 0,
            transition: `left 5s ease-in-out, top 5s ease-in-out, transform 5s ease-in-out, opacity ${FADE_MS}ms ease`,
            zIndex: 10 + (i % 3),
            pointerEvents: slot.visible ? "auto" : "none",
          }}
        >
          {/* gentle up/down float layer (uses your existing .condition-card-float) */}
          <div
            className="condition-card-float [&>article]:w-full"
            style={
              {
                "--float-d": `${5 + (i % 3)}s`,
                "--float-delay": `-${(i * 0.7).toFixed(1)}s`,
              } as CSSProperties
            }
          >
            <OrbitCard {...slot.item} />
          </div>
        </div>
      ))}

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}

export function ConditionSection() {
  return (
    <section
      id="conditions"
      className="process-section-bg relative overflow-hidden py-10 md:py-16"
    >
      <div className="process-section-wash pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-left lg:col-span-6">
            <ScrollReveal>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                Who may qualify
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,4vw,3.25rem)] font-bold leading-tight tracking-tight text-foreground">
                Qualifying conditions in Texas
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {conditionsIntro}
              </p>
              <p className="mt-3 text-lg leading-relaxed text-muted">
                {conditionsDisclaimer}
              </p>
            </ScrollReveal>

          </div>

          <div className="lg:col-span-6">
            <div className="mx-auto w-full max-w-2xl lg:ml-auto lg:mr-0">
              <FloatingCards />
            </div>
          </div>
        </div>

        <ScrollReveal
          className="mt-10 rounded-[var(--radius-card)] border border-primary/15 bg-[#e7f3f3]/85 p-7 shadow-[var(--shadow-card)] sm:p-9"
          delay={120}
          startHidden
        >
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-h3 font-bold tracking-tight text-primary sm:text-[26px]">
                {multipleConditionsTitle}
              </h3>
              <p className="mt-3 max-w-4xl text-body leading-relaxed text-muted">
                {multipleConditionsCopy}
              </p>
            </div>
            <Button
              href="#apply"
              size="lg"
              className="prep-cta min-w-[230px] lg:min-w-[260px]"
            >
              Talk to a Physician
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
