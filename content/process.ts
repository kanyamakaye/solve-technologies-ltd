// How we work: the six delivery stages and general questions.

import type { IconName } from "@/components/icons";
import type { Question } from "@/content/services";

export interface Stage {
  name: string;
  icon: IconName;
  /** One sentence, from the specification. */
  text: string;
  activities: string[];
  /** What the client has at the end of the stage. */
  outcome: string;
}

export const stages: Stage[] = [
  {
    name: "Understand the need",
    icon: "search",
    text: "We discuss your objectives, daily operations and the results you expect.",
    activities: [
      "Talk with the people who do the work, not only managers",
      "Review current processes, systems and data",
      "Agree the goals and how success will be judged",
    ],
    outcome: "A written summary of requirements for you to confirm.",
  },
  {
    name: "Plan the solution",
    icon: "compass",
    text: "We define the requirements, choose the technology and set out the design.",
    activities: [
      "Choose technology that suits your budget and environment",
      "Define the system's requirements and architecture",
      "Set the order of work and the people involved",
    ],
    outcome: "A solution design with scope, timing and cost, agreed before work starts.",
  },
  {
    name: "Build and customise",
    icon: "code",
    text: "We develop, configure and connect the solution to the agreed requirements.",
    activities: [
      "Develop and configure the solution",
      "Connect it to the systems you already use",
      "Share progress so you can comment early",
    ],
    outcome: "A working solution built to the agreed requirements.",
  },
  {
    name: "Test",
    icon: "check",
    text: "We check that it works, look for problems and compare it with the requirements.",
    activities: [
      "Test each function and the solution as a whole",
      "Fix the problems we find",
      "Check the result against the agreed requirements with you",
    ],
    outcome: "A solution checked and accepted before launch.",
  },
  {
    name: "Launch",
    icon: "rocket",
    text: "We deploy the solution in your working environment.",
    activities: [
      "Deploy in your environment and move any existing data",
      "Confirm everything works where it will be used",
      "Hand over to the people who will use and manage it",
    ],
    outcome: "The solution in daily use, with your team ready to run it.",
  },
  {
    name: "Improve",
    icon: "refresh",
    text: "We maintain and adapt it as your needs change.",
    activities: [
      "Maintain the solution and fix issues",
      "Make improvements based on how it is used",
      "Adapt it as your organisation and technology change",
    ],
    outcome: "A solution that keeps working as your needs evolve.",
  },
];

export const principles: { name: string; icon: IconName; text: string }[] = [
  {
    name: "Agreed in writing",
    icon: "file",
    text: "Requirements, scope, timing and cost are confirmed with you before development begins.",
  },
  {
    name: "Your team involved",
    icon: "users",
    text: "The people who will use the solution help shape it, so it fits the work they actually do.",
  },
  {
    name: "Confidential by default",
    icon: "shield",
    text: "Your information is used only for your project and handled with care.",
  },
];

export const questions: Question[] = [
  {
    q: "How do we start?",
    a: "Describe your problem through the contact form or call us. We reply by email to arrange a first conversation about what you need.",
  },
  {
    q: "How much will a project cost?",
    a: "It depends on the scope. We confirm cost and timing in writing once the requirements are clear, and before any development begins.",
  },
  {
    q: "How long does a project take?",
    a: "Timing depends on the size of the work. You receive a timeline with the solution design, and progress is shared throughout.",
  },
  {
    q: "Can you work with the systems we already have?",
    a: "Yes. We study what you have before recommending changes, and connect new solutions to existing ones where we can.",
  },
  {
    q: "Do you work with small organisations?",
    a: "Yes. We work with SMEs, startups and NGOs as well as large institutions, and plan each project to suit its size and budget.",
  },
  {
    q: "Where do you work?",
    a: "We are based in Kigali and work with organisations across Rwanda. We also welcome enquiries from the region.",
  },
];
