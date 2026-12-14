// Single source of truth for all company content, taken from Documentation.md.

import type { IconName } from "@/components/icons";
import kigaliImg from "@/public/images/kigali.jpg";
import meetingImg from "@/public/images/meeting.jpg";
import serversImg from "@/public/images/servers.jpg";
import teamImg from "@/public/images/team.jpg";

// Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL once a domain is live.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Background photography stored locally in public/images
// (sourced from Unsplash under the Unsplash License, free for commercial use).
export const photos = {
  team: {
    src: teamImg,
    alt: "A diverse team collaborating around a computer screen",
    credit: "Vitaly Gariev",
  },
  servers: {
    src: serversImg,
    alt: "A server room with network cabinets and blue cabling",
    credit: "Taylor Vick",
  },
  meeting: {
    src: meetingImg,
    alt: "Professionals meeting around a table with laptops",
    credit: "Christina @ wocintechchat.com",
  },
  kigali: {
    src: kigaliImg,
    alt: "Aerial view of Nyandungu Eco-Park in Kigali",
    credit: "Protais Benjamin Mugenzi",
  },
} as const;

export const company = {
  name: "SOLVE TECHNOLOGIES LTD",
  shortName: "Solve Technologies",
  tagline: "Innovating Today. Solving Tomorrow.",
  slogan: "Technology Solutions for a Smarter Digital Future.",
  sectors: [
    "Technology",
    "Software Engineering",
    "Data Solutions",
    "Digital Transformation",
  ],
  address: {
    line1: "KG AVE 234, Kibiraro I",
    line2: "Nyarutarama, Remera, Gasabo",
    city: "Kigali, Rwanda",
    full: "KG AVE 234, Kibiraro I, Nyarutarama, Remera, Gasabo, Kigali, Rwanda",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=KG+AVE+234+Nyarutarama+Kigali+Rwanda",
  },
  phone: "+250 781 093 413",
  phoneHref: "tel:+250781093413",
  whatsappHref: "https://wa.me/250781093413",
  email: "ihabwicyubahiroasaph@gmail.com",
  ceo: "Asaph IHABWICYUBAHIRO",
} as const;

export const registration: { label: string; value: string }[] = [
  { label: "Registered Company Name", value: company.name },
  { label: "Business Category", value: "Private Company" },
  { label: "Legal Structure", value: "Company Limited by Shares" },
  { label: "Country of Registration", value: "Republic of Rwanda" },
  { label: "Registration Authority", value: "Rwanda Development Board (RDB)" },
  { label: "Registration Date", value: "04 December 2026" },
  { label: "Company Code / TIN", value: "157487532" },
  { label: "Registered Office", value: company.address.full },
  { label: "Chief Executive Officer", value: company.ceo },
  { label: "Board Chairperson", value: company.ceo },
  { label: "Financial Year", value: "1 January – 31 December" },
];

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Our Approach" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/investors", label: "Investors" },
  { href: "/contact", label: "Contact" },
] as const;

// Pages grouped under the "Who We Are" menu in the desktop header.
export const companyPages = [
  { href: "/about", label: "About Us", text: "Our story, values and leadership" },
  { href: "/approach", label: "Our Approach", text: "Six stages from idea to impact" },
  { href: "/partnerships", label: "Partnerships", text: "Ways to work together" },
  { href: "/investors", label: "Investors", text: "Business model and roadmap" },
] as const;

export const overview = [
  "SOLVE TECHNOLOGIES LTD is a privately owned technology company incorporated in the Republic of Rwanda, specializing in software customization, software development, computer systems design, data processing, IT infrastructure, technology research and development, and software distribution.",
  "The company was established with the objective of providing technology-driven solutions that help businesses, institutions, organizations, and individuals improve their operations, address complex challenges, and achieve their objectives through innovative digital technologies.",
  "We focus on understanding client requirements and translating them into practical, reliable, scalable, and efficient technology solutions. Our areas of specialization encompass the development and customization of software applications, database solutions, web-based platforms, integrated computer systems, and data management services.",
  "We recognize the growing importance of digital transformation in modern business and public administration, and we seek to contribute to the development of a technology-enabled economy by delivering solutions that promote efficiency, innovation, productivity, and sustainable growth.",
  "Through our multidisciplinary technology activities, we aim to become a trusted technology partner for organizations seeking dependable software and information technology solutions.",
];

