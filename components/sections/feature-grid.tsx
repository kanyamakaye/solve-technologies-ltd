import type { IconName } from "@/components/icons";
import { Icon } from "@/components/icons";
import { IconTile } from "@/components/ui";

type Feature = { name: string; icon: IconName; text?: string };

/** Icon cards, on light or dark sections. */
export function FeatureGrid({
  items,
  dark = false,
  columns = 3,
}: {
  items: readonly Feature[];
  dark?: boolean;
  columns?: 2 | 3 | 4;
}) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={`grid gap-6 ${cols}`}>
      {items.map((f, i) => (
        <li
          key={f.name}
          className={`rounded-2xl p-7 ${
            dark ? "bg-white/5 ring-1 ring-white/10 backdrop-blur-sm" : "border border-line bg-white"
          }`}
        >
          <IconTile name={f.icon} index={i} />
          <h3 className={`mt-5 text-lg font-extrabold ${dark ? "text-white" : "text-ink"}`}>{f.name}</h3>
          {f.text && <p className={`mt-2 leading-relaxed ${dark ? "text-slate-300" : "text-muted"}`}>{f.text}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Icon beside text, stacked: the reference site's "why choose us" list. */
export function FeatureRows({ items }: { items: readonly Feature[] }) {
  return (
    <ul className="space-y-8">
      {items.map((f, i) => (
        <li key={f.name} className="flex gap-5">
          <IconTile name={f.icon} index={i} />
          <div>
            <h3 className="text-lg font-extrabold text-white">{f.name}</h3>
            {f.text && <p className="mt-1.5 leading-relaxed text-slate-300">{f.text}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Simple ticked list. */
export function CheckList({
  items,
  dark = false,
  columns = 1,
  className = "",
}: {
  items: readonly string[];
  dark?: boolean;
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <ul className={`grid gap-3 ${columns === 2 ? "sm:grid-cols-2 sm:gap-x-8" : ""} ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              dark ? "bg-leaf-400/15 text-leaf-400" : "bg-leaf-500/15 text-leaf-700"
            }`}
          >
            <Icon name="tick" className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          <span className={dark ? "text-slate-200" : "text-ink"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}
