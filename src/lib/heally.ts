import { siteConfig } from "@/data/homepage";
import { splitFullName, type ApplicationFormFields } from "@/lib/validation";

export function getHeallyUtmSource(): string {
  const hostname = siteConfig.canonicalUrl
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");
  return `utm-${hostname}`;
}

function encodeHeallyPreset(payload: Record<string, unknown>): string {
  return btoa(JSON.stringify(payload))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function buildHeallyPrefillUrl(fields: ApplicationFormFields): string {
  const heallyUtmSource = getHeallyUtmSource();
  const { firstName, lastName } = splitFullName(fields.fullName);

  const payload = {
    first_name: firstName,
    last_name: lastName,
    email: fields.email.trim().toLowerCase(),
    phone: fields.phone,
    state: "TX",
    state_of_evaluation: "TX",
    timezone: "CST",
    extra_data: {
      "contact[contact_type]": "Web Form",
      "product[name]": "Medical Marijuana Doctor Texas",
      utm_source: heallyUtmSource,
    },
  };

  const preset = encodeHeallyPreset(payload);

  return `https://mymmj.getheally.com/patient_admin/prefill?redirect=sched&preset=${preset}&utm_source=${encodeURIComponent(heallyUtmSource)}`;
}

export function pushHeallyFormSubmitted(utmSource: string): void {
  if (typeof window === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "tx_mmj_form_submitted",
    utm_source: utmSource,
  });
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}