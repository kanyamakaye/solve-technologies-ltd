import Link from "next/link";
import { contactBand, contactHref, stages } from "@/lib/site";
import { serviceHref, services } from "@/lib/services";
import { ButtonLink } from "@/components/ui";

/**
 * Service list: one row per service, name left and summary right.
 * The whole row is the link. Rows split into two columns from 768 px.
 */
export function ServiceList({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="border-t border-line">
      {services.map((s) => (
        <li key={s.slug} className="border-b border-line">
          <Link
            href={serviceHref(s.slug)}
            className="group grid gap-2 py-6 transition-colors hover:bg-mist md:grid-cols-2 md:gap-8 md:px-4"
          >
            <Heading className="text-h3 text-pine group-hover:underline group-hover:underline-offset-4">
              {s.name}
            </Heading>
            <p className="text-muted">{s.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Stage list, numbered because the order matters. `names` shows names only. */
export function StageList({ names = false }: { names?: boolean }) {
  if (names) {
    return (
      <ol className="grid border-t border-line sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
        {stages.map((s, i) => (
          <li key={s.name} className="flex items-baseline gap-4 border-b border-line py-4">
            <span className="font-heading text-h3 font-[650] text-leaf" aria-hidden="true">
              {i + 1}
            </span>
            <span className="font-semibold">{s.name}</span>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ol className="border-t border-line">
      {stages.map((s, i) => (
        <li key={s.name} className="grid gap-2 border-b border-line py-8 md:grid-cols-[4rem_1fr_2fr] md:gap-8">
          <span className="font-heading text-h2 text-leaf" aria-hidden="true">
            {i + 1}
          </span>
          <h2 className="text-h3">
            <span className="sr-only">Stage {i + 1}: </span>
            {s.name}
          </h2>
          <p className="max-w-measure text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Fact table: label and value in two columns, stacked on phones. */
export function FactTable({ rows }: { rows: readonly { label: string; value: string }[] }) {
  return (
    <dl className="border-t border-line">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 border-b border-line py-4 md:grid-cols-[1fr_2fr] md:gap-8">
          <dt className="font-semibold">{r.label}</dt>
          <dd className="text-muted">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Contact band: heading, one sentence and one button, on mist. */
export function ContactBand({
  title = contactBand.title,
  text = contactBand.text,
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-mist py-section" aria-labelledby="contact-band-title">
      <div className="mx-auto box-content max-w-page px-gutter">
        <h2 id="contact-band-title" className="text-h2">
          {title}
        </h2>
        <p className="mt-4 max-w-measure text-lead text-muted">{text}</p>
        <ButtonLink href={contactHref} className="mt-8">
          {contactBand.action}
        </ButtonLink>
      </div>
    </section>
  );
}
