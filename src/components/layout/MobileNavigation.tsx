"use client";

import { Button } from "@/components/ui/Button";
import { navigation } from "@/data/homepage";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export function MobileNavigation({ scrolled = false }: { scrolled?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      {/* Mobile Menu Toggle */}
      <div className="flex xl:hidden">
        <button
          type="button"
          className={cn(
            "inline-flex items-center justify-center rounded-full border p-2 transition-[color,border-color,background-color] duration-500",
            scrolled
              ? "border-white/25 bg-white/10 text-white"
              : "border-primary/15 bg-primary/8 text-primary"
          )}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[9999] xl:hidden">
            {/* Background Overlay */}
            <button
              type="button"
              className="absolute inset-0 bg-black/50"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
            />

            {/* Drawer */}
            <div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              // h-dvh w-[min(88vw,22rem)]
              className="absolute right-0 top-0 flex  flex-col overflow-hidden bg-white shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-border p-5">
                <p className="text-base font-semibold text-foreground">
                  Menu
                </p>

                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-border p-2 text-foreground"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 overflow-y-auto p-5">
                <ul className="space-y-2">
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block rounded-[var(--radius-button)] px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-surface-alt hover:text-primary"
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  href="#apply"
                  className="mt-6 w-[full]"
                  onClick={() => setOpen(false)}
                >
                  Get Your MMJ Card
                </Button>
              </nav>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}