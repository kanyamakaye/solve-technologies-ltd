// All service copy. The homepage picker, service list, service pages and the
// contact form's topic list all read from here.

export interface Service {
  slug: string;
  name: string;
  summary: string;
  includes: string[];
  /** Shown in the homepage problem picker. */
  problem?: string;
  answer?: string;
}

export const services: Service[] = [
  {
    slug: "custom-software",
    name: "Custom software",
    summary: "Applications designed around how your organisation works.",
    includes: [
      "Business management systems",
      "Operational and administrative systems",
      "Workflow automation",
      "Changes to software you already use",
      "Maintenance and technical improvements",
    ],
    problem: "Our work still runs on paper and spreadsheets",
    answer:
      "We build software around the way your team works, so records, approvals and reports sit in one place.",
  },
  {
    slug: "systems-integration",
    name: "Systems design and integration",
    summary: "Hardware, software and networks planned to work together.",
    includes: [
      "Organisational systems analysis",
      "IT planning and architecture",
      "Hardware and software integration",
      "Technical requirements analysis",
    ],
    problem: "Our systems don't share information",
    answer:
      "We study the systems you have, then design how hardware, software and networks should work together.",
  },
  {
    slug: "data-management",
    name: "Data management",
    summary: "Databases and processing that keep information consistent.",
    includes: [
      "Data processing and transformation",
      "Database development and management",
      "Data organisation and structuring",
      "Information processing systems",
    ],
    problem: "We can't find or trust our data",
    answer:
      "We organise, clean and structure your data, then build the database that keeps it consistent.",
  },
  {
    slug: "web-apps-databases",
    name: "Websites, apps and databases",
    summary: "Public websites and web applications, from design to launch.",
    includes: [
      "Website design and development",
      "Web application development",
      "Database design and development",
      "Digital platform development",
    ],
    problem: "We need a website or web application",
    answer:
      "We design and develop websites and web applications, including the database behind them.",
  },
  {
    slug: "hosting-infrastructure",
    name: "Hosting and infrastructure",
    summary: "Infrastructure to deploy, host and run your systems.",
    includes: [
      "Application deployment support",
      "Database hosting infrastructure",
      "Infrastructure planning and configuration",
      "Infrastructure integration",
    ],
    problem: "Our software needs a reliable place to run",
    answer:
      "We plan and configure the infrastructure your applications and databases need, and support deployment.",
  },
  {
    slug: "research-development",
    name: "Research and development",
    summary: "Testing new technology against practical problems.",
    includes: [
      "Research into emerging technologies",
      "Technology experiments and prototypes",
      "Improvement of existing solutions",
    ],
  },
  {
    slug: "software-supply",
    name: "Software supply",
    summary: "Wholesale and distribution of business software.",
    includes: [
      "Wholesale supply of software",
      "Business and productivity software",
      "Software licensing arrangements",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const serviceHref = (slug: string) => `/services/${slug}/`;
export const enquireHref = (topic: string) => `/contact/?topic=${topic}`;

/** Contact form topics: the seven services, then two general options. */
export const topics = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Something else" },
];
