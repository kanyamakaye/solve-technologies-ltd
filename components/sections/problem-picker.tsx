"use client";

import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { CheckList } from "@/components/sections/feature-grid";
import { buttonClass } from "@/components/ui";
import { services } from "@/content/services";
import { serviceHref } from "@/lib/routes";

const items = services.filter((s) => s.problem && s.answer);
const noop = () => () => {};

/**
 * Problem picker. The server HTML lists every answer, so it works without
 * JavaScript; once hydrated it becomes tabs with arrow-key navigation.
 * It never changes by itself.
 */
export function ProblemPicker() {
  const [active, setActive] = useState(0);
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  function select(i: number, focus: boolean) {
    setActive(i);
    if (focus) tabs.current[i]?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = items.length - 1;
    const next = { ArrowDown: active === last ? 0 : active + 1, ArrowUp: active === 0 ? last : active - 1, Home: 0, End: last }[
      e.key
    ];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  }

  function onClick(i: number) {
    setActive(i);
    // Below 1024 px the answer sits under the list: bring it into view.
    if (window.matchMedia("(width < 64rem)").matches) {
      requestAnimationFrame(() => panels.current[i]?.scrollIntoView({ block: "start" }));
    }
  }

  return (
    <div className="grid gap-6 rounded-3xl bg-white/5 p-4 text-left ring-1 ring-white/10 backdrop-blur-sm sm:p-6 lg:grid-cols-[5fr_6fr] lg:gap-8">
      <div
        role={hydrated ? "tablist" : undefined}
        aria-orientation={hydrated ? "vertical" : undefined}
        aria-label={hydrated ? "Common problems" : undefined}
        onKeyDown={onKeyDown}
        className="js-only space-y-2"
      >
        {items.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              id={`tab-${s.slug}`}
              role={hydrated ? "tab" : undefined}
              aria-selected={hydrated ? selected : undefined}
              aria-controls={hydrated ? `panel-${s.slug}` : undefined}
              tabIndex={hydrated && !selected ? -1 : 0}
              onClick={() => onClick(i)}
              className={`flex min-h-14 w-full items-center gap-4 rounded-2xl px-4 py-3 text-left transition-colors ${
                selected
                  ? "bg-white font-bold text-navy-950 shadow-lg"
                  : "text-slate-200 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  selected ? "bg-linear-to-br from-brand-500 to-cyan-500 text-white" : "bg-white/10 text-cyan-200"
                }`}
              >
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              {s.problem}
              {selected && <Icon name="arrowRight" className="ml-auto hidden h-5 w-5 text-brand-600 lg:block" />}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-linear-to-br from-white/10 to-white/5 p-6 ring-1 ring-white/15 sm:p-8">
        {items.map((s, i) => (
          <div
            key={s.slug}
            ref={(el) => {
              panels.current[i] = el;
            }}
            id={`panel-${s.slug}`}
            role={hydrated ? "tabpanel" : undefined}
            aria-labelledby={hydrated ? `tab-${s.slug}` : undefined}
            data-active={i === active ? "" : undefined}
            className="picker-panel scroll-mt-28 border-t border-white/10 py-6 first:border-t-0 first:pt-0 [.js_&]:border-0 [.js_&]:py-0"
          >
            {/* Without JavaScript the problem is shown above its answer. */}
            <p className="mb-2 text-sm text-cyan-200 [.js_&]:hidden">{s.problem}</p>
            <p className="text-sm font-bold tracking-wide text-leaf-400 uppercase [html:not(.js)_&]:hidden">
              The service for this
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">{s.name}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">{s.answer}</p>
            <CheckList items={s.includes.slice(0, 3)} dark className="mt-6" />
            <Link href={serviceHref(s.slug)} className={`${buttonClass("light")} mt-8`}>
              See {s.name.toLowerCase()}
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
