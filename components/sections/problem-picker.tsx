"use client";

import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import Link from "next/link";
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
    // Below 960 px the answer sits under the list: bring it into view.
    if (window.matchMedia("(width < 60rem)").matches) {
      requestAnimationFrame(() => panels.current[i]?.scrollIntoView({ block: "start" }));
    }
  }

  return (
    <div className="mt-12 grid lg:grid-cols-[5fr_6fr] lg:gap-16">
      <div
        role={hydrated ? "tablist" : undefined}
        aria-orientation={hydrated ? "vertical" : undefined}
        aria-label={hydrated ? "Common problems" : undefined}
        onKeyDown={onKeyDown}
        className="js-only border-t border-on-pine/30"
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
              className={`relative flex min-h-12 w-full items-center border-b border-l-4 border-b-on-pine/30 py-4 pr-4 pl-4 text-left text-lead transition-colors ${
                selected
                  ? "border-l-marigold font-semibold text-white lg:after:absolute lg:after:top-1/2 lg:after:left-full lg:after:h-[3px] lg:after:w-16 lg:after:-translate-y-1/2 lg:after:bg-marigold"
                  : "border-l-transparent text-on-pine hover:text-white hover:underline hover:underline-offset-4"
              }`}
            >
              {s.problem}
            </button>
          );
        })}
      </div>

      <div className="mt-8 lg:mt-0 lg:border-l-[3px] lg:border-marigold lg:pl-12">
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
            className="scroll-mt-24 border-t border-on-pine/30 py-8 first:border-t-0 first:pt-0 lg:py-0 picker-panel [.js_&]:border-0 [.js_&]:pt-0"
          >
            {/* Without JavaScript the problem is shown above its answer. */}
            <p className="mb-2 text-on-pine [.js_&]:hidden">{s.problem}</p>
            <h2 className="text-h2 text-white">{s.name}</h2>
            <p className="mt-4 max-w-measure text-lead text-on-pine">{s.answer}</p>
            <Link href={serviceHref(s.slug)} className={`${buttonClass.pine} mt-8`}>
              See {s.name.toLowerCase()}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
