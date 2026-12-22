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
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium",
        scrolled
          ? "border-b border-border/60 bg-header shadow-[var(--shadow-header)] backdrop-blur-md"
          : "border-b border-border/40 bg-white shadow-[var(--shadow-header)] backdrop-blur-md"
      )}
    >
      <Container className="max-w-[1400px]">
        <div
          className={cn(
            "flex items-center gap-3 sm:gap-4",
            scrolled ? "h-[4.5rem]" : "h-[5rem] lg:h-[5.25rem]"
          )}
        >
          <Link
            href="/"
            className="flex h-12 w-[200px] shrink-0 items-center sm:h-[3.25rem] sm:w-[230px] lg:w-[260px] xl:w-[280px]"
            aria-label={`${siteConfig.name} home`}
          >
            <Image
              src="/logo/logo-1.webp"
              alt={siteConfig.name}
              width={280}
              height={64}
              className="h-full w-full object-contain object-left"
              priority
            />
          </Link>

          <div className="hidden min-w-0 flex-1 xl:block">
            <Navigation scrolled={scrolled} />
          </div>

          <div className="ms-auto flex shrink-0 items-center gap-2 xl:ms-0">
            <Link
              href="#apply"
              className="group inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[var(--radius-button)] bg-primary px-3.5 text-[15px] font-semibold text-white shadow-[var(--shadow-soft)] transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[var(--shadow-card-hover)] active:translate-y-0 xl:h-11 xl:px-5 xl:text-body"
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
            <MobileNavigation />
          </div>
        </div>
      </Container>
    </header>
  );
}