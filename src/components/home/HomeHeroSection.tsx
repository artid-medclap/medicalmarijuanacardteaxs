import { ApplicationForm } from "@/components/form/ApplicationForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ShieldCheck, Star } from "lucide-react";
import Image from "next/image";

export function HomeHeroSection() {
  return (
    <section
      id="home"
      className="bg-hero-mesh pt-28 pb-14 md:pt-32 md:pb-20"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <p className="animate-hero-in inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-body font-medium text-accent shadow-[var(--shadow-soft)] ring-1 ring-border backdrop-blur-sm">
              {/* <span className="inline-flex text-accent-warm" aria-hidden>
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </span> */}
              Licensed Texas telehealth evaluations
            </p>
            <h1 className="animate-hero-in-delay-1 mt-5 text-h1 font-bold tracking-tight text-foreground">
              Apply for Your{" "}
              <span className="text-accent">Texas</span> Medical Marijuana Card
              From Licensed Doctors
            </h1>

            <p className="animate-hero-in-delay-2 mt-5 max-w-2xl text-body leading-relaxed text-muted">
            Connect with our medical marijuana doctor in Texas for a professional medical marijuana card Texas evaluation through our HIPAA-compliant telehealth platform.
            </p>

            <div className="animate-hero-in-delay-3 mt-8 flex flex-wrap gap-3">
              <Button href="#apply" size="lg">
                Get Your Medical Marijuana Card
              </Button>
              <Button href="#process" variant="outline" size="lg">
                Learn How It Works
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-body text-muted">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden />
                HIPAA-conscious platform
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden />
                Transparent $149 new patient pricing
              </span>
            </div>

            <div className="relative mt-10 hidden aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-white/60 bg-white shadow-[var(--shadow-card)] lg:block">
              <Image
                src="/images/hero_image.webp"
                alt="Patient speaking with a physician through a telehealth consultation"
                fill
                className="object-cover transition-transform duration-700 ease-premium hover:scale-105"
                sizes="(min-width: 1024px) 45vw, 100vw"
                priority
              />
            </div>
          </div>

          <div className="animate-hero-in-delay-2 w-full max-w-md justify-self-center lg:max-w-none lg:justify-self-end">
            <ApplicationForm className="w-full lg:animate-none" />
          </div>
        </div>
      </Container>
    </section>
  );
}