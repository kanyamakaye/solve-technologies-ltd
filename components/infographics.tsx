import Image from "next/image";
import { Icon, type IconName } from "@/components/icons";
import { processSteps, services } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Capability hub: the seven business areas orbiting the company core. */
/* ------------------------------------------------------------------ */

export function CapabilityHub() {
  const n = services.length;
  const nodes = services.map((s, i) => {
    const angle = (-90 + (i * 360) / n) * (Math.PI / 180);
    return {
      ...s,
      x: 50 + 39 * Math.cos(angle),
      y: 50 + 39 * Math.sin(angle),
    };
  });

  return (
    <figure aria-label="Integrated capability ecosystem">
      {/* Diagram: medium screens and up */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[600px] sm:block">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hub-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#1a7fe8" />
              <stop offset="100%" stopColor="#22a82a" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="39" fill="none" stroke="#d9eaff" strokeWidth="0.4" strokeDasharray="1.2 1.2" />
          <circle cx="50" cy="50" r="27" fill="none" stroke="#d8f2d9" strokeWidth="0.3" />
          {nodes.map((p) => (
            <line
              key={p.slug}
              x1="50"
              y1="50"
              x2={p.x}
              y2={p.y}
              stroke="url(#hub-line)"
              strokeWidth="0.35"
              strokeDasharray="0.8 0.8"
            />
          ))}
          {nodes.map((p) => (
            <circle key={`${p.slug}-dot`} cx={(50 + p.x) / 2} cy={(50 + p.y) / 2} r="0.9" fill="#22a82a" />
          ))}
        </svg>

        <div className="absolute top-1/2 left-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-white shadow-2xl ring-8 shadow-navy-900/15 ring-brand-50">
          <Image src="/mark.png" alt="" width={120} height={120} className="h-[48%] w-[48%] mix-blend-multiply" />
          <p className="mt-1 font-display text-[0.65rem] font-extrabold tracking-wider text-navy-900 md:text-xs">
            SOLVE CORE
          </p>
        </div>

        {nodes.map((p, i) => (
          <div
            key={p.slug}
            className="absolute flex w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <span
              className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg ${
                i % 2 ? "bg-leaf-600" : "bg-brand-600"
              }`}
            >
              <Icon name={p.icon} />
            </span>
            <span className="mt-2 rounded-full bg-white px-2.5 py-1 text-xs leading-tight font-semibold text-navy-900 shadow-sm ring-1 ring-line">
              {p.label}
            </span>
          </div>
        ))}
      </div>

      {/* Compact list: phones */}
      <ul className="grid grid-cols-2 gap-3 sm:hidden">
        {services.map((s, i) => (
          <li key={s.slug} className="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white ${
                i % 2 ? "bg-leaf-600" : "bg-brand-600"
              }`}
            >
              <Icon name={s.icon} className="h-4 w-4" />
            </span>
            <span className="text-xs font-semibold text-navy-900">{s.label}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Lifecycle wheel: six delivery stages as a continuous cycle.         */
/* ------------------------------------------------------------------ */

const wheelColors = ["#1268cc", "#0f55a6", "#0a2350", "#177a1d", "#125f17", "#1268cc"];

export function LifecycleWheel() {
  const n = processSteps.length;
  const r = 38;
  const c = 2 * Math.PI * r;
  const gap = 1.6;
  const seg = c / n - gap;

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <figure aria-label="Six-stage delivery lifecycle" className="relative mx-auto aspect-square w-full max-w-[460px]">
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
        <div className="absolute inset-[27%] flex flex-col items-center justify-center rounded-full bg-white text-center shadow-inner">
          <Icon name="refresh" className="h-7 w-7 text-leaf-500" />
          <p className="mt-2 font-display text-sm leading-tight font-extrabold text-navy-900">
            Continuous
            <br />
            delivery cycle
          </p>
        </div>
      </figure>

      <ol className="divide-y divide-line border-y border-line">
        {processSteps.map((step, i) => (
          <li key={step.title} className="flex gap-4 py-5">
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
/* Value chain: how a client challenge becomes measurable impact.      */
/* ------------------------------------------------------------------ */

const chain: { title: string; text: string; icon: IconName }[] = [
  { title: "Client challenge", text: "Operational, data or growth problem", icon: "target" },
  { title: "Analyze", text: "Requirements & systems analysis", icon: "search" },
  { title: "Design", text: "Architecture & solution planning", icon: "compass" },
  { title: "Build & integrate", text: "Software, data & infrastructure", icon: "code" },
  { title: "Deploy & host", text: "Reliable operating environment", icon: "server" },
];

const impacts = ["Operational efficiency", "Productivity", "Better information management", "Sustainable growth"];

export function ValueChain({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <figure aria-label="How we create value">
      <ol className="grid gap-3 md:grid-cols-5">
        {chain.map((step, i) => (
          <li key={step.title} className="relative">
            <div
              className={`flex h-full items-center gap-4 rounded-2xl p-4 md:flex-col md:gap-0 md:p-5 md:text-center ${
                dark ? "bg-white/5 ring-1 ring-white/10" : "bg-white shadow-sm ring-1 ring-line"
              }`}
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                  i === 0 ? "bg-navy-700 text-white" : "bg-brand-600 text-white"
                }`}
              >
                <Icon name={step.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className={`font-display text-sm font-bold md:mt-3 ${dark ? "text-white" : "text-navy-900"}`}>
                  <span className="mr-1.5 text-brand-500 md:hidden">{i + 1}.</span>
                  {step.title}
                </p>
                <p className={`mt-1 text-xs leading-snug ${dark ? "text-white/60" : "text-muted"}`}>{step.text}</p>
              </div>
            </div>
            {i < chain.length - 1 && (
              <span
                className="absolute top-1/2 -right-3 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-leaf-600 text-white shadow md:flex"
                aria-hidden="true"
              >
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-4 rounded-2xl bg-linear-to-r from-leaf-600 to-leaf-600 p-5 text-white">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <p className="flex items-center gap-2 font-display font-bold whitespace-nowrap">
            <Icon name="chart" className="h-5 w-5" />
            Client impact
          </p>
          <ul className="flex flex-wrap gap-2">
            {impacts.map((i) => (
              <li key={i} className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-medium">
                <Icon name="tick" className="h-3.5 w-3.5" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Process trace: six stages as nodes on one circuit line.             */
/* ------------------------------------------------------------------ */

export function ProcessTrace() {
  return (
    <ol className="grid lg:grid-cols-6 lg:gap-x-6">
      {processSteps.map((step, i) => {
        const last = i === processSteps.length - 1;
        return (
          <li key={step.title} className="relative flex gap-5 pb-7 last:pb-0 lg:block lg:pb-0">
            {!last && (
              <span
                className="absolute top-6 bottom-0 left-[0.6875rem] w-0.5 bg-brand-500/35 lg:top-[0.6875rem] lg:right-[-1.5rem] lg:bottom-auto lg:left-6 lg:h-0.5 lg:w-auto"
                aria-hidden="true"
              />
            )}
            <span
              className={`relative block h-6 w-6 shrink-0 rounded-full border-[5px] bg-white ${
                last ? "border-leaf-600" : "border-brand-600"
              }`}
              aria-hidden="true"
            />
            <div className="lg:mt-5">
              <h3 className="font-display leading-snug font-bold text-navy-900">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.short}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* At a glance: verifiable company facts in one ruled bar.             */
/* ------------------------------------------------------------------ */

const facts = [
  { label: "Registered with", value: "Rwanda Development Board" },
  { label: "Incorporated", value: "December 2026" },
  { label: "Head office", value: "Nyarutarama, Kigali" },
  { label: "Business areas", value: "Seven, all registered" },
];

export function AtAGlance() {
  return (
    <section aria-label="Company facts" className="border-b border-line bg-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-5 px-6 py-7 lg:grid-cols-4 lg:py-8">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-muted">{f.label}</dt>
            <dd className="mt-1 font-display text-sm font-bold text-navy-900 sm:text-lg">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
