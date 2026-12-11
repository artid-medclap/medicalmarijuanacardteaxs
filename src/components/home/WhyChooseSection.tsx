import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseItems } from "@/data/homepage";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";

export function WhyChooseSection() {
  return (
    <section className="bg-surface py-16 md:py-24">
      <Container>
        <ScrollReveal>
          <SectionHeading title="Why Texas Patients Trust Our Medical Marijuana Evaluation Process" />
        </ScrollReveal>

        <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-2">
          <ScrollReveal className="flex h-full">
            <div className="group relative h-full min-h-[360px] w-full overflow-hidden rounded-[var(--radius-card)] border border-border/80 bg-white shadow-[var(--shadow-card)] lg:min-h-0 lg:aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&w=1200&q=80"
                alt="Healthcare professional providing patient support in a clinical setting"
                fill
                className="object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </ScrollReveal>

          <ul className="grid items-stretch gap-4 sm:grid-cols-2">
            {whyChooseItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex min-h-[200px]">
                  <ScrollReveal
                    delay={index * 70}
                    className="flex h-full w-full flex-1"
                  >
                    <Card hover fill className="min-h-[200px]">
                      <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                      <h3 className="mt-3 text-h3 font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 flex-1 text-body leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </Card>
                  </ScrollReveal>
                </li>
              );
            })}
          </ul>
        </div>

        <ScrollReveal delay={120}>
          <Card hover className="mt-8 border-primary/20 bg-white">
            <div className="flex items-start gap-3">
              <BadgeCheck
                className="mt-0.5 h-6 w-6 shrink-0 text-primary"
                aria-hidden
              />
              <div>
                <h3 className="text-h3 font-semibold text-foreground">
                  Evaluation fee transparency
                </h3>
                <p className="mt-1 text-body text-muted">
                  If a licensed physician determines medical cannabis is not
                  clinically appropriate, we follow the refund terms described in
                  our Refund Policy.
                </p>
              </div>
            </div>
          </Card>
        </ScrollReveal>
      </Container>
    </section>
  );
}