import type { Metadata } from "next";
import { Container, PageIntro } from "@/components/ui";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Solve Technologies uses the information you send through the contact form.",
  alternates: { canonical: "/privacy/" },
};

// Draft. Have a qualified adviser check it against Rwanda's law on the
// protection of personal data and privacy before launch.
const sections = [
  {
    title: "What we collect",
    text: "When you use the contact form we collect your full name, email address, phone number if you give it, the topic you choose and your message. The site does not use advertising or tracking cookies.",
  },
  {
    title: "Why we collect it",
    text: "We use these details only to reply to your enquiry and, if you ask us to, to discuss and deliver the work. We do not sell your details or use them for marketing.",
  },
  {
    title: "Who receives it",
    text: `Your message is delivered to ${company.name} staff who handle enquiries. The form service that delivers the message processes it on our behalf and may not use it for anything else.`,
  },
  {
    title: "How long we keep it",
    text: "We keep enquiries for up to 12 months after our last contact with you, unless we go on to work together, in which case we keep what the contract and the law require.",
  },
  {
    title: "Your rights",
    text: `You can ask to see, correct or delete the information we hold about you. Email ${company.email} or call ${company.phone}, and we will answer within 30 days.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        title="Privacy notice"
        lead="This notice explains what happens to the information you send us through this website."
      />
      <Container className="pt-12 pb-section">
        <div className="max-w-measure border-t border-line">
          {sections.map((s) => (
            <section key={s.title} className="border-b border-line py-8">
              <h2 className="text-h3">{s.title}</h2>
              <p className="mt-4 text-muted">{s.text}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
