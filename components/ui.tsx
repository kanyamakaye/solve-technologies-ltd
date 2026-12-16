import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Content stops at 1200 px; the side margins grow from 20 to 40 px. */
export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto box-content max-w-page px-gutter ${className}`}>{children}</div>;
}

const tones = {
  white: "bg-white",
  mist: "bg-mist",
  pine: "on-pine bg-pine text-white",
} as const;

export function Section({
  tone = "white",
  className = "",
  children,
  ...props
}: { tone?: keyof typeof tones; className?: string; children: ReactNode } & Omit<
  ComponentProps<"section">,
  "className" | "children"
>) {
  return (
    <section className={`py-section ${tones[tone]} ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

/** Filled button: leaf on light backgrounds, marigold on pine. Use one per section. */
export const buttonClass = {
  light:
    "inline-flex min-h-12 items-center justify-center rounded-control bg-leaf px-6 py-2 text-center font-semibold text-white transition-colors hover:bg-pine",
  pine:
    "inline-flex min-h-12 items-center justify-center rounded-control bg-marigold px-6 py-2 text-center font-semibold text-pine transition-colors hover:bg-white",
} as const;

export function ButtonLink({
  href,
  on = "light",
  className = "",
  children,
  ...props
}: { href: string; on?: keyof typeof buttonClass; className?: string; children: ReactNode } & Omit<
  ComponentProps<typeof Link>,
  "href" | "className" | "children"
>) {
  return (
    <Link href={href} className={`${buttonClass[on]} ${className}`} {...props}>
      {children}
    </Link>
  );
}

/** A second action is a plain link, never a second button. */
export const linkClass = {
  light: "font-semibold text-leaf underline decoration-1 underline-offset-4 hover:text-pine hover:decoration-2",
  pine: "font-semibold text-white underline decoration-1 underline-offset-4 hover:decoration-2",
} as const;

export function TextLink({
  href,
  on = "light",
  children,
}: {
  href: string;
  on?: keyof typeof linkClass;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={linkClass[on]}>
      {children}
    </Link>
  );
}

/** Page heading and lead paragraph for every page except Home. */
export function PageIntro({ title, lead }: { title: string; lead?: ReactNode }) {
  return (
    <Container className="pt-section">
      <h1 className="max-w-[20ch] text-h1 text-ink">{title}</h1>
      {lead && <p className="mt-6 max-w-measure text-lead text-muted">{lead}</p>}
    </Container>
  );
}
