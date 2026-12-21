"use client";

import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BadgeCheck, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";

type Review = {
  name: string;
  initials: string;
  time: string;
  text: string;
  avatarClass: string;
};

const reviews: Review[] = [
  {
    name: "Smith Mack",
    initials: "SM",
    time: "1 year ago",
    text: "Super easy, great customer service! Highly recommend.",
    avatarClass: "bg-primary",
  },
  {
    name: "John Doe",
    initials: "JD",
    time: "1 year ago",
    text:
      "I went to site chose document format, scheduled appt., and received consultation call within 2-3.",
    avatarClass: "bg-primary-hover",
  },
  {
    name: "Emily Gessler",
    initials: "EG",
    time: "1 year ago",
    text:
      "I've been getting my license through MMJ for a while now- it's easy, convenient, and quick! The price is.",
    avatarClass: "bg-[#00585e]",
  },
];

function GoogleMark() {
  return (
    <span
      className="inline-block bg-[conic-gradient(from_-45deg,#4285F4_0deg_110deg,#34A853_110deg_170deg,#FBBC05_170deg_230deg,#EA4335_230deg_300deg,#4285F4_300deg)] bg-clip-text text-[30px] font-bold leading-none text-transparent"
      aria-hidden
    >
      G
    </span>
  );
}

function GoogleLogo() {
  return (
    <div
      className="text-[34px] font-medium leading-none tracking-[-0.07em]"
      aria-label="Google"
    >
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </div>
  );
}

function RatingStars() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className="h-5 w-5 fill-[#fabb05] text-[#fabb05]"
          aria-hidden
        />
      ))}
      <BadgeCheck
        className="ml-1 h-5 w-5 fill-[#4285F4] text-white"
        aria-label="Google verified review"
      />
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex h-full min-h-[13.5rem] flex-col rounded-[22px] border border-primary/15 bg-white p-5 shadow-[var(--shadow-soft)] transition-[transform,box-shadow,border-color,background] duration-500 ease-premium hover:-translate-y-1 hover:border-primary/35 hover:bg-[linear-gradient(165deg,#fffdfb_0%,#eaf6f5_55%,#f3e4de_100%)] hover:shadow-[var(--shadow-card-hover)]">
      <div className="flex items-start gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${review.avatarClass}`}
          aria-hidden
        >
          {review.initials}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="truncate text-md font-semibold text-foreground">
            {review.name}
          </h4>
          <p className="mt-0.5 text-xs text-muted">{review.time}</p>
        </div>
        <div className=" flex justify-flex-shrink-0 mt-3 items-center gap-2 rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary text-center">
  <GoogleMark />
        </div>
      </div>

      <div className="mt-4">
        <RatingStars />
      </div>

      <p className="mt-6 flex-1 text-xs leading-relaxed text-muted">
        {review.text}
      </p>
    </article>
  );
}

export function PatientStoriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleReviews = reviews.map(
    (_, offset) => reviews[(activeIndex + offset) % reviews.length]
  );

  const move = (direction: number) => {
    setActiveIndex(
      (current) => (current + direction + reviews.length) % reviews.length
    );
  };

  return (
    <section
      id="patient-stories"
      className="relative overflow-hidden bg-surface py-16 md:py-24"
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
          <h2 className="mx-auto mt-3 max-w-4xl text-center text-h2 font-bold tracking-tight text-foreground">
            What our patients are saying
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-body leading-relaxed text-muted">
            Real stories from Texas patients who took the first step with
            Medical Marijuana Doctor Texas. See what they say about our doctors
            and how simple the process felt.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-10" delay={120}>
          <div className="grid items-center gap-8 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">
            <div className="text-center lg:text-left">
              <p className="text-[24px] font-bold tracking-[0.03em] text-primary md:text-[34px]">
                EXCELLENT
              </p>
              <RatingStars />
            
              <div className="mt-3 flex justify-center lg:justify-start">
                <GoogleLogo />
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
                {visibleReviews.map((review, index) => (
                  <div
                    key={review.name}
                    className={
                      index === 0 ? "h-full" : "hidden h-full md:block"
                    }
                  >
                    <ReviewCard review={review} />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => move(-1)}
                className="absolute left-0 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/20 bg-white text-primary shadow-[var(--shadow-soft)] transition-[background-color,color,border-color] duration-300 ease-premium hover:border-primary hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:-translate-x-1/2"
                aria-label="Show previous reviews"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                className="absolute right-0 top-1/2 flex h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/20 bg-white text-primary shadow-[var(--shadow-soft)] transition-[background-color,color,border-color] duration-300 ease-premium hover:border-primary hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:translate-x-1/2"
                aria-label="Show next reviews"
              >
                <ChevronRight className="h-6 w-6" aria-hidden />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
