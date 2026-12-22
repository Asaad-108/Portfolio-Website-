"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig, type InquiryType } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SafeLink } from "@/components/ui/SafeLink";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const REQUEST_TIMEOUT_MS = 12_000;
const SUCCESS_COOLDOWN_MS = 15_000;
const RAPID_CLICK_GUARD_MS = 3_000;
const COOLDOWN_STORAGE_KEY = "ma-contact-last-sent";
const NAME_MAX = 100;
const EMAIL_MAX = 150;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 2000;
const MAX_UPSTREAM_ERROR_LEN = 220;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHARS_INLINE = /[\u0000-\u001F\u007F]+/g;
const CONTROL_CHARS_MULTILINE =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g;

function sanitizeSingleLine(value: string): string {
  return value.replace(CONTROL_CHARS_INLINE, " ").trim();
}

function sanitizeMultiline(value: string): string {
  return value.replace(CONTROL_CHARS_MULTILINE, "").trim();
}

function isValidAccessKeyFormat(key: string): boolean {
  return key.length >= 16 && key.length <= 128 && /^[a-zA-Z0-9-]+$/.test(key);
}

function getStoredLastSent(): number {
  try {
    const raw = window.sessionStorage.getItem(COOLDOWN_STORAGE_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function storeLastSent(timestamp: number): void {
  try {
    window.sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(timestamp));
  } catch {
    // Ignore privacy/storage restrictions
  }
}

interface FormValues {
  name: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  botcheck: boolean; // Web3Forms-compatible checkbox honeypot
}

type FieldErrors = Partial<
  Record<"name" | "email" | "inquiryType" | "message", string>
>;

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const initialValues: FormValues = {
  name: "",
  email: "",
  inquiryType: "Software Development",
  message: "",
  botcheck: false,
};

function validateForm(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  const name = sanitizeSingleLine(values.name);
  const email = sanitizeSingleLine(values.email);
  const message = sanitizeMultiline(values.message);

  if (!name) {
    errors.name = "Please enter your full name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (name.length > NAME_MAX) {
    errors.name = `Name must be ${NAME_MAX} characters or fewer.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > EMAIL_MAX || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!siteConfig.inquiryTypes.includes(values.inquiryType)) {
    errors.inquiryType = "Please select a valid inquiry type.";
  }

  if (!message) {
    errors.message = "Please enter your message.";
  } else if (message.length < MESSAGE_MIN) {
    errors.message = `Message should be at least ${MESSAGE_MIN} characters.`;
  } else if (message.length > MESSAGE_MAX) {
    errors.message = `Message must be ${MESSAGE_MAX} characters or fewer.`;
  }

  return errors;
}

export function Contact() {
  const accessKey = useMemo(
    () => process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "",
    [],
  );
  const isConfigured = isValidAccessKeyFormat(accessKey);

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });
  const isSubmittingRef = useRef(false);
  const lastAttemptRef = useRef<number>(0);

  const handleFieldChange = (
    field: Exclude<keyof FormValues, "botcheck">,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitState.status === "error" || submitState.status === "success") {
      setSubmitState({ status: "idle" });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent concurrent or rapid duplicate submissions
    if (isSubmittingRef.current) return;
    const now = Date.now();
    if (now - lastAttemptRef.current < RAPID_CLICK_GUARD_MS) return;

    const lastSent = getStoredLastSent();
    if (lastSent > 0 && now - lastSent < SUCCESS_COOLDOWN_MS) {
      const remaining = Math.ceil(
        (SUCCESS_COOLDOWN_MS - (now - lastSent)) / 1000,
      );
      setSubmitState({
        status: "error",
        message: `Please wait ${remaining} second${remaining === 1 ? "" : "s"} before sending another message.`,
      });
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: "error",
        message: "Please review the highlighted fields and try again.",
      });
      return;
    }

    // Honeypot check — silently reject automated submissions without disclosing the trap
    if (values.botcheck) {
      setSubmitState({
        status: "error",
        message:
          "Unable to send right now. Please reach out via email directly.",
      });
      return;
    }

    if (!isConfigured) {
      setSubmitState({
        status: "error",
        message:
          "Online form delivery is currently unavailable. Please email muhammad.asaad010@gmail.com directly.",
      });
      return;
    }

    const cleanName = sanitizeSingleLine(values.name);
    const cleanEmail = sanitizeSingleLine(values.email);
    const cleanMessage = sanitizeMultiline(values.message);

    isSubmittingRef.current = true;
    lastAttemptRef.current = now;
    setSubmitState({ status: "submitting" });

    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT_MS,
    );

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: accessKey,
          name: cleanName,
          email: cleanEmail,
          subject: `[Portfolio Inquiry] ${values.inquiryType} - ${cleanName}`,
          inquiry_type: values.inquiryType,
          message: cleanMessage,
          from_name: "Muhammad Asaad Portfolio",
          botcheck: "",
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: unknown;
      } | null;

      if (response.ok && data?.success === true) {
        storeLastSent(Date.now());
        setValues(initialValues);
        setErrors({});
        setSubmitState({
          status: "success",
          message:
            "Your message has been delivered via Web3Forms. Thank you for reaching out — I will reply as soon as possible.",
        });
      } else {
        const upstreamMessage =
          typeof data?.message === "string"
            ? sanitizeSingleLine(data.message).slice(0, MAX_UPSTREAM_ERROR_LEN)
            : "";
        setSubmitState({
          status: "error",
          message:
            upstreamMessage ||
            "The form service could not confirm delivery. Please try again or email directly.",
        });
      }
    } catch (err) {
      const isTimeout =
        err instanceof DOMException && err.name === "AbortError";
      setSubmitState({
        status: "error",
        message: isTimeout
          ? "The request timed out. Please try again or email muhammad.asaad010@gmail.com directly."
          : "Network error while sending your message. Please check your connection or email muhammad.asaad010@gmail.com directly.",
      });
    } finally {
      window.clearTimeout(timeoutId);
      isSubmittingRef.current = false;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-border-subtle bg-bg-primary py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Contact Information */}
          <div className="lg:col-span-5">
            <Reveal>
              <div id="contact-heading">
                <SectionHeading
                  index="06"
                  eyebrow="Contact"
                  title="Let's build something meaningful together."
                  description="Available for software engineering opportunities, startup and business collaborations, and product conversations."
                />
              </div>

              <div className="mt-8 space-y-3.5">
                <SafeLink
                  href={siteConfig.emailHref}
                  className="surface-card surface-card-interactive flex items-center justify-between gap-4 rounded-xl p-4"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-accent-blue/10 text-accent-blue">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-text-primary">
                        {siteConfig.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-text-muted"
                    aria-hidden="true"
                  />
                </SafeLink>

                <SafeLink
                  href={siteConfig.phoneHref}
                  className="surface-card surface-card-interactive flex items-center justify-between gap-4 rounded-xl p-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-accent-violet/10 text-accent-violet">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-text-primary">
                        {siteConfig.phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-text-muted"
                    aria-hidden="true"
                  />
                </SafeLink>

                <div className="surface-card flex items-center gap-3.5 rounded-xl p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-text-secondary">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                      Location
                    </p>
                    <p className="text-sm font-medium text-text-primary">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap gap-3">
                <SafeLink
                  href={siteConfig.social.linkedin}
                  className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-card px-4 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-border-accent hover:text-text-primary"
                >
                  <LinkedInIcon className="h-4 w-4 text-accent-blue" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </SafeLink>
                <SafeLink
                  href={siteConfig.social.github}
                  className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-card px-4 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-border-accent hover:text-text-primary"
                >
                  <GitHubIcon className="h-4 w-4 text-accent-blue" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </SafeLink>
              </div>
            </Reveal>
          </div>

          {/* Web3Forms Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="surface-card rounded-2xl p-6 sm:p-8">
                {!isConfigured ? (
                  <div
                    role="status"
                    className="mb-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-text-secondary sm:text-sm"
                  >
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-text-primary">
                        Contact form setup required
                      </p>
                      <p className="mt-1 text-text-muted">
                        Direct form delivery requires a valid{" "}
                        <code className="rounded bg-bg-primary px-1.5 py-0.5 font-mono text-[11px] text-text-primary">
                          NEXT_WEB3FORMS_ACCESS_KEY
                        </code>{" "}
                        environment variable (in{" "}
                        <code className="rounded bg-bg-primary px-1.5 py-0.5 font-mono text-[11px] text-text-primary">
                          .env.local
                        </code>{" "}
                        locally and in Vercel Project Settings for production).
                        In the meantime, please email{" "}
                        <SafeLink
                          href={siteConfig.emailHref}
                          className="font-medium text-accent-blue underline underline-offset-2"
                        >
                          {siteConfig.email}
                        </SafeLink>
                        .
                      </p>
                    </div>
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Web3Forms-compatible checkbox honeypot */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-botcheck">
                      Leave this unchecked
                    </label>
                    <input
                      id="contact-botcheck"
                      type="checkbox"
                      name="botcheck"
                      tabIndex={-1}
                      autoComplete="off"
                      checked={values.botcheck}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          botcheck: e.target.checked,
                        }))
                      }
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-text-secondary"
                      >
                        Full Name <span className="text-accent-blue">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        maxLength={NAME_MAX}
                        autoComplete="name"
                        placeholder="Your full name"
                        value={values.name}
                        onChange={(e) =>
                          handleFieldChange("name", e.target.value)
                        }
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        className={cn(
                          "w-full rounded-lg border bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:border-accent-blue focus:outline-none",
                          errors.name
                            ? "border-red-500"
                            : "border-border-subtle hover:border-border-strong",
                        )}
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-500"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-text-secondary"
                      >
                        Email Address{" "}
                        <span className="text-accent-blue">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={EMAIL_MAX}
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        className={cn(
                          "w-full rounded-lg border bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:border-accent-blue focus:outline-none",
                          errors.email
                            ? "border-red-500"
                            : "border-border-subtle hover:border-border-strong",
                        )}
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-500"
                        >
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-inquiry"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-text-secondary"
                    >
                      Inquiry Type <span className="text-accent-blue">*</span>
                    </label>
                    <select
                      id="contact-inquiry"
                      name="inquiryType"
                      required
                      value={values.inquiryType}
                      onChange={(e) =>
                        handleFieldChange(
                          "inquiryType",
                          e.target.value as InquiryType,
                        )
                      }
                      aria-invalid={Boolean(errors.inquiryType)}
                      className={cn(
                        "w-full rounded-lg border bg-bg-primary px-4 py-3 text-sm text-text-primary transition-colors focus:border-accent-blue focus:outline-none",
                        errors.inquiryType
                          ? "border-red-500"
                          : "border-border-subtle hover:border-border-strong",
                      )}
                    >
                      {siteConfig.inquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-text-secondary"
                      >
                        Message <span className="text-accent-blue">*</span>
                      </label>
                      <span className="font-mono text-[11px] text-text-muted">
                        {values.message.length}/{MESSAGE_MAX}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      minLength={MESSAGE_MIN}
                      maxLength={MESSAGE_MAX}
                      placeholder="Share a bit about your project, role, or collaboration idea..."
                      value={values.message}
                      onChange={(e) =>
                        handleFieldChange("message", e.target.value)
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      className={cn(
                        "w-full resize-y rounded-lg border bg-bg-primary px-4 py-3 text-sm leading-relaxed text-text-primary placeholder:text-text-muted/70 transition-colors focus:border-accent-blue focus:outline-none",
                        errors.message
                          ? "border-red-500"
                          : "border-border-subtle hover:border-border-strong",
                      )}
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-500"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {/* Status alerts */}
                  {submitState.status === "success" ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-text-primary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                        aria-hidden="true"
                      />
                      <span>{submitState.message}</span>
                    </div>
                  ) : null}

                  {submitState.status === "error" ? (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-text-primary"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                        aria-hidden="true"
                      />
                      <span>{submitState.message}</span>
                    </div>
                  ) : null}

                  <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <p className="font-mono text-[11px] text-text-muted">
                      Protected by honeypot validation &amp; Web3Forms.
                    </p>

                    <button
                      type="submit"
                      disabled={submitState.status === "submitting"}
                      className="accent-button inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                    >
                      {submitState.status === "submitting" ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Sending…</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
