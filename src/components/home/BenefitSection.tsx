  import { Button } from "@/components/ui/Button";
  import { Card } from "@/components/ui/Card";
  import { Container } from "@/components/ui/Container";
  import { ScrollReveal } from "@/components/ui/ScrollReveal";
  import { SectionHeading } from "@/components/ui/SectionHeading";
  import { benefits } from "@/data/homepage";

  export function BenefitSection() {
    return (
      <section id="benefits" className="bg-benefits py-16 md:py-24">
        <Container>
          <ScrollReveal>
            <SectionHeading
              title="Benefits of a Texas Medical Marijuana Card"
              description="A Texas medical cannabis recommendation provides patients with state-supervised access to low-THC medical cannabis when clinically appropriate under physician guidance."
            />
          </ScrollReveal>
          <ul className="mt-12 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <li key={benefit.title} className="flex min-h-[200px]">
                  <ScrollReveal
                    delay={index * 80}
                    className="flex h-full w-full flex-1"
                  >
                    <Card hover fill className="min-h-[200px]">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 ease-premium group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <h3 className="mt-4 text-h3 font-semibold text-foreground">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 flex-1 text-body leading-relaxed text-muted">
                        {benefit.description}
                      </p>
                    </Card>
                  </ScrollReveal>
                </li>
              );
            })}
          </ul>

          <ScrollReveal delay={120}>
            <Card
              hover
              className="mt-10 flex min-h-[120px] flex-col items-start justify-between gap-4 bg-white sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="text-h3 font-semibold text-foreground">
                  Ready to begin your Texas evaluation?
                </h3>
                <p className="mt-1 text-body text-muted">
                  Apply online to connect with CUP-registered physicians and receive
                  compliant medical guidance.
                </p>
              </div>
              <Button href="#apply" className="shrink-0">
                Apply Online
              </Button>
            </Card>
          </ScrollReveal>
        </Container>
      </section>
    );
  }