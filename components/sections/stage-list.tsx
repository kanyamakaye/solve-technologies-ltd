import { stages } from "@/content/process";

/** Stage names only, numbered because the order matters. Used on Home. */
export function StageNames() {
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

/** Full stage list: what happens in each stage and what you have at the end. */
export function StageList() {
  return (
    <ol className="border-t border-line">
      {stages.map((s, i) => (
        <li key={s.name} className="grid gap-4 border-b border-line py-12 lg:grid-cols-[4rem_1fr_1fr] lg:gap-8">
          <span className="font-heading text-h2 text-leaf" aria-hidden="true">
            {i + 1}
          </span>
          <div>
            <h2 className="text-h3">
              <span className="sr-only">Stage {i + 1}: </span>
              {s.name}
            </h2>
            <p className="mt-2 max-w-measure text-muted">{s.text}</p>
            <p className="mt-6 border-l-4 border-leaf pl-4">
              <span className="block text-small font-semibold text-pine">What you have at the end</span>
              {s.outcome}
            </p>
          </div>
          <div>
            <h3 className="text-small font-semibold text-pine">What we do</h3>
            <BulletList items={s.activities} className="mt-2" />
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Plain bulleted list with a leaf marker. */
export function BulletList({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span className="mt-[0.7em] h-2 w-2 shrink-0 bg-leaf" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
