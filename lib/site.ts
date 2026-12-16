// Company details, navigation and page copy. Pages read from here so the
// wording lives in one place and can be translated later (/rw/, /fr/).
//
// Confirm before launch (enhance.md, section 1): legal name, registration
// date, a company-domain email address, the official street address form,
// the logo as SVG, hosting readiness, the domain and the form inbox.

/** Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL once the domain is live. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Where the contact form posts. Set NEXT_PUBLIC_FORM_ENDPOINT to a form service
 * or server function that emails the company inbox. It is visible in the
 * browser, so never put a password or secret key in it. Until it is set,
 * the form always shows its "not sent" message.
 */
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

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
  ceo: "Asaph Ihabwicyubahiro",
} as const;

export const navigation = [
  { href: "/services/", label: "Services" },
  { href: "/how-we-work/", label: "How we work" },
  { href: "/about/", label: "About" },
] as const;

export const contactHref = "/contact/";

export const stages = [
  { name: "Understand the need", text: "We discuss your objectives, daily operations and the results you expect." },
  { name: "Plan the solution", text: "We define the requirements, choose the technology and set out the design." },
  { name: "Build and customise", text: "We develop, configure and connect the solution to the agreed requirements." },
  { name: "Test", text: "We check that it works, look for problems and compare it with the requirements." },
  { name: "Launch", text: "We deploy the solution in your working environment." },
  { name: "Improve", text: "We maintain and adapt it as your needs change." },
] as const;

export const values = [
  { name: "Innovation", text: "We look for better ways to solve business and technical problems." },
  { name: "Integrity", text: "We are honest, transparent and accountable." },
  { name: "Customer focus", text: "We learn what you need before we propose a solution." },
  { name: "Quality", text: "We hold design, development and delivery to a high standard." },
  { name: "Collaboration", text: "We share knowledge and work closely with clients and partners." },
  { name: "Continuous learning", text: "We keep our skills current as technology changes." },
] as const;

export const registration = [
  { label: "Legal name", value: company.name },
  { label: "Legal structure", value: "Private company limited by shares" },
  { label: "Registered with", value: "Rwanda Development Board (RDB)" },
  { label: "Registration date", value: "4 December 2026" },
  { label: "Company code / TIN", value: "157487532" },
  { label: "Registered office", value: company.address.join(", ") },
] as const;

export const contactBand = {
  title: "Have a problem in mind?",
  text: "Describe it in a few sentences and we will reply by email.",
  action: "Contact us",
} as const;
