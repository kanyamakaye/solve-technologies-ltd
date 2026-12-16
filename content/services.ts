// All service copy. The homepage picker, service list, service pages and the
// contact form's topic list all read from here. Change it once and every
// page updates.
//
// The wording expands the company profile; it makes no claims about past
// clients, results or prices. Review the questions and answers before launch.

import type { IconName } from "@/components/icons";

export interface Question {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  name: string;
  icon: IconName;
  /** One line, shown in the service list. */
  summary: string;
  /** Opening paragraph on the service page. */
  intro: string;
  includes: string[];
  /** Signs that this service fits. */
  suitedTo: string[];
  /** What a client receives from a project. */
  deliverables: string[];
  questions: Question[];
  related: string[];
  /** Shown in the homepage problem picker. */
  problem?: string;
  answer?: string;
}

export const services: Service[] = [
  {
    slug: "custom-software",
    icon: "code",
    name: "Custom software",
    summary: "Applications designed around how your organisation works.",
    intro:
      "We design, build and adapt software to fit the way your organisation already works. Instead of changing your processes to suit a generic product, we start from your requirements and build what you need, with room to grow.",
    includes: [
      "Business management systems",
      "Operational and administrative systems",
      "Workflow and approval automation",
      "Web-based and database-driven applications",
      "Changes to software you already use",
      "Maintenance and technical improvements",
    ],
    suitedTo: [
      "Your team tracks work in paper files or shared spreadsheets",
      "Approvals wait on emails, signatures or one person being available",
      "Reports take days of manual counting and checking",
      "Your current software no longer matches how you work",
    ],
    deliverables: [
      "A written list of requirements that you approve",
      "Screens and workflows reviewed with your team before they are built",
      "Tested software installed in your working environment",
      "Handover to the people who will use and manage it",
      "Maintenance and improvements after launch",
    ],
    questions: [
      {
        q: "Can you change software we already use?",
        a: "Yes. Customising and improving existing software is part of this service. We first review what the software does today and what can be changed, then agree the adjustments with you.",
      },
      {
        q: "How do you decide what to build first?",
        a: "We agree priorities with you during planning, so the tasks that cost your team the most time are built and tested first.",
      },
      {
        q: "What happens after launch?",
        a: "We maintain the software and adapt it as your needs change. Continuous improvement is the last stage of every project.",
      },
    ],
    related: ["data-management", "web-apps-databases", "systems-integration"],
    problem: "Our work still runs on paper and spreadsheets",
    answer:
      "We build software around the way your team works, so records, approvals and reports sit in one place.",
  },
  {
    slug: "systems-integration",
    icon: "layers",
    name: "Systems design and integration",
    summary: "Hardware, software and networks planned to work together.",
    intro:
      "We analyse how your organisation's systems work today, then plan how computer hardware, software and communication technology should fit together. The aim is fewer separate tools, less re-entering of data and an architecture you can build on.",
    includes: [
      "Organisational systems analysis",
      "IT planning and architecture",
      "Computer systems design",
      "Hardware and software integration",
      "Systems interoperability",
      "Technical requirements analysis",
    ],
    suitedTo: [
      "Staff type the same information into more than one system",
      "Departments use tools that cannot exchange data",
      "You are planning new systems and want them to fit what you have",
      "You need a clear technical plan before buying or building",
    ],
    deliverables: [
      "A review of your current systems and how information moves between them",
      "A recommended architecture with the reasons behind it",
      "A plan for integration, in an order you can afford and manage",
      "Integration carried out and tested, if you choose to proceed",
    ],
    questions: [
      {
        q: "Do we have to replace our current systems?",
        a: "Not necessarily. We study what you have first and recommend replacing only what cannot be connected or improved.",
      },
      {
        q: "Can you produce a plan without doing the build?",
        a: "Yes. Systems analysis and planning can be a project on its own, giving you a technical plan to act on when you are ready.",
      },
    ],
    related: ["custom-software", "hosting-infrastructure", "data-management"],
    problem: "Our systems don't share information",
    answer:
      "We study the systems you have, then design how hardware, software and networks should work together.",
  },
  {
    slug: "data-management",
    icon: "database",
    name: "Data management",
    summary: "Databases and processing that keep information consistent.",
    intro:
      "We help organisations collect, organise and use their information well. That can mean cleaning and restructuring existing records, designing a database that keeps data consistent, or building the processing that turns raw data into information people can use.",
    includes: [
      "Data processing and transformation",
      "Database development and management",
      "Data organisation and structuring",
      "Information processing systems",
      "Data-driven applications",
      "Support for organisational information management",
    ],
    suitedTo: [
      "The same record exists in several versions and nobody knows which is right",
      "Information is spread across files, emails and spreadsheets",
      "Reports depend on one person who knows where the data is",
      "You are moving records from an old system into a new one",
    ],
    deliverables: [
      "An assessment of the data you hold and its quality",
      "A database designed around how the information is used",
      "Existing records cleaned, structured and moved across",
      "Rules that keep new data consistent",
    ],
    questions: [
      {
        q: "How do you protect our data during the work?",
        a: "We treat client data as confidential, use it only for the agreed work and limit access to the people working on your project.",
      },
      {
        q: "Can you work with data from our old system?",
        a: "Yes. Transforming and moving data from existing systems is a common part of this service. We check the data first so problems are found before the move.",
      },
    ],
    related: ["custom-software", "hosting-infrastructure", "systems-integration"],
    problem: "We can't find or trust our data",
    answer:
      "We organise, clean and structure your data, then build the database that keeps it consistent.",
  },
  {
    slug: "web-apps-databases",
    icon: "globe",
    name: "Websites, apps and databases",
    summary: "Public websites and web applications, from design to launch.",
    intro:
      "We design the structure and content of digital platforms and write the code behind them. That covers public websites, web applications your staff or clients log in to, and the databases that store their information.",
    includes: [
      "Website design and development",
      "Web application development",
      "Database design and development",
      "Digital platform development",
      "Software engineering and application programming",
      "Implementation and launch",
    ],
    suitedTo: [
      "You need a website that explains your services clearly",
      "Clients or citizens should be able to apply, book or request online",
      "Staff need a secure system they can reach from any office",
      "An existing website is hard to update or does not work on phones",
    ],
    deliverables: [
      "A site or application structure agreed with you before design starts",
      "Designs that work on phones and computers",
      "A tested platform with its database, launched on your domain",
      "Guidance for the staff who will update content",
    ],
    questions: [
      {
        q: "Will the website work on mobile phones?",
        a: "Yes. Everything we build is designed to work on phones as well as computers.",
      },
      {
        q: "Can our staff update the content themselves?",
        a: "Where you need it, we build in a way for staff to update content without technical help, and show them how to use it.",
      },
    ],
    related: ["custom-software", "hosting-infrastructure", "data-management"],
    problem: "We need a website or web application",
    answer:
      "We design and develop websites and web applications, including the database behind them.",
  },
  {
    slug: "hosting-infrastructure",
    icon: "server",
    name: "Hosting and infrastructure",
    summary: "Infrastructure to deploy, host and run your systems.",
    intro:
      "Software only helps when it runs reliably. We plan and configure the infrastructure that applications and databases need, support their deployment and connect them to the rest of your technology environment.",
    includes: [
      "Application deployment support",
      "Database hosting infrastructure",
      "Infrastructure planning and configuration",
      "Infrastructure integration",
      "Infrastructure for data processing services",
    ],
    suitedTo: [
      "A new system is ready but has nowhere dependable to run",
      "Applications run on a single office computer",
      "You are unsure what infrastructure a planned system needs",
      "Your systems need to be connected and managed together",
    ],
    deliverables: [
      "An infrastructure plan sized to your systems and budget",
      "Configured environments for your applications and databases",
      "Deployment of the application, with checks that it works",
      "A record of how the environment is set up",
    ],
    questions: [
      {
        q: "Do you host systems you did not build?",
        a: "Tell us about the system and we will assess what it needs. We plan and configure infrastructure for applications and databases, including ones built by others.",
      },
    ],
    related: ["systems-integration", "web-apps-databases", "data-management"],
    problem: "Our software needs a reliable place to run",
    answer:
      "We plan and configure the infrastructure your applications and databases need, and support deployment.",
  },
  {
    slug: "research-development",
    icon: "flask",
    name: "Research and development",
    summary: "Testing new technology against practical problems.",
    intro:
      "Research and development keeps our work current. We explore emerging technology, test ideas through experiments and prototypes, and look for practical ways to improve existing solutions.",
    includes: [
      "Research into emerging technologies",
      "Technology experiments and prototypes",
      "Engineering and technology innovation",
      "Identification of practical technology opportunities",
      "Improvement of existing solutions",
    ],
    suitedTo: [
      "You want to know whether a new technology fits your situation",
      "An idea needs a prototype before a larger investment",
      "A research or innovation partner is looking for a technical collaborator",
    ],
    deliverables: [
      "A clear question to answer, agreed at the start",
      "Experiments or a prototype that test the idea",
      "Findings and a recommendation on what to do next",
    ],
    questions: [
      {
        q: "Do you take on joint research projects?",
        a: "Yes. We welcome collaboration with research, innovation and educational institutions. Choose Partnership on the contact form to start a conversation.",
      },
    ],
    related: ["custom-software", "systems-integration", "software-supply"],
  },
  {
    slug: "software-supply",
    icon: "package",
    name: "Software supply",
    summary: "Wholesale and distribution of business software.",
    intro:
      "Solve Technologies is registered to supply software at wholesale. We help organisations get the business and productivity software they need, with licensing arranged to match how they will use it.",
    includes: [
      "Wholesale supply of software",
      "Business and productivity software",
      "Software licensing arrangements",
      "Software product distribution",
    ],
    suitedTo: [
      "You need licences for a team or a whole organisation",
      "You want advice on which software suits a task before buying",
      "You resell software and need a supply partner in Rwanda",
    ],
    deliverables: [
      "A recommendation based on what the software must do",
      "Licensing matched to the number of users and how they work",
      "Supply arranged and confirmed in writing",
    ],
    questions: [
      {
        q: "Which software can you supply?",
        a: "Tell us what you need it to do and how many people will use it, and we will confirm what we can supply and on what terms.",
      },
    ],
    related: ["custom-software", "hosting-infrastructure", "research-development"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** Contact form topics: the seven services, then two general options. */
export const topics = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Something else" },
];
