import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/homepage";

type PolicyLayoutProps = {
  title: string;
  description: string;
  subdescription?: string;
  breadcrumbLabel: string;
  breadcrumbHref: string;
  children: React.ReactNode;
};

export function PolicyLayout({
  title,
  description,
  subdescription,
  breadcrumbLabel,
  breadcrumbHref,
  children,
}: PolicyLayoutProps) {
  return (
    <section className="relative overflow-hidden bg-surface pt-28 pb-14 md:pt-32 md:pb-20">
      <Container>
        <ScrollReveal>
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em]"
          >
            <Link
              href="/"
              className="text-muted transition-colors hover:text-primary"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden />
            <Link
              href={breadcrumbHref}
              className="text-accent transition-colors hover:text-primary"
            >
              {breadcrumbLabel}
            </Link>
          </nav>
          <h1 className="mx-auto max-w-3xl text-center text-h2! font-bold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted sm:text-body">
            {description}
          </p>
          {subdescription && (
            <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted sm:text-body">
              {subdescription}
            </p>
          )}
        </ScrollReveal>

        <div className="mx-auto mt-10 max-w-4xl space-y-5">{children}</div>

        <ScrollReveal className="mx-auto mt-10 max-w-4xl">
          <div
            className={[
              "rounded-[var(--radius-card)] border border-border/80 bg-card p-6 sm:p-8",
              "shadow-[var(--shadow-card)]",
            ].join(" ")}
          >
            <div className="grid gap-6 md:grid-cols-3 text-center">
              <div className="flex flex-col items-center gap-2">
                <Phone className="h-6 w-6 shrink-0 text-primary" aria-hidden />
                <p className="text-sm font-semibold text-foreground">Phone</p>
                <a
                  href={siteConfig.phoneHref}
                  className="text-sm text-muted hover:text-primary"
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Mail className="h-6 w-6 shrink-0 text-primary" aria-hidden />
                <p className="text-sm font-semibold text-foreground">Email</p>
                <a
                  href={siteConfig.emailHref}
                  className="text-sm text-muted hover:text-primary"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex flex-col items-center gap-2">
                <MapPin className="h-6 w-6 shrink-0 text-primary" aria-hidden />
                <p className="text-sm font-semibold text-foreground">Office</p>
                <p className="text-sm text-muted leading-relaxed">
                  {siteConfig.address}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
