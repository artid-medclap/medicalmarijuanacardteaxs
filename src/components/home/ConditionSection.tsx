import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  conditionsDisclaimer,
  qualifyingConditions,
} from "@/data/condition";

export function ConditionSection() {
  return (
    <section id="conditions" className="py-16 md:py-24">
      <Container>
        <ScrollReveal>
          <SectionHeading
            title="Qualifying Conditions for a Medical Marijuana Card in Texas"
            description={conditionsDisclaimer}
          />
        </ScrollReveal>

        <ul className="mt-11 grid auto-rows-fr grid-cols-2 items-stretch gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {qualifyingConditions.map((condition, index) => {
            const Icon = condition.icon;
            const isLast = index === qualifyingConditions.length - 1;

            return (
              <li
                key={condition.name}
                className={`flex min-h-[110px] ${isLast
                    ? "col-span-2 sm:col-span-3 lg:col-span-4 lg:mx-auto lg:w-1/2"
                    : ""
                  }`}
              >
                <ScrollReveal
                  delay={(index % 4) * 70}
                  className="flex h-full w-full flex-1"
                >
                  <Card
                    hover
                    fill
                    className={`min-h-[110px] w-full items-center justify-center text-center ${isLast ? "min-h-[110px]" : ""
                      }`}
                  >
                    <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-success text-white transition-all duration-300 ease-premium group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>

                    <p className="mt-3 text-body font-medium leading-snug text-foreground">
                      {condition.name}
                    </p>
                  </Card>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>

        <ScrollReveal delay={150}>
          <Card hover className="mt-10 bg-surface text-center">
            <h3 className="text-h3 font-semibold text-foreground">
              Not Sure If You Qualify?
            </h3>
            <p className="mt-2 text-body text-muted">
              Speak with a licensed Texas physician to review your condition and
              treatment options.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button href="#apply">Talk to a Physician</Button>
              <Button href="#contact" variant="outline">
                Contact Our Team
              </Button>
            </div>
          </Card>
        </ScrollReveal>
      </Container>
    </section>
  );
}