import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { texasDoctor } from "@/data/texasDoctor";
import {
  GraduationCap,
  Hash,
  Landmark,
  ScrollText,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

function DoctorDetailCard({
  icon: Icon,
  title,
  body,
  detail,
}: {
  icon: LucideIcon;
  title: string;
  body: ReactNode;
  detail?: string;
}) {
  return (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-white p-5 shadow-[0_2px_12px_-4px_rgb(26_31_36/12%)] transition-[transform,box-shadow,border-color] duration-500 ease-premium hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-[0_22px_40px_-20px_rgb(0_107_114/38%)] sm:p-6">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-accent/0 opacity-0 transition-opacity duration-500 ease-premium group-hover:from-primary/6 group-hover:via-transparent group-hover:to-accent/8 group-hover:opacity-100"
        aria-hidden
      />
      <div className="relative flex h-full gap-4 sm:gap-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-[transform,background-color,color] duration-500 ease-premium group-hover:scale-110 group-hover:bg-primary group-hover:text-white sm:h-12 sm:w-12">
          <Icon className="h-5 w-5 sm:h-[1.35rem] sm:w-[1.35rem]" aria-hidden />
        </span>
        <div className="min-w-0 pt-0.5">
          <h3 className="text-base font-bold leading-snug text-foreground transition-colors duration-500 ease-premium group-hover:text-primary sm:text-lg">
            {title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-body">
            {body}
          </p>
          {detail ? (
            <p className="mt-1 text-sm font-medium text-foreground sm:text-body">
              {detail}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function TexasDoctorsSection() {
  const { residency, medicalSchool } = texasDoctor;

  return (
    <section
      id="texas-doctors"
      className="relative overflow-hidden bg-surface-alt py-16 md:py-24"
      aria-labelledby="texas-doctors-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-24 h-72 w-72 rounded-full bg-accent/8 blur-3xl"
        aria-hidden
      />

      <Container className="relative">
        <ScrollReveal>
          <h2
            id="texas-doctors-heading"
            className="mx-auto max-w-4xl text-center text-h2 font-bold tracking-tight text-foreground"
          >
            Meet our Texas doctors
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={120} className="mt-10 md:mt-12" startHidden>
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
            <div className="relative mx-auto w-full max-w-[min(100%,22rem)] sm:max-w-[24rem] lg:mx-0 lg:max-w-none lg:justify-self-center">
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-2xl"
                aria-hidden
              />
              <div className="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[22rem] lg:max-w-[24rem]">
                <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white bg-white shadow-[0_12px_40px_-16px_rgb(0_107_114/35%)] ring-[7px] ring-primary/18">
                  <Image
                    src={texasDoctor.image}
                    alt={texasDoctor.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 352px, 384px"
                  />
                </div>
                <p className="absolute bottom-6 left-0 max-w-[11.5rem] rounded-full border border-border/60 bg-white px-4 py-2 text-xs font-bold leading-snug text-primary shadow-[var(--shadow-soft)] sm:bottom-8 sm:left-2 sm:max-w-[12.5rem] sm:px-5 sm:text-sm">
                  {texasDoctor.imageBadge}
                </p>
              </div>
            </div>

            <div className="min-w-0 lg:pt-1">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Stethoscope className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-h3 font-bold leading-snug tracking-tight text-foreground sm:text-[1.65rem] lg:text-h2 lg:leading-tight">
                {texasDoctor.name}
              </h3>
              <p className="mt-2 text-base font-semibold leading-snug text-primary sm:text-lg">
                {texasDoctor.specialty}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:mt-4 sm:text-body">
                {texasDoctor.bio}
              </p>
              <Button
                type="button"
                size="sm"
                className="group/profile mt-5 gap-2 w-[50%] rounded-full border border-primary/25 bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_26px_-14px_rgb(71_179_45/55%)] transition-[transform,background-color,box-shadow,border-color] duration-500 ease-premium hover:-translate-y-1 hover:border-accent hover:bg-[#3da028] hover:shadow-[0_18px_36px_-16px_rgb(71_179_45/62%)] active:translate-y-0 sm:mt-6"
                aria-label="View profile (coming soon)"
              >
                View profile
               
              </Button>
            </div>
          </div>

          <div className="mt-10 sm:mt-12 lg:mt-14">
            <ul className="mx-auto grid max-w-4xl list-none grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              <li className="sm:col-span-2">
                <DoctorDetailCard
                  icon={ScrollText}
                  title={texasDoctor.credentialsHeading}
                  body={
                    <>
                      {texasDoctor.credentialsNote}{" "}
                      <a
                        href={texasDoctor.npiRegistryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary underline underline-offset-2"
                      >
                        NPPES NPI Registry
                      </a>
                      .
                    </>
                  }
                />
              </li>
              <li>
                <DoctorDetailCard
                  icon={Hash}
                  title="NPI Number"
                  body={texasDoctor.npi}
                />
              </li>
              <li>
                <DoctorDetailCard
                  icon={Landmark}
                  title={residency.label}
                  body={residency.place}
                  detail={residency.years}
                />
              </li>
              <li className="sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.625rem)]">
                <DoctorDetailCard
                  icon={GraduationCap}
                  title={medicalSchool.label}
                  body={medicalSchool.place}
                  detail={medicalSchool.years}
                />
              </li>
            </ul>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}