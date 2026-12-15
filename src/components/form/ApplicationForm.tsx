"use client";

import { Input } from "@/components/ui/Input";
import {
  applicationFormInitialState,
  formatPhone,
  hasApplicationFormErrors,
  validateApplicationForm,
  validateEmail,
  validateFullName,
  validatePhone,
  type ApplicationFormErrors,
  type ApplicationFormFields,
} from "@/lib/validation";
import {
  buildHeallyPrefillUrl,
  getHeallyUtmSource,
  pushHeallyFormSubmitted,
} from "@/lib/heally";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  BadgeCheck,
  Loader2,
  Lock,
  Mail,
  Phone,
  Shield,
  Sparkles,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { type ChangeEvent, type SubmitEvent, useState } from "react";

export function ApplicationForm({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "modal";
}) {
  const [values, setValues] = useState<ApplicationFormFields>(
    applicationFormInitialState
  );
  const [errors, setErrors] = useState<ApplicationFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFullNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, fullName: value }));
    setErrors((prev) => ({
      ...prev,
      fullName: validateFullName(value) ?? undefined,
    }));
  };

  const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, email: value }));
    setErrors((prev) => ({
      ...prev,
      email: validateEmail(value) ?? undefined,
    }));
  };

  const handlePhoneChange = (event: ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(event.target.value);
    setValues((prev) => ({ ...prev, phone: formatted }));
    setErrors((prev) => ({
      ...prev,
      phone: validatePhone(formatted) ?? undefined,
    }));
  };

  const handleTermsAcceptedChange = (checked: boolean) => {
    setValues((prev) => ({ ...prev, termsAccepted: checked }));
    setErrors((prev) => ({
      ...prev,
      termsAccepted: checked ? undefined : prev.termsAccepted,
    }));
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateApplicationForm(values);
    setErrors(nextErrors);

    if (hasApplicationFormErrors(nextErrors)) {
      return;
    }

    setIsSubmitting(true);

    const utmSource = getHeallyUtmSource();
    pushHeallyFormSubmitted(utmSource);
    window.location.href = buildHeallyPrefillUrl(values);
  };

  return (
    <div
      className={cn(
        "relative rounded-2xl bg-gradient-to-br from-primary/25 via-accent/15 to-secondary/20 p-[1px] shadow-[var(--shadow-card-hover)]",
        variant === "modal" &&
          "rounded-[1.35rem] shadow-[0_28px_80px_-24px_rgb(0_107_114/45%)]",
        className
      )}
    >
      <form
        onSubmit={handleSubmit}
        className={cn(
          "overflow-hidden rounded-[calc(1rem-1px)] bg-white",
          variant === "modal" && "rounded-[calc(1.35rem-1px)]"
        )}
        noValidate
      >
        <div
          className={cn(
            "border-b border-border/60 bg-gradient-to-br from-surface-alt/80 to-white px-6 py-5 sm:px-7",
            variant === "modal" && "pr-14"
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Start Your Evaluation
              </span>
              <h2
                id="apply-modal-title"
                className="mt-3 text-h3 font-bold tracking-tight text-foreground"
              >
                Get Your Texas MMJ Card
              </h2>
              <p className="mt-1.5 text-body leading-relaxed text-muted">
                Secure online form for your Texas physician evaluation.
              </p>
            </div>
            <div className="shrink-0 rounded-xl border border-primary/15 bg-white px-3 py-2 text-center shadow-[var(--shadow-soft)]">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                New Patient
              </p>
              <p className="text-2xl font-bold leading-none text-primary">
                $149
              </p>
              <p className="text-[10px] text-muted line-through">$199</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 px-6 py-6 sm:px-7">
          <Input
            id="fullName"
            label="First and Last Name"
            hint="Required"
            name="fullName"
            icon={UserRound}
            value={values.fullName}
            onChange={handleFullNameChange}
            placeholder="Olivia Bennett"
            autoComplete="name"
            error={errors.fullName}
          />
          <Input
            id="email"
            label="Email"
            hint="Required"
            name="email"
            type="email"
            icon={Mail}
            value={values.email}
            onChange={handleEmailChange}
            placeholder="olivia.bennett@gmail.com"
            autoComplete="email"
            error={errors.email}
          />
          <Input
            id="phone"
            label="Phone Number"
            hint="Required"
            name="phone"
            type="tel"
            icon={Phone}
            value={values.phone}
            onChange={handlePhoneChange}
            placeholder="999-999-9999"
            autoComplete="tel"
            inputMode="numeric"
            error={errors.phone}
          />

          <fieldset className="space-y-3 rounded-xl border border-border/70 bg-surface-alt/40 p-3.5">
            <legend className="sr-only">Consent</legend>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-muted transition-colors hover:text-foreground">
              <input
                type="checkbox"
                checked={values.termsAccepted}
                onChange={(event) =>
                  handleTermsAcceptedChange(event.target.checked)
                }
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-primary focus:ring-primary"
                aria-invalid={Boolean(errors.termsAccepted)}
              />
              <span>
                I accept the{" "}
                <Link
                  href="#"
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  Terms and Conditions
                </Link>{" "}
                *
              </span>
            </label>
            {errors.termsAccepted ? (
              <p className="text-xs font-medium text-error" role="alert">
                {errors.termsAccepted}
              </p>
            ) : null}

            <label className="flex cursor-pointer items-start gap-3 text-sm text-muted transition-colors hover:text-foreground">
              <input
                type="checkbox"
                checked={values.marketingConsent}
                onChange={(event) =>
                  setValues((prev) => ({
                    ...prev,
                    marketingConsent: event.target.checked,
                  }))
                }
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-primary focus:ring-primary"
              />
              <span>
                I agree to receive educational content and optional marketing
                updates.
              </span>
            </label>
          </fieldset>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary px-6 py-3.5 text-body font-bold uppercase tracking-wide text-white shadow-[var(--shadow-card)] transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[var(--shadow-card-hover)] active:translate-y-0 disabled:pointer-events-none disabled:opacity-60"
          >
            <span
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden
            />
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                Processing…
              </>
            ) : (
              <>
                Get Your Card
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </>
            )}
          </button>

          <p className="text-center text-xs text-muted">
            By continuing, you agree to be contacted about your evaluation.
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t border-border/60 pt-4 text-xs text-muted">
            <li className="inline-flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-primary" aria-hidden />
              HIPAA-conscious
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-primary" aria-hidden />
              Encrypted form
            </li>
            <li className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-3.5 w-3.5 text-primary" aria-hidden />
              Licensed physicians
            </li>
          </ul>
        </div>
      </form>
    </div>
  );
}