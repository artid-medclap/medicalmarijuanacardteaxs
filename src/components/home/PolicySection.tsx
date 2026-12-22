import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

type PolicySectionProps = {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function PolicySection({
  icon: Icon,
  title,
  children,
  className,
}: PolicySectionProps) {
  return (
    <Card
      hover
      className={cn("overflow-hidden p-0", className)}
    >
      <div className="flex items-center gap-3 border-b border-border/60 bg-surface/50 px-5 py-3.5 sm:px-6">
        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
        </div>
        <h2 className="text-base! font-semibold leading-snug! text-foreground sm:text-lg!">
          {title}
        </h2>
      </div>
      <div className="space-y-3 p-5 sm:p-6">{children}</div>
    </Card>
  );
}

export function PolicyParagraph({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-sm leading-relaxed text-muted sm:text-[15px]",
        className
      )}
    >
      {children}
    </p>
  );
}

export function PolicyList({
  items,
}: {
  items: React.ReactNode[];
}) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-[15px]">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export function PolicyNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm text-muted italic">{children}</p>
  );
}
