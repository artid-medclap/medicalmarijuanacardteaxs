import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import type { InputHTMLAttributes, ReactNode } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  id: string;
  icon?: LucideIcon;
  hint?: ReactNode;
};

export function Input({
  label,
  error,
  id,
  icon: Icon,
  hint,
  className,
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-body font-semibold text-foreground">
          {label}
        </label>
        {hint ? (
          <span className="text-xs font-medium text-muted">{hint}</span>
        ) : null}
      </div>
      <div className="relative">
        {Icon ? (
          <Icon
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/70"
            aria-hidden
          />
        ) : null}
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "w-full rounded-xl border border-border/90 bg-surface-alt/50 px-3 py-3 text-body text-foreground shadow-sm outline-none transition-all duration-300 ease-premium placeholder:text-muted/80 hover:border-primary/30 focus:border-primary focus:bg-white focus:shadow-[var(--shadow-soft)] focus:ring-2 focus:ring-primary/15",
            Icon && "pl-10",
            error &&
              "border-error focus:border-error focus:ring-error/20",
            className
          )}
          {...props}
        />
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}