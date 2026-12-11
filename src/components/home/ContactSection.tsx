"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/homepage";
import { isValidEmail } from "@/lib/utils";
import { Loader2, Mail, MapPin, Phone } from "lucide-react";
import React, { FormEvent, useState } from "react";

export function ContactSection() {
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string
  }>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    submitting: false,
    sent: false,
  })

  const onSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!formData.email.trim() || !isValidEmail(formData.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!formData.message.trim()) {
      nextErrors.message = "Please include a message.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setFormData({ ...formData, submitting: true });
    await new Promise((resolve) => setTimeout(resolve, 700));
    setFormData({ ...formData, submitting: false });
    setFormData({ ...formData, sent: true });
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <Container>
        <ScrollReveal>
          <SectionHeading
            title="Contact Our Patient Support Team"
            description="Questions about eligibility, pricing, or the online evaluation process? We're here to help."
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollReveal>
            <Card hover className="space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-primary" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-foreground">Phone</p>
                  <a
                    href={siteConfig.phoneHref}
                    className="text-sm text-muted hover:text-primary"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-primary" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-foreground">Email</p>
                  <a
                    href={siteConfig.emailHref}
                    className="text-sm text-muted hover:text-primary"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-primary" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-foreground">Office</p>
                  <p className="text-sm text-muted">{siteConfig.address}</p>
                </div>
              </div>
              <Button href="#apply" className="w-full sm:w-auto">
                Get Your Medical Marijuana Card
              </Button>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <Card hover>
              {formData.sent ? (
                <p className="text-sm text-success" role="status">
                  Thank you. Your message has been received and our team will respond
                  soon.
                </p>
              ) : null}
              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                <Input
                  id="contact-name"
                  label="Name *"
                  value={formData.name}
                  onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                  error={errors.name}
                />
                <Input
                  id="contact-email"
                  label="Email *"
                  type="email"
                  value={formData.email}
                  onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                  error={errors.email}
                />
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-foreground"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                    className="w-full rounded-[var(--radius-button)] border border-border bg-white px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="How can we help?"
                  />
                  {errors.message ? (
                    <p className="text-xs text-error" role="alert">
                      {errors.message}
                    </p>
                  ) : null}
                </div>
                <Button type="submit" disabled={formData.submitting}>
                  {formData.submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                      Sending…
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </Card>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}