import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

const tones = {
  white: "bg-white",
  paper: "bg-paper",
  space: "bg-space on-dark text-white",
} as const;
export type Tone = keyof typeof tones;

export function Section({
  tone = "white",
  className = "",
  children,
  ...props
}: { tone?: Tone; className?: string; children: ReactNode } & Omit<
  ComponentProps<"section">,
  "className" | "children"
>) {
  return (
    <section className={`py-20 sm:py-24 ${tones[tone]} ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

/** Gradient accent for a word or two inside a heading. */
export function Accent({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={dark ? "text-gradient" : "text-gradient-dark"}>{children}</span>;
}

/** Small rounded label above a heading. */
export function Pill({
  children,
  dark = false,
  icon,
}: {
  children: ReactNode;
  dark?: boolean;
  icon?: IconName;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold ${
        dark ? "bg-white/10 text-cyan-200 ring-1 ring-white/15" : "bg-brand-50 text-brand-700 ring-1 ring-brand-100"
      }`}
    >
      {icon && <Icon name={icon} className="h-4 w-4" />}
      {children}
    </span>
  );
}

/** Pill, heading and lead. Centred by default, as on the reference site. */
export function SectionHeader({
  id,
  eyebrow,
  title,
  lead,
  dark = false,
  align = "center",
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  align?: "center" | "left";
}) {
  const centred = align === "center";
  return (
    <div className={centred ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow && <Pill dark={dark}>{eyebrow}</Pill>}
      <h2
        id={id}
        className={`${eyebrow ? "mt-5" : ""} text-3xl font-extrabold tracking-tight sm:text-4xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-slate-300" : "text-muted"}`}>{lead}</p>
      )}
    </div>
  );
}

const buttons = {
  primary: "bg-brand-600 text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700",
  light: "bg-white text-navy-900 hover:bg-brand-50",
  outlineDark: "text-white ring-2 ring-white/50 hover:bg-white/10 hover:ring-white",
  outlineLight: "bg-white text-ink ring-1 ring-line hover:text-brand-700 hover:ring-brand-400",
} as const;
export type ButtonVariant = keyof typeof buttons;

export const buttonClass = (variant: ButtonVariant = "primary") =>
  `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-2.5 text-center font-bold transition-colors ${buttons[variant]}`;

export function ButtonLink({
  href,
  variant = "primary",
  icon = "arrowRight",
  className = "",
  children,
  ...props
}: {
  href: string;
  variant?: ButtonVariant;
  icon?: IconName | null;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link href={href} className={`${buttonClass(variant)} ${className}`} {...props}>
      {children}
      {icon && <Icon name={icon} className="h-4 w-4" />}
    </Link>
  );
}

export function TextLink({
  href,
  dark = false,
  children,
}: {
  href: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 font-bold underline-offset-4 hover:underline ${
        dark ? "text-cyan-200" : "text-brand-700"
      }`}
    >
      {children}
      <Icon name="arrowRight" className="h-4 w-4" />
    </Link>
  );
}

const tileColours = [
  "from-brand-500 to-cyan-500",
  "from-leaf-500 to-emerald-600",
  "from-indigo-500 to-brand-600",
] as const;

/** Rounded gradient square holding an icon. */
export function IconTile({ name, index = 0, size = "md" }: { name: IconName; index?: number; size?: "md" | "lg" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-md ${
        tileColours[index % tileColours.length]
      } ${size === "lg" ? "h-14 w-14" : "h-12 w-12"}`}
    >
      <Icon name={name} className={size === "lg" ? "h-7 w-7" : "h-6 w-6"} />
    </span>
  );
}

/** Dark banner at the top of every page except Home. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-space on-dark pt-16 pb-24 text-white sm:pt-20 sm:pb-28">
      <Container className="text-center">
        <Pill dark icon="spark">
          {eyebrow}
        </Pill>
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {lead && <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">{lead}</p>}
        {children && <div className="mt-10 flex flex-wrap justify-center gap-4">{children}</div>}
      </Container>
      <Wave />
    </section>
  );
}

/** Curved lower edge, as on the reference site's section transitions. */
export function Wave({ fill = "fill-white" }: { fill?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 -bottom-px h-8 w-full sm:h-12 ${fill}`}
    >
      <path d="M0 48h1440V20C1200 0 960 0 720 14S240 34 0 12z" />
    </svg>
  );
}
