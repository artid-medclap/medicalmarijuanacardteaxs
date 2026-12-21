
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { texasDoctor } from "@/data/texasDoctor";
import {
  GraduationCap,
  Hash,
  Certificate,
  Landmark,
  ShieldCheck,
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
    <article className="group flex h-full min-h-[190px] min-w-0 gap-4 rounded-xl border border-border/80 bg-white p-5 shadow-[0_2px_10px_-5px_rgb(26_31_36/12%)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_12px_24px_-12px_rgb(0_107_114/25%)] sm:p-5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden />
      </span>

      <div className="min-w-0">
        <h3 className="text-sm font-bold leading-snug text-foreground sm:text-base">
          {title}
        </h3>

        <div className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
          {body}
        </div>

        {detail && (
          <p className="mt-1.5 text-xs font-semibold text-foreground sm:text-sm">
            {detail}
          </p>
        )}
      </div>
    </article>
  );
}

export function TexasDoctorsSection() {
  const { residency, medicalSchool } = texasDoctor;

  return (
    <section
      id="texas-doctors"
      className="relative overflow-hidden bg-surface-alt py-12 md:py-16"
      aria-labelledby="texas-doctors-heading"
    >
      {/* Background accents */}
      <div
        className="pointer-events-none absolute -left-32 top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute -right-32 bottom-10 h-64 w-64 rounded-full bg-accent/5 blur-3xl"
        aria-hidden
      />

      <Container className="relative">
        {/* Section Heading */}
        <ScrollReveal>
          <div className="mb-8 text-center md:mb-10">
            <h2
              id="texas-doctors-heading"
              className="text-h2 font-bold tracking-tight text-foreground"
            >
              Meet our Texas doctors
            </h2>

            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-primary" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100} startHidden>
          {/* Main Doctor Profile Card */}
          <div className="rounded-2xl border border-border/80 bg-white p-5 shadow-[0_4px_20px_-8px_rgb(26_31_36/12%)] sm:p-7 lg:p-8">
            <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">

              {/* Doctor Image */}
              <div className="relative mx-auto w-full max-w-[220px] sm:max-w-[240px] lg:max-w-[260px]">
                <div
                  className="absolute inset-0 scale-105 rounded-full bg-primary/15 blur-xl"
                  aria-hidden
                />

                <div className="relative aspect-square overflow-hidden rounded-full border-[5px] border-white shadow-[0_8px_25px_-8px_rgb(0_107_114/30%)] ring-2 ring-primary/25">
                  <Image
                    src={texasDoctor.image}
                    alt={texasDoctor.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 220px, (max-width: 1024px) 240px, 260px"
                  />
                </div>

                {/* Image Badge */}
                <div className="absolute -bottom-2 left-1/2 w-max max-w-[90%] -translate-x-1/2 rounded-full border border-primary/10 bg-white px-4 py-2 text-center text-[11px] font-semibold text-primary shadow-md sm:text-xs">
                  {texasDoctor.imageBadge}
                </div>
              </div>

              {/* Doctor Information */}
              <div className="min-w-0 pt-3 text-center sm:pt-2 lg:pt-0 lg:text-left">
                {/* License Badge */}
                <div className="mb-3 flex justify-center lg:justify-start">
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
                    <ShieldCheck className="h-4 w-4" aria-hidden />
                    Licensed in Texas
                  </span>
                </div>

                <h3 className="text-xl font-bold leading-tight tracking-tight text-foreground sm:text-2xl lg:text-3xl">
                  {texasDoctor.name}
                </h3>

                <p className="mt-2 text-sm font-semibold leading-relaxed text-primary sm:text-base">
                  {texasDoctor.specialty}
                </p>

                <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base lg:mx-0">
                  {texasDoctor.bio}
                </p>

                <Button
                  type="button"
                  size="sm"
                  className="group/profile mt-5 w-auto gap-3 rounded-full border border-primary bg-primary px-7 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgb(0_107_114/55%)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:shadow-lg"
                  aria-label="View profile (coming soon)"
                >
                  View profile
                  <span
                    className="transition-transform duration-300 group-hover/profile:translate-x-1"
                    aria-hidden
                  >
                    →
                  </span>
                </Button>
              </div>
            </div>
          </div>

          {/* Doctor Credentials */}
          <div className="mt-6 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {/* NPI Number */}
            <DoctorDetailCard
              icon={Certificate}
              title={texasDoctor.credentialsHeading}
              body={
                <>
                  <p>{texasDoctor.credentialsNote}</p>
                  <p className={`mt-1.5 font-semibold text-foreground sm:text-sm`}>
                    <Hash className="mr-1 inline h-4 w-4" aria-hidden/>
                    NPI Number : {" "}
                    <span className="font-normal">{texasDoctor.npi}</span>
                  </p>
                </>
              }
            />

            {/* Residency */}
            <DoctorDetailCard
              icon={Landmark}
              title={residency.label}
              body={residency.place}
              detail={residency.years}
            />

            {/* Medical School */}
            <DoctorDetailCard
              icon={GraduationCap}
              title={medicalSchool.label}
              body={medicalSchool.place}
              detail={medicalSchool.years}
            />
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
