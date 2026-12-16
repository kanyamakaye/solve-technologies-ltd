import { IconTile } from "@/components/ui";
import { CheckList } from "@/components/sections/feature-grid";
import { stages } from "@/content/process";

/** Six numbered cards. Used on Home. */
export function StageCards() {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {stages.map((s, i) => (
        <li key={s.name} className="relative rounded-2xl border border-line bg-white p-7">
          <span
            aria-hidden="true"
            className="absolute top-6 right-7 font-heading text-4xl font-black text-brand-100"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <IconTile name={s.icon} index={i} />
          <h3 className="mt-5 text-lg font-extrabold text-ink">
            <span className="sr-only">Stage {i + 1}: </span>
            {s.name}
          </h3>
          <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Full stages with activities and outcome. Used on How we work. */
export function StageTimeline() {
  return (
    <ol className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-7 before:hidden before:w-px before:bg-line md:before:block">
      {stages.map((s, i) => (
        <li key={s.name} className="relative grid gap-6 md:grid-cols-[3.5rem_1fr] md:gap-8">
          <IconTile name={s.icon} index={i} size="lg" />
          <div className="rounded-2xl border border-line bg-white p-7 sm:p-8">
            <p className="text-sm font-bold text-brand-700">Stage {i + 1}</p>
            <h3 className="mt-1 text-2xl font-extrabold text-ink">{s.name}</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">{s.text}</p>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div>
                <h4 className="font-extrabold text-ink">What we do</h4>
                <CheckList items={s.activities} className="mt-3" />
              </div>
              <div className="rounded-xl bg-brand-50 p-5">
                <h4 className="font-extrabold text-brand-800">What you have at the end</h4>
                <p className="mt-2 text-ink">{s.outcome}</p>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
