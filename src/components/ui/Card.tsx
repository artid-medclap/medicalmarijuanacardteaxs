import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  /** Stretch to fill grid row height and use flex column layout */
  fill?: boolean;
};

export function Card({
  children,
  className,
  hover = false,
  fill = false,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-border/80 bg-card p-6 shadow-[var(--shadow-card)]",
        fill && "flex h-full w-full flex-col",
        hover &&
          "group transition-all duration-300 ease-premium hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-[var(--shadow-card-hover)]",
        className
      )}
    >
      {children}
    </div>
  );
}