export const vision =
  "To become a leading and trusted technology company in Rwanda and beyond, recognized for delivering innovative, reliable, and transformative digital solutions that empower businesses, institutions, and communities.";

export const mission = [
  "To design, develop, customize, and deliver effective technology solutions that solve real-world challenges, improve organizational performance, enhance operational efficiency, and support sustainable digital transformation.",
  "We are committed to combining technical expertise, innovation, creativity, and customer-focused service delivery to create technology solutions that generate meaningful value for our clients and stakeholders.",
];

export const values: { title: string; icon: IconName; text: string }[] = [
  {
    title: "Innovation",
    icon: "spark",
    text: "We embrace creativity, emerging technologies, and continuous improvement to develop solutions that address evolving business and technological challenges.",
  },
  {
    title: "Integrity",
    icon: "shield",
    text: "We conduct our business with honesty, transparency, accountability, and professionalism while building long-term relationships with clients and partners.",
  },
  {
    title: "Customer Focus",
    icon: "target",
    text: "We prioritize understanding our clients' needs and delivering solutions that align with their objectives, expectations, and operational requirements.",
  },
  {
    title: "Quality and Excellence",
    icon: "award",
    text: "We strive to maintain high standards in software development, system design, implementation, and service delivery.",
  },
  {
    title: "Collaboration",
    icon: "users",
    text: "We believe in teamwork, knowledge sharing, and strategic partnerships to achieve better results and create sustainable value.",
  },
  {
    title: "Continuous Learning",
    icon: "book",
    text: "We encourage research, professional development, and adaptation to technological advancements to remain relevant in a rapidly changing digital environment.",
  },
];

export type Service = {
  slug: string;
  number: string;
  title: string;
  label: string;
  short: string;
  icon: IconName;
  intro: string;
  listLabel: string;
  items: string[];
  outcome: string;
};

