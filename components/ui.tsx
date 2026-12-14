import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { targetMarkets } from "@/lib/site";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto max-w-7xl px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <p className={`text-xs font-bold tracking-[0.14em] uppercase ${tone === "dark" ? "text-leaf-300" : "text-brand-600"}`}>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={`${eyebrow ? "mt-3" : ""} font-display text-3xl leading-tight font-bold text-balance sm:text-4xl ${
          tone === "dark" ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 text-lg leading-relaxed text-pretty ${
            tone === "dark" ? "text-white/90" : "text-muted"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  label,
}: {
  href: string;
  /** Accessible name, when the visible text alone is ambiguous. */
  label?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent" | "ghost-dark";
}) {
  const styles = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-sm",
    secondary: "bg-white text-navy-900 ring-1 ring-line hover:ring-brand-500 hover:text-brand-600",
    accent: "bg-leaf-300 text-navy-950 hover:bg-white",
    "ghost-dark": "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/15",
  }[variant];
  return (
    <Link
      href={href}
      aria-label={label}
      className={`inline-flex items-center justify-center gap-2 min-h-11 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${styles}`}
    >
      {children}
      <Icon name="arrowRight" className="h-4 w-4" />
    </Link>
  );
}

export function IconBadge({
  name,
  tone = "brand",
  size = "md",
}: {
  name: IconName;
  tone?: "brand" | "leaf" | "navy";
  size?: "sm" | "md";
}) {
  const tones = {
    brand: "bg-brand-50 text-brand-600",
    leaf: "bg-leaf-50 text-leaf-600",
    navy: "bg-navy-900 text-white",
  }[tone];
  const sizes = size === "sm" ? "h-10 w-10 rounded-lg" : "h-12 w-12 rounded-xl";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${sizes} ${tones}`}>
      <Icon name={name} className={size === "sm" ? "h-5 w-5" : "h-6 w-6"} />
    </span>
  );
}

/**
 * Photo cut on the logo's slant, with the mark's circuit trace running along
 * the edge. Sits beside hero copy on desktop.
 */
export function SlantPhoto({
  image,
  className = "",
  position = "object-center",
}: {
  image: { src: StaticImageData; alt: string };
  className?: string;
  position?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="clip-slant absolute inset-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 1024px) 55vw, 100vw"
          className={`object-cover ${position}`}
        />
      </div>
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute bottom-0 left-0 hidden h-full w-auto max-w-none lg:block"
        aria-hidden="true"
      >
        <path pathLength="1" className="trace" d="M36 400v-62l38-34v-46" stroke="white" strokeWidth="5" strokeLinejoin="round" />
        <path pathLength="1" className="trace" d="M80 400v-28l34-30h58" stroke="white" strokeWidth="5" strokeLinejoin="round" />
        {[
          [74, 248],
          [182, 342],
        ].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="10" fill="#1a7fe8" stroke="white" strokeWidth="6" />
        ))}
      </svg>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  crumb,
  image,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro: ReactNode;
  crumb: string;
  image?: { src: StaticImageData; alt: string };
}) {
  return (
    <section className="relative overflow-hidden bg-brand-700">
      {image && <SlantPhoto image={image} className="absolute inset-y-0 right-0 hidden w-[44%] lg:block" />}
      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div className="lg:max-w-[54%]">
          <nav aria-label="Breadcrumb" className="text-sm text-white/85">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="underline-offset-4 hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                {crumb}
              </li>
            </ol>
          </nav>
          {eyebrow && (
            <div className="mt-8">
              <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            </div>
          )}
          <h1
            className={`${eyebrow ? "mt-3" : "mt-8"} font-display text-3xl leading-[1.12] font-bold text-balance text-white sm:text-4xl xl:text-5xl`}
          >
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-white/90 sm:text-lg">{intro}</p>
        </div>
      </Container>
    </section>
  );
}

/** Client segments as a ruled list. Shared by the home and approach pages. */
export function MarketList() {
  return (
    <ul className="grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
      {targetMarkets.map((m) => (
        <li key={m.title} className="flex items-center gap-4 border-b border-line py-4 sm:py-5">
          <Icon name={m.icon} className="h-5 w-5 shrink-0 text-brand-600" />
          <span className="text-sm font-medium text-navy-900 sm:text-base">{m.title}</span>
        </li>
      ))}
    </ul>
  );
}

export function CtaBanner({
  title = "Ready to solve your next technology challenge?",
  text = "Tell us about your objectives. We will work with you to design a practical, reliable and scalable solution.",
  secondary = { href: "/services", label: "Explore Services" },
}: {
  title?: string;
  text?: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-700 px-6 py-10 sm:px-14 sm:py-14">
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-balance text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-lg text-white/90">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="accent">Contact Us</ButtonLink>
              <ButtonLink href={secondary.href} variant="ghost-dark">
                {secondary.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ContactStrip({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-8 rounded-3xl border border-line bg-paper p-6 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-balance text-navy-900 sm:text-3xl">
              Ready to solve your next technology challenge?
            </h2>
            <p className="mt-3 text-muted">
              Tell us about your objectives and we will design a practical,
              reliable and scalable solution with you.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="/contact">Contact Us</ButtonLink>
            <a
              href={phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy-900 ring-1 ring-line transition-colors hover:text-brand-600 hover:ring-brand-500"
            >
              <Icon name="phone" className="h-4 w-4 text-leaf-600" />
              {phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
