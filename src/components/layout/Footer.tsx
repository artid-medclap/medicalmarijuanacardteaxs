import { Container } from "@/components/ui/Container";
import {
  footerAddressLines,
  footerLegalLinks,
  footerMapEmbedUrl,
  footerMapOpenUrl,
  footerQuickLinks,
} from "@/data/footer";
import { siteConfig } from "@/data/homepage";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function FooterLinkList({
  links,
}: {
  links: readonly { label: string; href: string }[];
}) {
  return (
    <ul className="mt-5 space-y-3">
      {links.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            className="group inline-flex items-center gap-2.5 text-body text-foreground/85 transition-colors hover:text-primary"
          >
            <span
              className="inline-flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-white transition-colors group-hover:bg-accent"
              aria-hidden
            />
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-white">
      <Container className="py-12 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-4">
            <Link
              href="#home"
              className="inline-block w-[min(100%,280px)]"
              aria-label={`${siteConfig.name} home`}
            >
              <Image
                src="/logo/logo-1.webp"
                alt={siteConfig.name}
                width={280}
                height={64}
                className="h-14 w-full object-contain object-left sm:h-16"
              />
            </Link>

            <ul className="space-y-4">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-start gap-3 text-body text-foreground/85 transition-colors hover:text-primary"
                >
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden
                  />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="inline-flex items-start gap-3 break-all text-body text-foreground/85 transition-colors hover:text-primary"
                >
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden
                  />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-body text-foreground/85">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden
                />
                <address className="not-italic leading-relaxed">
                  {footerAddressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-md font-semibold text-foreground">Quick Links</h4>
            <FooterLinkList links={footerQuickLinks} />
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-h3 font-bold text-foreground">Privacy Policy</h3>
            <FooterLinkList links={footerLegalLinks} />
          </div>

          <div className="lg:col-span-4">
            <a
              href={footerMapOpenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-3 inline-flex items-center gap-2 text-body font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              Open in Maps
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface-alt shadow-[var(--shadow-soft)]">
              <iframe
                title="Medical Marijuana Doctor Texas office location map"
                src={footerMapEmbedUrl}
                className="h-[220px] w-full sm:h-[260px] lg:h-[280px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-body text-muted lg:text-left">
          © 2026 {siteConfig.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}