export const services: Service[] = [
  {
    slug: "software-development",
    number: "01",
    title: "Software Development and Customization",
    label: "Software Development",
    short:
      "Custom software designed, built and tailored to your specific business and organizational requirements.",
    icon: "code",
    intro:
      "We specialize in designing, developing, modifying, and customizing software solutions according to specific business and organizational requirements.",
    listLabel: "Our services include",
    items: [
      "Custom software application development",
      "Business management and enterprise software solutions",
      "Web-based application development",
      "Database-driven application development",
      "Software customization and enhancement",
      "Development of operational and administrative systems",
      "Automation of business processes and workflows",
      "Software maintenance and technical improvements",
    ],
    outcome:
      "Our approach focuses on developing practical software solutions that address specific operational challenges while supporting scalability and future growth.",
  },
  {
    slug: "data-processing",
    number: "02",
    title: "Data Processing and Management Solutions",
    label: "Data Processing",
    short:
      "Services that help organizations manage, organize, process, and make effective use of their information.",
    icon: "database",
    intro:
      "We provide data processing-related services designed to help organizations manage, organize, process, and utilize information effectively.",
    listLabel: "Our service areas include",
    items: [
      "Data processing and transformation",
      "Database development and management",
      "Data organization and structuring",
      "Data management solutions",
      "Information processing systems",
      "Development of data-driven applications",
      "Support for organizational information management",
    ],
    outcome:
      "We aim to help organizations improve the accessibility, consistency, and effective utilization of their data.",
  },
  {
    slug: "it-infrastructure",
    number: "03",
    title: "IT Infrastructure and Hosting Solutions",
    label: "IT Infrastructure",
    short:
      "Infrastructure for hosting data processing services, databases and the deployment of software applications.",
    icon: "server",
    intro:
      "SOLVE TECHNOLOGIES LTD is registered to provide infrastructure for hosting data processing services and related activities.",
    listLabel: "This business area includes",
    items: [
      "Infrastructure for data processing services",
      "Hosting-related technology solutions",
      "Database hosting infrastructure",
      "Support for deployment of software applications",
      "IT infrastructure planning and configuration",
      "Technology infrastructure integration",
    ],
    outcome:
      "Our objective is to support reliable technology environments that enable organizations to operate and manage their digital systems effectively.",
  },
  {
    slug: "systems-design",
    number: "04",
    title: "Computer Systems Analysis, Planning and Design",
    label: "Systems Design",
    short:
      "Planning and design that integrates computer hardware, software, and communication technologies.",
    icon: "layers",
    intro:
      "We provide computer systems planning and design services involving the integration of computer hardware, software, and communication technologies.",
    listLabel: "Our areas of focus include",
    items: [
      "Business and organizational systems analysis",
      "IT systems planning and architecture",
      "Computer systems design",
      "Hardware and software integration",
      "Technology infrastructure planning",
      "Systems integration and interoperability",
      "Technical requirements analysis",
      "Design of integrated information systems",
    ],
    outcome:
      "We emphasize understanding business requirements before designing appropriate technology architectures and implementation approaches.",
  },
  {
    slug: "web-development",
    number: "05",
    title: "Software Applications, Databases and Web Development",
    label: "Web & Databases",
    short:
      "Websites, web applications, databases and digital platforms engineered around your users.",
    icon: "globe",
    intro:
      "We design the structure and content of digital systems and develop the computer code required to create and implement software solutions.",
    listLabel: "Our services cover",
    items: [
      "Website design and development",
      "Web application development",
      "Software engineering",
      "Database design and development",
      "Systems software development",
      "Application programming",
      "Digital platform development",
      "Implementation of software solutions",
    ],
    outcome:
      "We aim to develop user-oriented digital solutions that improve accessibility, information management, communication, and organizational productivity.",
  },
  {
    slug: "research-development",
    number: "06",
    title: "Research and Development in Engineering and Technology",
    label: "Research & Development",
    short:
      "Research into emerging technologies and the development of innovative, practical solutions.",
    icon: "flask",
    intro:
      "We recognize research and development as an important component of technological advancement.",
    listLabel: "Our activities in this area focus on",
    items: [
      "Research into emerging technologies",
      "Exploration of innovative software solutions",
      "Technology experimentation and development",
      "Engineering and technology innovation",
      "Identification of practical technological opportunities",
      "Development and improvement of technology-based solutions",
    ],
    outcome:
      "Our objective is to encourage innovation and develop solutions that respond to current and emerging technological needs.",
  },
  {
    slug: "software-distribution",
    number: "07",
    title: "Software Distribution and Wholesale",
    label: "Software Distribution",
    short:
      "Wholesale supply, distribution and licensing of business and productivity software.",
    icon: "package",
    intro:
      "SOLVE TECHNOLOGIES LTD is also registered to undertake the wholesale of software. This activity provides a business foundation for software distribution and related commercial opportunities.",
    listLabel: "This includes",
    items: [
      "Software product distribution",
      "Wholesale supply of software",
      "Software licensing-related commercial activities",
      "Distribution of business and productivity software",
      "Technology product supply arrangements",
    ],
    outcome:
      "We help organizations access the software products and licensing arrangements they need to operate effectively.",
  },
];

