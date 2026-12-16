import type { Metadata } from "next";
import { Container, PageIntro } from "@/components/ui";
import { privacy } from "@/content/privacy";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Solve Technologies uses the information you send through the contact form.",
  alternates: { canonical: routes.privacy },
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy notice" lead={privacy.lead} />
      <Container className="pt-12 pb-section">
        <div className="max-w-measure border-t border-line">
          {privacy.sections.map((s) => (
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
