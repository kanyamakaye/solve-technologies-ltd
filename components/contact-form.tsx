"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { Spinner } from "@/components/spinner";
import { company, services } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const inputClass =
  "mt-2 block w-full rounded-xl border border-[#8592a8] bg-white px-4 py-3 text-base text-ink placeholder:text-muted/85 transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 focus:outline-none aria-[invalid=true]:border-red-500";

/** Topic dropdown. `/contact?topic=<service slug>` preselects an option. */
function TopicField({ topic = "" }: { topic?: string }) {
  const selected =
    topic === "partnership" ? "Partnership" : (services.find((s) => s.slug === topic)?.title ?? "");
  return (
    <span className="relative block">
      {/* Keyed so a new ?topic= replaces the choice if this page was kept alive. */}
      <select
        key={selected}
        id="topic"
        name="topic"
        className={`${inputClass} appearance-none pr-11`}
        defaultValue={selected}
      >
        <option value="">General enquiry</option>
        {services.map((s) => (
          <option key={s.slug} value={s.title}>
            {s.title}
          </option>
        ))}
        <option value="Partnership">Partnership &amp; collaboration</option>
      </select>
      <Icon
        name="chevronDown"
        className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-muted"
      />
    </span>
  );
}

function TopicFromUrl() {
  return <TopicField topic={useSearchParams().get("topic") ?? ""} />;
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-red-700">
      {children}
    </p>
  );
}

/**
 * Enquiry form. With no mail service configured yet, it composes a
 * pre-filled email in the visitor's mail app addressed to the company.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const next: Errors = {};
    if (!get("name")) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) next.email = "Please enter a valid email address.";
    if (get("message").length < 10) next.message = "Please tell us a little more (at least 10 characters).";
    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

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
    setSent(null);
    setCopied(false);
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    // Give the mail app a moment to open before confirming.
    window.setTimeout(() => {
      setSubmitting(false);
      setSent(`${subject}\n\n${body}`);
    }, 1200);
  }

  // Clear a field's error as soon as the visitor starts fixing it.
  function onInput(e: FormEvent<HTMLFormElement>) {
    const { name } = e.target as HTMLInputElement;
    if (name in errors) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function copyMessage() {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form onSubmit={onSubmit} onInput={onInput} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-navy-900">
            Full name <span className="font-normal text-muted">(required)</span>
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
          <FieldError id="name-error">{errors.name}</FieldError>
        </div>
        <div>
          <label htmlFor="organization" className="text-sm font-semibold text-navy-900">
            Organization
          </label>
          <input id="organization" name="organization" autoComplete="organization" className={inputClass} placeholder="Company or institution" />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-navy-900">
            Email address <span className="font-normal text-muted">(required)</span>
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
          <FieldError id="email-error">{errors.email}</FieldError>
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
        <Suspense fallback={<TopicField />}>
          <TopicFromUrl />
        </Suspense>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-navy-900">
          Project details <span className="font-normal text-muted">(required)</span>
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
        <FieldError id="message-error">{errors.message}</FieldError>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          Submitting opens your email app with your message ready to send.
        </p>
        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="inline-flex min-w-44 items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:cursor-wait disabled:opacity-80"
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

      <div role="status">
        {sent && (
          <div className="rounded-xl bg-leaf-50 p-5 text-sm leading-relaxed text-navy-900">
            <p className="font-semibold">Press send in your email app to finish.</p>
            <p className="mt-1">
              If it didn&apos;t open, copy your message and email it to{" "}
              <span className="font-medium break-all">{company.email}</span>, or send it on{" "}
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium whitespace-nowrap underline"
              >
                WhatsApp
              </a>
              .
            </p>
            <button
              type="button"
              onClick={copyMessage}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-semibold text-navy-900 ring-1 ring-line transition-colors hover:text-brand-600 hover:ring-brand-500"
            >
              <Icon name={copied ? "tick" : "file"} className="h-4 w-4" />
              {copied ? "Message copied" : "Copy message"}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
