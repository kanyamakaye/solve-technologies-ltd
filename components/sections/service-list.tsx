import Link from "next/link";
import { services, type Service } from "@/content/services";
import { serviceHref } from "@/lib/routes";

/**
 * Service list: one row per service, name left and summary right.
 * The whole row is the link. Rows split into two columns from 768 px.
 */
export function ServiceList({
  items = services,
  headingLevel = "h3",
}: {
  items?: Service[];
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <ul className="border-t border-line">
      {items.map((s) => (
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