export const processSteps: { title: string; icon: IconName; short: string; text: string }[] = [
  {
    title: "Requirements Analysis",
    icon: "search",
    short: "We learn your objectives, challenges and expected outcomes.",
    text: "We engage with clients to understand their business objectives, operational challenges, functional requirements, and expected outcomes.",
  },
  {
    title: "Planning and Solution Design",
    icon: "compass",
    short: "We choose the technologies and define the architecture.",
    text: "We identify appropriate technologies, define system requirements, establish the proposed architecture, and prepare a suitable implementation approach.",
  },
  {
    title: "Development and Customization",
    icon: "code",
    short: "We build, configure and integrate to agreed requirements.",
    text: "We develop, configure, customize, and integrate technology solutions according to agreed requirements.",
  },
  {
    title: "Testing and Quality Assurance",
    icon: "check",
    short: "We verify functionality and resolve issues before launch.",
    text: "We verify system functionality, identify potential issues, and ensure that developed solutions meet the intended requirements.",
  },
  {
    title: "Implementation and Deployment",
    icon: "rocket",
    short: "We put the solution to work in your environment.",
    text: "We support the implementation and deployment of technology solutions within the client's operational environment.",
  },
  {
    title: "Continuous Improvement",
    icon: "refresh",
    short: "We maintain and adapt it as your needs evolve.",
    text: "We recognize the importance of ongoing maintenance, improvements, and adaptation as business requirements and technologies evolve.",
  },
];

export const targetMarkets: { title: string; icon: IconName }[] = [
  { title: "Government institutions and public-sector organizations", icon: "landmark" },
  { title: "Private companies and corporate organizations", icon: "building" },
  { title: "Small and medium-sized enterprises (SMEs)", icon: "store" },
  { title: "Financial and business service organizations", icon: "chart" },
  { title: "Educational institutions", icon: "graduation" },
  { title: "Non-governmental organizations", icon: "heart" },
  { title: "Development organizations", icon: "globe" },
  { title: "Startups and entrepreneurs", icon: "rocket" },
  { title: "Organizations requiring software and IT solutions", icon: "monitor" },
];

export const positioning: { title: string; icon: IconName; text: string }[] = [
  {
    title: "Integrated Technology Capabilities",
    icon: "layers",
    text: "A range of registered technology activities covering software, databases, systems integration, data processing, and infrastructure.",
  },
  {
    title: "Customized Solutions",
    icon: "settings",
    text: "An emphasis on understanding individual client requirements rather than relying exclusively on generic solutions.",
  },
  {
    title: "Business-Oriented Technology",
    icon: "briefcase",
    text: "A commitment to aligning technology solutions with organizational objectives and practical business needs.",
  },
  {
    title: "Innovation and Adaptability",
    icon: "spark",
    text: "An interest in technological research, innovation, and continuous improvement.",
  },
  {
    title: "Customer-Centered Delivery",
    icon: "users",
    text: "An approach that prioritizes client requirements, communication, and effective implementation.",
  },
];

export const objectives = [
  "Develop and deliver innovative software applications that address business and institutional challenges.",
  "Expand our software development and customization capabilities.",
  "Provide effective data processing and database management solutions.",
  "Develop expertise in integrated computer systems and IT infrastructure.",
  "Explore opportunities in technology research and development.",
  "Establish strategic partnerships with businesses, institutions, and technology stakeholders.",
  "Expand our presence in Rwanda's technology sector and explore opportunities in regional and international markets.",
  "Promote the adoption of digital technologies and efficient information systems.",
  "Build sustainable business relationships based on professionalism, trust, and quality service delivery.",
];

export const partnerTypes: { title: string; icon: IconName }[] = [
  { title: "Technology companies and software developers", icon: "code" },
  { title: "Government and public institutions", icon: "landmark" },
  { title: "Private-sector organizations", icon: "building" },
  { title: "International technology providers", icon: "globe" },
  { title: "Research and innovation institutions", icon: "flask" },
  { title: "Business development organizations", icon: "chart" },
  { title: "Educational and training institutions", icon: "graduation" },
  { title: "Development partners and investors", icon: "handshake" },
];

export const whyUs = [
  "Software development and customization",
  "Database and data processing solutions",
  "Computer systems planning and integration",
  "Web and application development",
  "IT infrastructure and hosting-related activities",
  "Technology research and development",
  "Software distribution opportunities",
  "A commitment to professional and customer-focused service delivery",
];
