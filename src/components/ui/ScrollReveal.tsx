"use client";

import { cn } from "@/lib/utils";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  startHidden?: boolean;
  from?: "up" | "left" | "right";
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  startHidden = true,
  from = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(!startHidden);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const frame = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const viewportHeight =
      window.innerHeight || document.documentElement.clientHeight;
    const inView = node.getBoundingClientRect().top <= viewportHeight * 0.95;

    if (inView) {
      setRevealed(true);
      return;
    }

    setRevealed(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px 8% 0px" }
    );

    observer.observe(node);

    const fallbackTimer = window.setTimeout(() => {
      setRevealed(true);
    }, 1500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-revealed={revealed}
      data-from={from}
      className={cn("scroll-reveal", className)}
      style={
        {
          "--reveal-delay": revealed ? `${delay}ms` : "0ms",
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}