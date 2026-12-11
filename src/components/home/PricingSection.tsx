import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pricingPlans } from "@/data/pricing";
import { Check } from "lucide-react";

export function PricingSection() {
  return (
    <section id="pricing" className="py-16 md:py-24">
      <Container>
        <ScrollReveal>
          <SectionHeading
          className="text-center"
            title="Transparent Pricing for Your Texas Medical Marijuana Evaluation"
            description="Whether you're applying for the first time or renewing, our team guides you from consultation through the applicable physician process."
          />
        </ScrollReveal>

        <ul className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
          {pricingPlans.map((plan, index) => (
            <li key={plan.id} className="flex min-h-[460px]">
              <ScrollReveal
                delay={index * 140}
                className="flex h-full w-full flex-1"
              >
                <Card
                  hover
                  fill
                  className={`min-h-[460px] ${
                    plan.featured
                      ? "border-primary/40 ring-1 ring-primary/25"
                      : ""
                  }`}
                >
                  <div className="flex  justify-between gap-4">
                    <div>
                      <h3 className="text-h3 font-semibold text-foreground">
                        {plan.name}
                      </h3>
                      <div className="mt-3 flex items-end gap-2">
                        <p className="text-4xl font-bold text-primary">
                          ${plan.price}
                          
                        </p>
                        {plan.previousPrice ? (
                          <p className="pb-1 text-body text-muted line-through">
                            ${plan.previousPrice}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    {plan.badge ? <Badge>{plan.badge}</Badge> : null}
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature,ind) => (
                      <li
                        key={ind}
                        className="flex items-start gap-2 text-body text-muted"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
                          aria-hidden
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button href={plan.ctaHref} className="mt-8 w-full shrink-0">
                    {plan.cta}
                  </Button>
                </Card>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}