import Link from "next/link";
import { Icon } from "@/components/icons";
import { buttonClass, IconTile } from "@/components/ui";
import { services, type Service } from "@/content/services";
import { enquireHref, routes, serviceHref } from "@/lib/routes";

/** Service cards: icon tile, name, summary and links. The card title is the main link. */
export function ServiceCards({ items = services, withCta = false }: { items?: Service[]; withCta?: boolean }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s, i) => (
        <li
          key={s.slug}
          className="group relative flex flex-col rounded-2xl border border-line bg-white p-7 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/10"
        >
          <IconTile name={s.icon} index={i} />
          <h3 className="mt-5 text-xl font-extrabold text-ink">
            <Link href={serviceHref(s.slug)} className="after:absolute after:inset-0 after:rounded-2xl">
              {s.name}
            </Link>
          </h3>
          <p className="mt-3 flex-1 leading-relaxed text-muted">{s.summary}</p>
          <div className="relative mt-6 flex items-center gap-5 text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 text-brand-700">
              Learn more
              <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
            <Link href={enquireHref(s.slug)} className="relative z-10 text-muted hover:text-brand-700 hover:underline">
              Enquire
            </Link>
          </div>
        </li>
      ))}
      {withCta && (
        <li className="bg-space on-dark flex flex-col justify-center rounded-2xl p-7 text-white sm:col-span-2 lg:col-span-2">
          <h3 className="text-2xl font-extrabold">Not sure which service you need?</h3>
          <p className="mt-3 max-w-lg leading-relaxed text-slate-300">
            Describe your challenge and we will help you choose the right approach.
          </p>
          <Link href={routes.contact} className={`${buttonClass("light")} mt-6 self-start`}>
            Talk to our team
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </li>
      )}
    </ul>
  );
}
