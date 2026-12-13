import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";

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
    <p
      className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase ${
        tone === "dark" ? "text-leaf-500" : "text-brand-600"
      }`}
    >
      <span className="h-0.5 w-6 rounded-full bg-leaf-500" aria-hidden="true" />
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
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-4 font-display text-3xl leading-tight font-bold text-balance sm:text-4xl ${
          tone === "dark" ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 text-lg leading-relaxed text-pretty ${
            tone === "dark" ? "text-white/75" : "text-muted"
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
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost-dark";
}) {
  const styles = {
    primary: "bg-brand-500 text-white hover:bg-brand-600 shadow-sm",
    secondary: "bg-white text-navy-900 ring-1 ring-line hover:ring-brand-500 hover:text-brand-600",
    "ghost-dark": "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/15",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${styles}`}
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

export function PageHero({
  eyebrow,
  title,
  intro,
  crumb,
  image,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  crumb: string;
  image?: { src: StaticImageData; alt: string };
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      {image && (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-linear-to-r from-navy-950 via-navy-900/90 to-navy-900/55"
            aria-hidden="true"
          />
        </>
      )}
      <div className="absolute inset-0 bg-grid" aria-hidden="true" />
      <div
        className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-leaf-500/20 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative py-20 sm:py-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/60">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              {crumb}
            </li>
          </ol>
        </nav>
        <Eyebrow tone="dark">{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight font-bold text-balance text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-white/75">
          {intro}
        </p>
      </Container>
    </section>
  );
}

export function CtaBanner({
  title = "Ready to solve your next technology challenge?",
  text = "Tell us about your objectives. We will work with you to design a practical, reliable and scalable solution.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-navy-900 via-navy-800 to-brand-700 px-8 py-14 sm:px-14">
          <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-balance text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-lg text-white/75">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact">Contact Us</ButtonLink>
              <ButtonLink href="/services" variant="ghost-dark">
                Explore Services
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
    <section className="py-20">
      <Container>
        <div className="flex flex-col gap-8 rounded-3xl border border-line bg-paper p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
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
