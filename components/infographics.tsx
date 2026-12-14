import { Icon } from "@/components/icons";
import { processSteps, services, targetMarkets } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Capability grid: the seven business areas as simple tiles.          */
/* ------------------------------------------------------------------ */

export function CapabilityGrid() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4">
      {services.map((s) => (
        <li
          key={s.slug}
          className="flex flex-col gap-3 rounded-2xl bg-brand-50 p-4 last:col-span-2 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
        >
          <Icon name={s.icon} className="h-6 w-6 shrink-0 text-brand-600" />
          <span className="font-display text-sm leading-snug font-bold text-navy-900 sm:text-base">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Lifecycle wheel: six delivery stages as a continuous cycle.         */
/* ------------------------------------------------------------------ */

const wheelColors = ["#1268cc", "#0f55a6", "#1268cc", "#0f55a6", "#1268cc", "#177a1d"];

export function LifecycleWheel() {
  const n = processSteps.length;
  const r = 38;
  const c = 2 * Math.PI * r;
  const gap = 1.6;
  const seg = c / n - gap;

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <figure aria-label="Six-stage delivery lifecycle" className="relative mx-auto hidden aspect-square w-full max-w-[460px] lg:block">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
          {processSteps.map((step, i) => (
            <circle
              key={step.title}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={wheelColors[i]}
              strokeWidth="13"
              strokeDasharray={`${seg} ${c - seg}`}
              strokeDashoffset={-(i * c) / n}
            />
          ))}
        </svg>
        {processSteps.map((step, i) => {
          const angle = (-90 + (i + 0.5) * (360 / n)) * (Math.PI / 180);
          return (
            <span
              key={step.title}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-white"
              style={{ left: `${50 + r * Math.cos(angle)}%`, top: `${50 + r * Math.sin(angle)}%` }}
              aria-hidden="true"
            >
              <Icon name={step.icon} className="h-5 w-5" />
              <span className="font-display text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
            </span>
          );
        })}
        <div className="absolute inset-[27%] flex flex-col items-center justify-center rounded-full bg-white text-center">
          <Icon name="refresh" className="h-7 w-7 text-leaf-500" />
          <p className="mt-2 font-display text-sm leading-tight font-extrabold text-navy-900">
            Continuous
            <br />
            delivery cycle
          </p>
        </div>
      </figure>

      <ol className="space-y-7">
        {processSteps.map((step, i) => (
          <li key={step.title} className="flex gap-4">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-white"
              style={{ background: wheelColors[i] }}
            >
              {i + 1}
            </span>
            <div>
              <h3 className="font-display font-bold text-navy-900">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Process cards: the six delivery stages, numbered, on brand blue.    */
/* ------------------------------------------------------------------ */

export function ProcessCards() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {processSteps.map((step, i) => (
        <li
          key={step.title}
          className="flex gap-5 rounded-2xl bg-white/10 p-5 sm:block sm:p-7"
        >
          <span className="font-display text-2xl leading-none font-extrabold text-leaf-300 sm:text-4xl">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-display leading-snug font-bold text-white sm:mt-5 sm:text-lg">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/90 sm:text-base">{step.short}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Company stats band. Counts come from the content, so they stay true. */
/* ------------------------------------------------------------------ */

const stats = [
  { value: services.length, label: "Business areas", text: "All registered with the RDB." },
  {
    value: services.reduce((n, s) => n + s.items.length, 0),
    label: "Services",
    text: "Across our business areas.",
  },
  { value: processSteps.length, label: "Delivery stages", text: "From requirements to support." },
  { value: targetMarkets.length, label: "Client segments", text: "From startups to government." },
];

export function StatsBand() {
  return (
    <section aria-label="Company at a glance" className="bg-brand-700">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-7 px-6 py-9 lg:grid-cols-4 lg:py-11">
        {stats.map((s) => (
          <li key={s.label}>
            <p className="font-display text-4xl leading-none font-extrabold text-leaf-300 lg:text-5xl">{s.value}</p>
            <p className="mt-3 font-semibold text-white">{s.label}</p>
            <p className="mt-0.5 text-sm text-white/90">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
