"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, navigation } from "@/content/company";
import { routes } from "@/lib/routes";
import { buttonClass } from "@/components/ui";
import logo from "@/public/logo-header.png";

const trim = (path: string) => path.replace(/\/+$/, "") || "/";

export function SiteHeader() {
  const pathname = trim(usePathname());
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and returns focus to the button.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => {
    const target = trim(href);
    return pathname === target || pathname.startsWith(`${target}/`);
  };
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto box-content flex max-w-page flex-wrap items-center justify-between gap-x-8 px-gutter">
        <Link href="/" className="flex min-h-16 items-center" onClick={close}>
          <Image src={logo} alt={company.shortName} priority className="h-8 w-auto" />
        </Link>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
          className="js-only min-h-12 rounded-control border border-control px-4 font-semibold text-ink hover:border-pine md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="site-menu"
          aria-label="Main"
          data-menu={open ? "open" : "closed"}
          className="w-full pb-4 md:w-auto md:pb-0"
        >
          <ul className="flex flex-col md:flex-row md:items-center md:gap-8">
            {navigation.map((item) => {
              const current = isCurrent(item.href);
              return (
                <li key={item.href} className="border-t border-line md:border-0">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current ? "page" : undefined}
                    className={`flex min-h-12 items-center font-semibold underline-offset-8 hover:text-leaf hover:underline md:min-h-16 ${
                      current ? "text-pine underline decoration-[3px]" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="border-t border-line pt-4 md:border-0 md:pt-0">
              <Link
                href={routes.contact}
                onClick={close}
                aria-current={isCurrent(routes.contact) ? "page" : undefined}
                className={`${buttonClass.light} w-full md:w-auto ${
                  isCurrent(routes.contact) ? "underline decoration-2 underline-offset-4" : ""
                }`}
              >
                Contact us
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
