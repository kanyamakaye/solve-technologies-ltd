import type { IconName } from "@/components/icons";

// About page copy, rewritten from the company profile in plain language.

export const about = {
  title: "About Solve Technologies",
  lead: "Solve Technologies is a private technology company registered in Rwanda. We design, build and adapt technology that solves practical problems for organisations.",
  overview: [
    "We work across seven registered areas: custom software, systems design and integration, data management, websites and web applications, hosting and infrastructure, research and development, and software supply.",
    "Every project starts with the organisation's own requirements. We translate them into solutions that are practical, reliable and able to grow, rather than asking clients to change how they work to fit a generic product.",
  ],
  vision: "To become a leading and trusted technology company in Rwanda and beyond.",
  mission:
    "To design, develop, customise and deliver technology that solves real problems, improves how organisations perform and supports lasting digital transformation.",
} as const;

/** Sections linked from the "On this page" list, in page order. */
export const aboutSections = [
  { id: "purpose", label: "Vision and mission" },
  { id: "leadership", label: "Leadership" },
  { id: "values", label: "What we value" },
  { id: "difference", label: "How we work differently" },
  { id: "clients", label: "Who we work with" },
  { id: "priorities", label: "Our priorities" },
  { id: "responsibility", label: "Governance and responsibility" },
  { id: "partner", label: "Partner with us" },
  { id: "registration", label: "Company registration" },
] as const;

export const values: { name: string; icon: IconName; text: string }[] = [
  { name: "Innovation", icon: "spark", text: "We look for better ways to solve business and technical problems." },
  { name: "Integrity", icon: "shield", text: "We are honest, transparent and accountable." },
  { name: "Customer focus", icon: "target", text: "We learn what you need before we propose a solution." },
  { name: "Quality", icon: "award", text: "We hold design, development and delivery to a high standard." },
  { name: "Collaboration", icon: "users", text: "We share knowledge and work closely with clients and partners." },
  { name: "Continuous learning", icon: "book", text: "We keep our skills current as technology changes." },
];

export const differences: { name: string; icon: IconName; text: string }[] = [
  {
    name: "One partner across the system",
    icon: "layers",
    text: "Software, databases, integration, data processing and infrastructure sit with one team, so the parts of a solution are planned to work together.",
  },
  {
    name: "Built for your requirements",
    icon: "settings",
    text: "We start from how your organisation works and build what it needs, instead of relying only on generic products.",
  },
  {
    name: "Tied to business goals",
    icon: "briefcase",
    text: "Each technical decision is checked against the objective it serves, such as saving staff time, reducing errors or improving a service.",
  },
  {
    name: "Clear communication",
    icon: "users",
    text: "You know what stage a project is in, what has been agreed and what comes next.",
  },
  {
    name: "Room to improve",
    icon: "refresh",
    text: "Research and continuous improvement are part of the business, so solutions can be adapted as needs and technology change.",
  },
];

export const priorities = [
  "Deliver software that solves real business and institutional problems",
  "Grow our software development and customisation capabilities",
  "Provide dependable data processing and database management",
  "Build expertise in integrated computer systems and IT infrastructure",
  "Invest in technology research and development",
  "Form partnerships with businesses, institutions and technology organisations",
  "Grow in Rwanda's technology sector, then in regional and international markets",
  "Encourage the adoption of digital tools and efficient information systems",
  "Build long-term relationships based on professionalism, trust and quality",
] as const;

export const governance = {
  text: [
    "Solve Technologies is a private company limited by shares under the laws governing companies in Rwanda. The Chief Executive Officer also serves as Chairperson of the Board.",
    "Management sets the company's direction, oversees operations and makes sure the company pursues its objectives responsibly.",
  ],
  commitments: [
    "Transparency and accountability in how we work",
    "Compliance with Rwandan law and regulation",
    "Confidential handling of client data",
    "Responsible information management",
    "Awareness of cybersecurity risks",
    "Efficient use of resources",
  ],
} as const;

export const partnership = {
  text: "We welcome partnerships that let us share knowledge, open new opportunities and build better solutions together.",
  types: [
    "Technology companies and software developers",
    "Government and public institutions",
    "Private-sector organisations",
    "International technology providers",
    "Research and innovation institutions",
    "Educational and training institutions",
    "Business development organisations",
    "Development partners and investors",
  ],
} as const;
