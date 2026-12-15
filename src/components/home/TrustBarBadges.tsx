"use client";

import { Container } from "@/components/ui/Container";
import { trustBadges, type TrustBadge } from "@/data/homepage";

function TrustBadgeChip({
  badge,
  duplicate = false,
}: {
  badge: TrustBadge;
  duplicate?: boolean;
}) {
  const Icon = badge.icon;

  return (
    <div
      className="trust-badge-chip group"
      aria-hidden={duplicate || undefined}
    >
      <span className="trust-badge-icon">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span className="trust-badge-label">{badge.title}</span>
    </div>
  );
}

export function TrustBarBadges() {
  return (
    <section
      aria-label="Trust indicators"
      className="trust-bar relative overflow-hidden py-6"
    >
      <div className="pointer-events-none absolute inset-0 trust-bar-sheen" aria-hidden />
      <Container className="relative">
        <div className="trust-marquee relative overflow-hidden">
          <div className="trust-marquee-track flex w-max">
            <div className="trust-marquee-group flex shrink-0 items-center gap-8 pr-8">
              {trustBadges.map((badge) => (
                <TrustBadgeChip key={badge.title} badge={badge} />
              ))}
            </div>
            <div
              className="trust-marquee-group flex shrink-0 items-center gap-8 pr-8"
              aria-hidden="true"
            >
              {trustBadges.map((badge) => (
                <TrustBadgeChip
                  key={`duplicate-${badge.title}`}
                  badge={badge}
                  duplicate
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
