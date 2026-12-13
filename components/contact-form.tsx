"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { Spinner } from "@/components/spinner";
import { company, services } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const inputClass =
  "mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 focus:outline-none aria-[invalid=true]:border-red-500";

/**
 * Enquiry form. With no mail service configured yet, it composes a
 * pre-filled email in the visitor's mail app addressed to the company.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const next: Errors = {};
    if (!get("name")) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) next.email = "Please enter a valid email address.";
    if (get("message").length < 10) next.message = "Please tell us a little more (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    const topic = get("topic") || "General enquiry";
    const subject = `${topic} – enquiry from ${get("name")}`;
    const details = [
      `Name: ${get("name")}`,
      get("organization") && `Organization: ${get("organization")}`,
      `Email: ${get("email")}`,
      get("phone") && `Phone: ${get("phone")}`,
      `Topic: ${topic}`,
    ].filter(Boolean);
    const body = `${details.join("\n")}\n\n${get("message")}`;

    setSubmitting(true);
    setSent(false);
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    // Give the mail app a moment to open before confirming.
    window.setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 1200);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-navy-900">
            Full name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
            placeholder="Jane Doe"
          />
          {errors.name && <p id="name-error" className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="organization" className="text-sm font-semibold text-navy-900">
            Organization
          </label>
          <input id="organization" name="organization" autoComplete="organization" className={inputClass} placeholder="Company or institution" />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-navy-900">
            Email address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass}
            placeholder="you@example.com"
          />
          {errors.email && <p id="email-error" className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-semibold text-navy-900">
            Phone number
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} placeholder="+250 7XX XXX XXX" />
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="text-sm font-semibold text-navy-900">
          How can we help?
        </label>
        <select id="topic" name="topic" className={inputClass} defaultValue="">
          <option value="">General enquiry</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Partnership">Partnership & collaboration</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-navy-900">
          Project details <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClass}
          placeholder="Tell us about your objectives, challenges and timeline."
        />
        {errors.message && <p id="message-error" className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Submitting opens your email app with your message ready to send.
        </p>
        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="inline-flex min-w-44 items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600 disabled:cursor-wait disabled:opacity-80"
        >
          {submitting ? (
            <>
              <Spinner />
              Preparing email…
            </>
          ) : (
            <>
              Send Enquiry
              <Icon name="arrowRight" className="h-4 w-4" />
            </>
          )}
        </button>
      </div>

      <p role="status" className="text-sm">
        {sent && (
          <span className="flex items-start gap-2 rounded-xl bg-leaf-50 p-4 text-leaf-600">
            <Icon name="check" className="h-5 w-5 shrink-0" />
            Your email app should now be open. If it didn&apos;t open, email us at{" "}
            {company.email} or call {company.phone}.
          </span>
        )}
      </p>
    </form>
  );
}
