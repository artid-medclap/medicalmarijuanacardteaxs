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

const VISIBLE_CARD_COUNT = 8;
const SWAP_EVERY_MS = 4200;

const RANDOM_CONDITIONS = qualifyingConditions.filter(
  (condition) => condition.name !== "Crohn’s disease"
);

type Slot = {
  id: number; // changes on each swap, so the enter animation restarts
  item: Condition;
  phase: "idle" | "in";
  fx: { dx: number; dy: number; dr: number };
};

const rnd = (n: number) => (Math.random() * 2 - 1) * n;

function OrbitCard({ name, icon: Icon }: Condition) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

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
      style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
    >
      <span className="prep-check-icon">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <p className="min-w-0 text-left text-[13px] font-semibold leading-snug text-foreground sm:text-sm">
        {name}
      </p>
    </article>
  );
}

function FloatingCards() {
  const [slots, setSlots] = useState<Slot[]>(() =>
    RANDOM_CONDITIONS.slice(0, VISIBLE_CARD_COUNT).map((c, i) => ({
      id: i,
      item: c,
      phase: "idle",
      fx: { dx: 0, dy: 0, dr: 0 },
    })),
  );
  const [announce, setAnnounce] = useState("");

  const pool = useRef<Condition[]>(
    RANDOM_CONDITIONS.slice(VISIBLE_CARD_COUNT)
  );
  const lastIndex = useRef(-1);
  const hovering = useRef(false);
  const nextId = useRef(VISIBLE_CARD_COUNT);

  const swapOne = useCallback(() => {
    if (!pool.current.length) return;

    let slotIndex: number;
    do {
      slotIndex = Math.floor(Math.random() * VISIBLE_CARD_COUNT);
    } while (slotIndex === lastIndex.current && VISIBLE_CARD_COUNT > 1);
    lastIndex.current = slotIndex;

    const poolIndex = Math.floor(Math.random() * pool.current.length);
    const [next] = pool.current.splice(poolIndex, 1);

    setSlots((currentSlots) =>
      currentSlots.map((slot, index) => {
        if (index !== slotIndex) return slot;

        if (!pool.current.some((item) => item.name === slot.item.name)) {
          pool.current.push(slot.item);
        }

        return {
          id: nextId.current++,
          item: next,
          phase: "in",
          fx: {
            dx: rnd(150),
            dy: 45 + Math.random() * 90,
            dr: rnd(11),
          },
        };
      })
    );
    setAnnounce(`New card: ${next.name}`);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = window.setInterval(() => {
      if (!hovering.current && document.visibilityState === "visible") swapOne();
    }, SWAP_EVERY_MS);
    return () => {
      window.clearInterval(t);
    };
  }, [swapOne]);

  return (
    <div
      className="condition-random-grid"
      aria-label="Qualifying conditions"
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
      {slots.map((slot, i) => (
        <div
          key={slot.id}
          className={cn(
            "condition-random-slot",
            slot.phase === "in" && "condition-card-in"
          )}
          style={
            {
              "--dx": `${slot.fx.dx}px`,
              "--dy": `${slot.fx.dy}px`,
              "--dr": `${slot.fx.dr}deg`,
              "--exit-x": `${slot.fx.dx * -0.55}px`,
              "--exit-r": `${slot.fx.dr * -1}deg`,
            } as CSSProperties
          }
        >
          {/* floating layer (kept separate so it doesn't fight enter/exit or tilt) */}
          <div
            className="condition-card-float"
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
      className="process-section-bg relative overflow-hidden py-7 md:py-10"
    >
      <div className="process-section-wash pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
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
            <div className="mx-auto w-full max-w-2xl lg:ml-auto lg:mr-0">
              <FloatingCards />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------
   tailwind.config.ts  (Tailwind v3) — add inside theme.extend:

   keyframes: {
     float: {
       "0%":   { transform: "translateY(-6px)" },
       "100%": { transform: "translateY(7px)" },
     },
     cardIn: {
       "0%":   { opacity: "0", transform: "translate(var(--dx), var(--dy)) scale(.8) rotate(var(--dr))" },
       "100%": { opacity: "1", transform: "none" },
     },
     cardOut: {
       "0%":   { opacity: "1", transform: "none" },
       "100%": { opacity: "0", transform: "translateY(-24px) scale(.82)" },
     },
     badgePop: {
       "0%":   { transform: "scale(0)" },
       "100%": { transform: "scale(1)" },
     },
   },
   animation: {
     float: "float var(--float-d, 6s) ease-in-out var(--float-delay, 0s) infinite alternate",
     "card-in": "cardIn .6s cubic-bezier(.3,.7,.2,1) both",
     "card-out": "cardOut .4s ease-in forwards",
     "badge-pop": "badgePop .4s both",
   },

   Tailwind v4: put the same keyframes and --animate-* values inside
   an @theme { ... } block in your global CSS instead.
------------------------------------------------------------------- */
