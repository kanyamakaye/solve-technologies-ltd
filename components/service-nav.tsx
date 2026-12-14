"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/site";

/** Sticky index for the services page; highlights the section being read. */
export function ServiceNav() {
  const [active, setActive] = useState(services[0].slug);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Current section: the last one whose top has passed the upper third.
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = services[0].slug;
      for (const s of services) {
        const el = document.getElementById(s.slug);
        if (el && el.getBoundingClientRect().top <= line) current = s.slug;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Keep the current item visible when the list scrolls sideways on phones.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (list && item) {
      list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.clientWidth) / 2 });
    }
  }, [active]);

  return (
    <nav
      aria-label="Services on this page"
      className="sticky top-18 z-40 border-b border-line bg-white"
    >
      <ul
        ref={listRef}
        className="relative mx-auto flex max-w-7xl [scrollbar-width:none] gap-6 overflow-x-auto px-6 xl:justify-between"
      >
        {services.map((s) => (
          <li key={s.slug} className="shrink-0">
            <a
              href={`#${s.slug}`}
              aria-current={active === s.slug ? "true" : undefined}
              className={`flex min-h-12 items-center border-b-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:-outline-offset-2 ${
                active === s.slug
                  ? "border-leaf-500 text-brand-600"
                  : "border-transparent text-muted hover:text-navy-900"
              }`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
