"use client";

import { useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";

type ContactFields = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

type FieldName = keyof ContactFields;
type FieldErrors = Partial<Record<FieldName, string>>;

const initialFields: ContactFields = {
  name: "",
  phone: "",
  email: "",
  message: "",
};
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");

function validateField(name: FieldName, value: string) {
  const clean = value.trim();
  if (name === "name") {
    if (!clean) return "Please enter your name.";
    if (clean.length < 2) return "Name must contain at least 2 characters.";
    if (clean.length > 80) return "Name must contain fewer than 80 characters.";
  }
  if (name === "phone") {
    const digits = clean.replace(/\D/g, "");
    if (!clean) return "Please enter your phone number.";
    if (!/^\+?[0-9\s().-]+$/.test(clean)) return "Enter a valid phone number.";
    if (digits.length < 7 || digits.length > 15)
      return "Phone number must contain 7 to 15 digits.";
  }
  if (name === "email") {
    if (!clean) return "Please enter your email address.";
    if (clean.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(clean))
      return "Enter a valid email address.";
  }
  if (name === "message") {
    if (!clean) return "Please describe your requirement.";
    if (clean.length < 10)
      return "Message must contain at least 10 characters.";
    if (clean.length > 1000)
      return "Message must contain fewer than 1,000 characters.";
  }
  return "";
}

function validateForm(fields: ContactFields) {
  return (
    Object.keys(fields) as Array<keyof ContactFields>
  ).reduce<FieldErrors>((errors, key) => {
    const error = validateField(key, fields[key]);
    if (error) errors[key] = error;
    return errors;
  }, {});
}

async function submitContactForm(
  payload: ContactFields & { website?: string },
) {

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 30000);
  try {
    const url = API_BASE_URL ? `${API_BASE_URL}/api/contact` : "/api/contact";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const result = (await response.json().catch(() => null)) as {
      message?: string;
      errors?: FieldErrors;
    } | null;
    if (!response.ok) {
      const error = new Error(
        result?.message ||
          "We could not submit your enquiry. Please try again.",
      );
      Object.assign(error, { fieldErrors: result?.errors });
      throw error;
    }
    return result;
  } finally {
    window.clearTimeout(timeout);
  }
}

export default function ContactForm() {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {},
  );
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const updateField = (name: FieldName, value: string) => {
    setFields((current) => ({ ...current, [name]: value }));
    if (touched[name])
      setErrors((current) => ({
        ...current,
        [name]: validateField(name, value) || undefined,
      }));
    if (status) setStatus(null);
  };

  const blurField = (name: FieldName) => {
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors((current) => ({
      ...current,
      [name]: validateField(name, fields[name]) || undefined,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm(fields);
    setErrors(nextErrors);
    setTouched({ name: true, phone: true, email: true, message: true });
    setStatus(null);
    if (Object.keys(nextErrors).length) {
      setStatus({
        type: "error",
        message: "Please correct the highlighted fields and submit again.",
      });
      const firstInvalidField = Object.keys(nextErrors)[0] as
        | FieldName
        | undefined;
      if (firstInvalidField)
        window.requestAnimationFrame(() =>
          document
            .querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)
            ?.focus(),
        );
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const honeypot = new FormData(event.currentTarget).get("website");
      const result = await submitContactForm({
        name: fields.name.trim(),
        phone: fields.phone.trim(),
        email: fields.email.trim().toLowerCase(),
        message: fields.message.trim(),
        website: typeof honeypot === "string" ? honeypot : "",
      });
      setFields(initialFields);
      setTouched({});
      setErrors({});
      setStatus({
        type: "success",
        message:
          result?.message ||
          "Thanks. Your enquiry has been submitted successfully.",
      });
    } catch (unknownError) {
      const error = unknownError as Error & { fieldErrors?: FieldErrors };
      if (error.fieldErrors)
        setErrors((current) => ({ ...current, ...error.fieldErrors }));
      setStatus({
        type: "error",
        message:
          error.name === "AbortError"
            ? "The request timed out. Please try again — or WhatsApp us at +91 90196 77359."
            : error.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (name: FieldName) =>
    `mt-2 h-12 w-full rounded-2xl border bg-fog/60 px-4 text-sm outline-none transition focus:bg-white ${errors[name] ? "border-red-400 focus:border-red-500" : "border-mist focus:border-gold-soft"}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-8 rounded-[28px] bg-white p-5 text-midnight-ink sm:p-7"
    >
      {/* honeypot — humans never see or fill this */}
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-graphite">
          Name
          <input
            name="name"
            required
            maxLength={80}
            autoComplete="name"
            placeholder="Your name"
            value={fields.name}
            onChange={(event) => updateField("name", event.target.value)}
            onBlur={() => blurField("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass("name")}
          />
          {errors.name && (
            <span
              id="name-error"
              className="mt-1.5 block text-[11px] text-red-600"
            >
              {errors.name}
            </span>
          )}
        </label>
        <label className="text-xs font-semibold text-graphite">
          Phone
          <input
            name="phone"
            required
            type="tel"
            inputMode="tel"
            maxLength={24}
            autoComplete="tel"
            placeholder="Your phone number"
            value={fields.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            onBlur={() => blurField("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass("phone")}
          />
          {errors.phone && (
            <span
              id="phone-error"
              className="mt-1.5 block text-[11px] text-red-600"
            >
              {errors.phone}
            </span>
          )}
        </label>
        <label className="text-xs font-semibold text-graphite sm:col-span-2">
          Email
          <input
            name="email"
            required
            type="email"
            maxLength={254}
            autoComplete="email"
            placeholder="you@company.com"
            value={fields.email}
            onChange={(event) => updateField("email", event.target.value)}
            onBlur={() => blurField("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass("email")}
          />
          {errors.email && (
            <span
              id="email-error"
              className="mt-1.5 block text-[11px] text-red-600"
            >
              {errors.email}
            </span>
          )}
        </label>
        <label className="text-xs font-semibold text-graphite sm:col-span-2">
          Message
          <textarea
            name="message"
            required
            rows={4}
            maxLength={1000}
            placeholder="Tell us what your voice agent should handle."
            value={fields.message}
            onChange={(event) => updateField("message", event.target.value)}
            onBlur={() => blurField("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "message-error" : "message-count"
            }
            className={`mt-2 w-full resize-none rounded-2xl border bg-fog/60 p-4 text-sm leading-6 outline-none transition focus:bg-white ${errors.message ? "border-red-400 focus:border-red-500" : "border-mist focus:border-gold-soft"}`}
          />
          {errors.message ? (
            <span
              id="message-error"
              className="mt-1.5 block text-[11px] text-red-600"
            >
              {errors.message}
            </span>
          ) : (
            <span
              id="message-count"
              className="mt-1.5 block text-right text-[10px] text-slate"
            >
              {fields.message.length}/1000
            </span>
          )}
        </label>
      </div>
      {status && (
        <div
          role={status.type === "error" ? "alert" : "status"}
          className={`mt-4 rounded-2xl px-4 py-3 text-xs leading-5 ${status.type === "error" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"}`}
        >
          {status.message}
        </div>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="group mt-5 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {submitting ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" />
            Submitting…
          </>
        ) : (
          <>
            Send enquiry{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}
