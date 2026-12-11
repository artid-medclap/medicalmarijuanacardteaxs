import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  description?: string;
  align?: "left" | "center";
  eyebrow?: ReactNode;
  className?: string;
};

export function SectionHeading({
  title,
  description,
  align = "center",
  eyebrow,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? <div className="mb-3">{eyebrow}</div> : null}
      <h2 className="text-h2 font-bold tracking-tight text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-body leading-relaxed text-muted">{description}</p>
      ) : null}
    </div>
  );
}