"use client";

import { siteConfig } from "@/data/homepage";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { Navigation } from "@/components/layout/Navigation";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[padding] duration-700 ease-premium",
        scrolled ? "py-2" : "py-3"
      )}
    >
      <Container className="max-w-[1400px]">
        <div
          className={cn(
            "relative flex items-center gap-3 overflow-hidden rounded-full border px-3 shadow-[var(--shadow-header)] backdrop-blur-xl transition-[height,background-color,border-color,box-shadow] duration-700 ease-premium sm:gap-4 sm:px-4",
            scrolled
              ? "h-[4.25rem] border-white/20 bg-primary/95 shadow-[0_16px_45px_-20px_rgb(0_107_114/65%)]"
              : "h-[4.75rem] border-white/70 bg-white/78 shadow-[0_12px_36px_-20px_rgb(26_31_36/38%)]"
          )}
        >
          <span
            className={cn(
              "pointer-events-none absolute inset-x-8 top-0 h-px transition-colors duration-700",
              scrolled
                ? "bg-gradient-to-r from-transparent via-white/35 to-transparent"
                : "bg-gradient-to-r from-transparent via-primary/25 to-transparent"
            )}
            aria-hidden
          />
          <Link
            href="#home"
            className="relative z-10 flex h-11 w-[190px] shrink-0 items-center sm:h-12 sm:w-[220px] lg:w-[250px] xl:w-[270px]"
            aria-label={`${siteConfig.name} home`}
          >
            <Image
              src="/logo/logo-1.webp"
              alt={siteConfig.name}
              width={280}
              height={64}
              className={cn(
                "h-full w-full object-contain object-left transition-[filter] duration-700",
                scrolled && "brightness-0 invert"
              )}
              priority
            />
          </Link>

          <div className="hidden min-w-0 flex-1 xl:block">
            <Navigation scrolled={scrolled} />
          </div>

          <div className="ms-auto flex shrink-0 items-center gap-2 xl:ms-0">
            <Link
              href="#apply"
              className={cn(
                "group relative z-10 inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[15px] font-semibold text-white shadow-[var(--shadow-soft)] transition-all duration-500 ease-premium hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] active:translate-y-0 xl:h-11 xl:px-5 xl:text-body",
                scrolled
                  ? "bg-accent hover:bg-[#3da028]"
                  : "bg-primary hover:bg-primary-hover"
              )}
            >
              <span className="hidden sm:inline min-[1536px]:hidden">
                Get  MMJ Card
              </span>
              <span className="sm:hidden">Get Your Card</span>
              <ArrowRight
                className="hidden h-4 w-4 sm:block"
                aria-hidden
              />
            </Link>
            <MobileNavigation scrolled={scrolled} />
          </div>
        </div>
      </Container>
    </header>
  );
}