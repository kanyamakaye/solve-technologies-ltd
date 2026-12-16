"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { Icon } from "@/components/icons";
import { buttonClass } from "@/components/ui";
import { company, menus } from "@/content/company";
import { routes } from "@/lib/routes";
import logo from "@/public/logo-header.png";

type MenuItem = { href: string; label: string; text?: string };

const trim = (path: string) => path.replace(/\/+$/, "") || "/";
const isCurrent = (pathname: string, href: string) => {
  const target = trim(href.split("#")[0]);
  return target === "/" ? pathname === "/" : pathname === target || pathname.startsWith(`${target}/`);
};

const linkClass = (active: boolean) =>
  `flex min-h-11 items-center gap-1.5 rounded-lg px-3.5 font-semibold whitespace-nowrap transition-colors ${
    active ? "text-brand-700" : "text-ink hover:text-brand-700"
  }`;

/** Dropdown that opens on hover, click or keyboard and closes on Escape or blur. */
function NavMenu({ label, items, active }: { label: string; items: readonly MenuItem[]; active: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const isMouse = (e: PointerEvent) => e.pointerType === "mouse";

  return (
    <li
      className="relative"
      onPointerEnter={(e) => isMouse(e) && setOpen(true)}
      onPointerLeave={(e) => isMouse(e) && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          // A mouse has already opened it by hovering, so a click keeps it open.
          const { pointerType } = e.nativeEvent as unknown as { pointerType?: string };
          setOpen((v) => pointerType === "mouse" || !v);
        }}
        className={linkClass(active)}
      >
        {label}
        <Icon name="chevronDown" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div id={id} hidden={!open} className="absolute top-full left-0 z-50 pt-3">
        <ul className="w-80 rounded-2xl border border-line bg-white p-2 shadow-2xl shadow-navy-900/10">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 transition-colors hover:bg-brand-50"
              >
                <span className="block font-bold text-ink">{item.label}</span>
                {item.text && <span className="mt-0.5 block text-sm text-muted">{item.text}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function SiteHeader() {
  const pathname = trim(usePathname());
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // Close the mobile menu when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Escape closes the mobile menu and returns focus to its button.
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

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-6 px-5 sm:px-8">
        <Link href={routes.home} className="flex min-h-18 items-center">
          <Image src={logo} alt={company.shortName} priority className="h-10 w-auto" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {menus.map((m) =>
              "items" in m ? (
                <NavMenu
                  key={m.label}
                  label={m.label}
                  items={m.items}
                  active={m.items.some((i) => isCurrent(pathname, i.href))}
                />
              ) : (
                <li key={m.href}>
                  <Link
                    href={m.href}
                    aria-current={isCurrent(pathname, m.href) ? "page" : undefined}
                    className={linkClass(isCurrent(pathname, m.href))}
                  >
                    {m.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <Link href={routes.contact} className={buttonClass("primary")}>
            Get started
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="js-only inline-flex h-12 w-12 items-center justify-center rounded-xl text-ink ring-1 ring-line hover:text-brand-700 lg:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Menu"}</span>
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>

        {/* Mobile navigation: always visible without JavaScript. */}
        <nav
          id="mobile-menu"
          aria-label="Main"
          data-menu={open ? "open" : "closed"}
          className="w-full border-t border-line pt-2 pb-6 lg:hidden"
        >
          <ul>
            {menus.map((m) =>
              "items" in m ? (
                <li key={m.label} className="border-b border-line py-3">
                  <p className="px-1 text-sm font-bold text-muted">{m.label}</p>
                  <ul className="mt-1 grid sm:grid-cols-2">
                    {m.items.map((i) => (
                      <li key={i.href}>
                        <Link
                          href={i.href}
                          onClick={() => setOpen(false)}
                          aria-current={trim(i.href) === pathname ? "page" : undefined}
                          className="flex min-h-11 items-center px-1 font-semibold text-ink hover:text-brand-700 aria-[current=page]:text-brand-700"
                        >
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={m.href} className="border-b border-line">
                  <Link
                    href={m.href}
                    onClick={() => setOpen(false)}
                    aria-current={isCurrent(pathname, m.href) ? "page" : undefined}
                    className="flex min-h-12 items-center px-1 font-bold text-ink hover:text-brand-700 aria-[current=page]:text-brand-700"
                  >
                    {m.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <Link href={routes.contact} onClick={() => setOpen(false)} className={`${buttonClass("primary")} mt-6 w-full`}>
            Get started
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
