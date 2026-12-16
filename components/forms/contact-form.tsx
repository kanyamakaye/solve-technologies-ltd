"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonClass } from "@/components/ui";
import { company } from "@/content/company";
import { topics } from "@/content/services";
import { formEndpoint } from "@/lib/config";

type Field = "name" | "email" | "topic" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const messages: Record<Field, string> = {
  name: "Enter your full name.",
  email: "Enter an email address, such as name@example.com.",
  topic: "Choose a topic.",
  message: "Describe what you need in a sentence or two.",
};
const order: Field[] = ["name", "email", "topic", "message"];

const control =
  "mt-2 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-ink transition hover:border-brand-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 focus:outline-none aria-[invalid=true]:border-2 aria-[invalid=true]:border-error";

function validate(data: FormData): Errors {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const errors: Errors = {};
  if (!get("name")) errors.name = messages.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) errors.email = messages.email;
  if (!topics.some((t) => t.value === get("topic"))) errors.topic = messages.topic;
  if (get("message").length < 2) errors.message = messages.message;
  return errors;
}

function Label({ htmlFor, children, optional }: { htmlFor: string; children: ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block font-bold text-ink">
      {children}
      {optional && <span className="font-normal text-muted"> (optional)</span>}
    </label>
  );
}

function FieldError({ field, errors }: { field: Field; errors: Errors }) {
  if (!errors[field]) return null;
  return (
    <p id={`${field}-error`} className="mt-2 font-semibold text-error">
      <span className="sr-only">Error: </span>
      {errors[field]}
    </p>
  );
}

function TopicSelect({ topic, errors }: { topic: string; errors: Errors }) {
  const preset = topics.some((t) => t.value === topic) ? topic : "";
  return (
    <select
      key={preset}
      id="topic"
      name="topic"
      required
      defaultValue={preset}
      aria-invalid={!!errors.topic}
      aria-describedby={errors.topic ? "topic-error" : undefined}
      className={control}
    >
      <option value="">Choose a topic</option>
      {topics.map((t) => (
        <option key={t.value} value={t.value}>
          {t.label}
        </option>
      ))}
    </select>
  );
}

/** `/contact/?topic=data-management` opens the form with that topic chosen. */
function TopicFromUrl({ errors }: { errors: Errors }) {
  return <TopicSelect topic={useSearchParams().get("topic") ?? ""} errors={errors} />;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const sending = useRef(false);
  const summary = useRef<HTMLDivElement>(null);
  const result = useRef<HTMLDivElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return; // a second click does nothing
    const form = e.currentTarget;
    const data = new FormData(form);

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }

    sending.current = true;
    setStatus("sending");
    let ok = false;
    if (formEndpoint) {
      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        ok = res.ok;
      } catch {
        ok = false;
      }
    }
    sending.current = false;
    if (ok) form.reset();
    setStatus(ok ? "sent" : "failed");
    requestAnimationFrame(() => result.current?.focus());
  }

  // Clear a field's error as soon as the visitor changes it.
  function onChange(e: FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name as Field;
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  const errorFields = order.filter((f) => errors[f]);
  const busy = status === "sending";

  return (
    <form
      action={formEndpoint || undefined}
      method="post"
      onSubmit={onSubmit}
      onChange={onChange}
      noValidate
      aria-labelledby="enquiry-title"
    >
      {errorFields.length > 0 && (
        <div
          ref={summary}
          tabIndex={-1}
          role="alert"
          className="mb-8 rounded-2xl border border-red-200 bg-red-50 p-6"
        >
          <h3 className="text-lg font-extrabold text-error">
            {errorFields.length === 1 ? "Correct 1 field to send your message" : `Correct ${errorFields.length} fields to send your message`}
          </h3>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            {errorFields.map((f) => (
              <li key={f}>
                <a href={`#${f}`} className="font-semibold text-error underline underline-offset-4">
                  {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-6">
        <div>
          <Label htmlFor="name">Full name</Label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={control}
          />
          <FieldError field="name" errors={errors} />
        </div>

        <div>
          <Label htmlFor="email">Email address</Label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={control}
          />
          <FieldError field="email" errors={errors} />
        </div>

        <div>
          <Label htmlFor="phone" optional>
            Phone number
          </Label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={control} />
        </div>

        <div>
          <Label htmlFor="topic">What is this about?</Label>
          <Suspense fallback={<TopicSelect topic="" errors={errors} />}>
            <TopicFromUrl errors={errors} />
          </Suspense>
          <FieldError field="topic" errors={errors} />
        </div>

        <div>
          <Label htmlFor="message">What do you need to solve?</Label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={control}
          />
          <FieldError field="message" errors={errors} />
        </div>
      </div>

      <button
        type="submit"
        aria-disabled={busy}
        className={`${buttonClass("primary")} mt-8 w-full sm:w-auto ${busy ? "cursor-wait opacity-65 hover:bg-brand-600" : ""}`}
      >
        {busy ? "Sending message" : "Send message"}
      </button>

      <div ref={result} tabIndex={-1} aria-live="polite" className="mt-6 empty:hidden">
        {status === "sent" && (
          <p className="rounded-2xl border border-leaf-500/30 bg-leaf-500/10 p-6 font-bold text-leaf-700">
            Message sent. We will reply to the email address you gave.
          </p>
        )}
        {status === "failed" && (
          <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 font-bold text-error">
            Your message was not sent. Your text is still here. Try again, or call{" "}
            <a href={company.phoneHref} className="whitespace-nowrap underline underline-offset-4">
              {company.phone}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
