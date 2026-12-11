export type ApplicationFormFields = {
  fullName: string;
  email: string;
  phone: string;
  termsAccepted: boolean;
  marketingConsent: boolean;
};

export type ApplicationFormErrors = Partial<
  Record<keyof ApplicationFormFields, string>
>;

export const applicationFormInitialState: ApplicationFormFields = {
  fullName: "",
  email: "",
  phone: "",
  termsAccepted: false,
  marketingConsent: false,
};

export function validateFullName(value: string): string | null {
  const parts = value.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2 || parts.some((part) => !/^[a-zA-Z'-]+$/.test(part))) {
    return "Please enter your first and last name.";
  }
  return null;
}

export function validateEmail(value: string): string | null {
  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value.trim())) {
    return "Please enter a valid email address.";
  }
  return null;
}

export function validatePhone(value: string): string | null {
  if (!/^\d{3}-\d{3}-\d{4}$/.test(value)) {
    return "Please enter a valid phone number (e.g., 999-999-9999).";
  }
  return null;
}

export function validateTermsAccepted(accepted: boolean): string | null {
  if (!accepted) {
    return "Please accept the Terms and Conditions to continue.";
  }
  return null;
}

export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 10);
  if (digits.length > 6) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  if (digits.length > 3) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  }
  return digits;
}

export function validateApplicationForm(
  data: ApplicationFormFields
): ApplicationFormErrors {
  return {
    fullName: validateFullName(data.fullName) ?? undefined,
    email: validateEmail(data.email) ?? undefined,
    phone: validatePhone(data.phone) ?? undefined,
    termsAccepted: validateTermsAccepted(data.termsAccepted) ?? undefined,
  };
}

export function hasApplicationFormErrors(
  errors: ApplicationFormErrors
): boolean {
  return Boolean(
    errors.fullName ||
      errors.email ||
      errors.phone ||
      errors.termsAccepted
  );
}

export function splitFullName(fullName: string): {
  firstName: string;
  lastName: string;
} {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  return {
    firstName: parts[0] ?? "",
    lastName: parts.slice(1).join(" "),
  };
}