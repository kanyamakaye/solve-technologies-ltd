// Company facts, navigation and the copy shared by several pages.
//
// Confirm before launch (enhance.md, section 1): legal name, registration
// date, a company-domain email address, the official street address form,
// the logo as SVG, hosting readiness, the domain and the form inbox.

import type { IconName } from "@/components/icons";
import { services } from "@/content/services";
import { routes, serviceHref } from "@/lib/routes";

export const company = {
  name: "Solve Technologies Ltd",
  shortName: "Solve Technologies",
  tagline: "Innovating today. Solving tomorrow.",
  description:
    "Solve Technologies builds software, databases and IT systems for organisations in Rwanda.",
  phone: "+250 781 093 413",
  phoneHref: "tel:+250781093413",
  // Replace with an address on the company domain before launch.
  email: "ihabwicyubahiroasaph@gmail.com",
  address: ["KG Ave 234, Kibiraro I", "Nyarutarama, Remera, Gasabo", "Kigali, Rwanda"],
  street: "KG Ave 234, Kibiraro I, Nyarutarama, Remera",
  locality: "Kigali",
  country: "RW",
  ceo: {
    name: "Asaph Ihabwicyubahiro",
    role: "Chief Executive Officer and Chairperson of the Board",
  },
} as const;

export const navigation = [
  { href: routes.services, label: "Services" },
  { href: routes.howWeWork, label: "How we work" },
  { href: routes.about, label: "About" },
] as const;

type Link = { href: string; label: string; text?: string };
type Menu = Link | { label: string; items: Link[] };

/** Header navigation, modelled on the reference site's dropdown menus. */
export const menus: Menu[] = [
  { href: routes.home, label: "Home" },
  {
    label: "Services",
    items: [
      ...services.map((s) => ({ href: serviceHref(s.slug), label: s.name })),
      { href: routes.services, label: "All services" },
    ],
  },
  { href: routes.howWeWork, label: "How we work" },
  {
    label: "Who we are",
    items: [
      { href: routes.about, label: "About us", text: "Who we are and what we do" },
      { href: `${routes.about}#leadership`, label: "Leadership" },
      { href: `${routes.about}#values`, label: "Our values" },
      { href: `${routes.about}#partner`, label: "Partner with us" },
      { href: `${routes.about}#registration`, label: "Company registration" },
    ],
  },
  { href: routes.contact, label: "Contact us" },
];

export const footerLinks = [
  { href: routes.home, label: "Home" },
  ...navigation,
  { href: routes.contact, label: "Contact" },
  { href: routes.privacy, label: "Privacy notice" },
] as const;

export const registration = [
  { label: "Legal name", value: company.name },
  { label: "Legal structure", value: "Private company limited by shares" },
  { label: "Registered with", value: "Rwanda Development Board (RDB)" },
  { label: "Registration date", value: "4 December 2026" },
  { label: "Company code / TIN", value: "157487532" },
  { label: "Registered office", value: company.address.join(", ") },
  { label: "Financial year", value: "1 January to 31 December" },
] as const;

/** Client types, from the company profile's target markets. */
export const audiences: { name: string; icon: IconName }[] = [
  { name: "Government institutions and public-sector organisations", icon: "landmark" },
  { name: "Private companies and corporate organisations", icon: "building" },
  { name: "Small and medium-sized enterprises (SMEs)", icon: "store" },
  { name: "Financial and business service organisations", icon: "chart" },
  { name: "Schools, colleges and other educational institutions", icon: "graduation" },
  { name: "Non-governmental organisations (NGOs)", icon: "heart" },
  { name: "Development organisations", icon: "globe" },
  { name: "Startups and entrepreneurs", icon: "rocket" },
];

export const contactBand = {
  title: "Have a problem in mind?",
  text: "Describe it in a few sentences and we will reply by email.",
  action: "Contact us",
} as const;
