"use client";

import Image from "next/image";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { Icon } from "@/components/icons";
import { company, companyPages, navigation, services } from "@/lib/site";

// Thin animated bar under a nav link while its page is loading.
function PendingHint() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-3 -bottom-0.5 h-0.5 overflow-hidden rounded-full transition-opacity ${
        pending ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="block h-full w-1/2 animate-[nav-progress_0.9s_ease-in-out_infinite] rounded-full bg-brand-500" />
    </span>
  );
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

const linkClass = (active: boolean) =>
  `relative flex min-h-11 items-center gap-1.5 rounded-lg px-4 text-[0.95rem] font-medium whitespace-nowrap transition-colors ${
    active ? "bg-brand-50 text-brand-600" : "text-navy-900 hover:text-brand-600"
  }`;

function NavItem({ href, label, pathname }: { href: string; label: string; pathname: string }) {
  const active = isActive(pathname, href);
  return (
    <li>
      <Link href={href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
        {label}
        <PendingHint />
      </Link>
    </li>
  );
}

type MenuItem = { href: string; label: string; text?: string };

const serviceLinks: MenuItem[] = [
  ...services.map((s) => ({ href: `/services#${s.slug}`, label: s.label })),
  { href: "/services", label: "View all services" },
];

/** Dropdown that opens on hover, click or keyboard, and closes on Escape or blur. */
function NavMenu({
  label,
  active,
  items,
  wide = false,
}: {
  label: string;
  active: boolean;
  items: readonly MenuItem[];
  wide?: boolean;
}) {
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
        // With a mouse the menu is already open from hovering, so a click keeps it open.
        onClick={(e) => {
          const { pointerType } = e.nativeEvent as unknown as { pointerType?: string };
          setOpen((v) => pointerType === "mouse" || !v);
        }}
        className={linkClass(active)}
      >
        {label}
        <Icon
          name="chevronDown"
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div id={id} hidden={!open} className="absolute top-full left-0 z-50 pt-2">
        <ul
          className={`grid rounded-xl border border-line bg-white p-2 shadow-xl shadow-navy-900/10 ${
            wide ? "w-[30rem] grid-cols-2" : "w-72"
          }`}
        >
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-2.5 transition-colors hover:bg-brand-50"
              >
                <span className="block text-sm font-semibold text-navy-900">{item.label}</span>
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
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white md:-top-9 transition-shadow ${
        scrolled ? "border-line shadow-sm" : "border-transparent"
      }`}
    >
      {/* Top contact bar */}
      <div className="hidden bg-navy-900 text-xs text-white/80 md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6">
          <p className="flex items-center gap-2 whitespace-nowrap">
            <Icon name="pin" className="h-3.5 w-3.5 text-leaf-500" />
            <span className="lg:hidden">{company.address.city}</span>
            <span className="hidden lg:inline">{company.address.full}</span>
          </p>
          <div className="flex items-center gap-6 whitespace-nowrap">
            <a href={company.phoneHref} className="flex items-center gap-2 hover:text-white">
              <Icon name="phone" className="h-3.5 w-3.5 text-leaf-500" />
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-white">
              <Icon name="mail" className="h-3.5 w-3.5 text-leaf-500" />
              {company.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-6">
        <Link href="/" className="shrink-0" aria-label={`${company.name} home`}>
          <Image
            src="/logo-header.png"
            alt={company.name}
            width={1400}
            height={412}
            priority
            className="h-12 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <NavItem href="/" label="Home" pathname={pathname} />
            <NavMenu
              key={`company-${pathname}`}
              label="Who We Are"
              active={companyPages.some((p) => isActive(pathname, p.href))}
              items={companyPages}
            />
            <NavMenu
              key={`services-${pathname}`}
              label="Services"
              active={isActive(pathname, "/services")}
              items={serviceLinks}
              wide
            />
            <NavItem href="/contact" label="Contact" pathname={pathname} />
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 sm:inline-flex"
          >
            Start a Project
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-navy-900 hover:bg-paper lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="px-6 pt-4 pb-16">
          <ul className="space-y-1">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-lg px-4 py-3 text-base font-medium ${
                      active ? "bg-brand-50 text-brand-600" : "text-navy-900 hover:bg-paper"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 border-t border-line pt-6 text-sm text-muted">
            <a href={company.phoneHref} className="flex min-h-11 items-center gap-3">
              <Icon name="phone" className="h-4 w-4 text-brand-500" />
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex min-h-11 items-center gap-3 break-all">
              <Icon name="mail" className="h-4 w-4 shrink-0 text-brand-500" />
              {company.email}
            </a>
          </div>
          <Link
            href="/contact"
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 font-semibold text-white"
          >
            Start a Project
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
