import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-14 text-white md:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgb(71 179 45 / 35%), transparent 45%), radial-gradient(circle at 80% 0%, rgb(0 107 114 / 25%), transparent 40%)",
        }}
      />
      <Container className="relative text-center">
        <ScrollReveal>
          <h2 className="text-h2 font-bold tracking-tight text-white">
            Start Your Texas Medical Marijuana Evaluation Today
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-body leading-relaxed text-white/90">
            Connect with a licensed Texas physician and complete your evaluation
            through a convenient online process.
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <Link
              href="#apply"
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[var(--radius-button)] bg-accent px-8 py-3.5 text-body font-bold text-white shadow-[0_12px_32px_-8px_rgb(71_179_45/55%)] transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:bg-[#3da028] hover:shadow-[0_16px_40px_-8px_rgb(71_179_45/65%)] active:translate-y-0 sm:w-auto"
            >
              Get Started Now
              <ArrowRight
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            <Link
              href="#contact"
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[var(--radius-button)] border-2 border-white/90 bg-white/5 px-8 py-3.5 text-body font-bold text-white backdrop-blur-sm transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primary active:translate-y-0 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              Contact Our Team
            </Link>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}