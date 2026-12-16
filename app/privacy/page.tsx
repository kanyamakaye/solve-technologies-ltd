import type { Metadata } from "next";
import { Accent, PageHero, Section } from "@/components/ui";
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
      <PageHero
        eyebrow="Privacy"
        title={
          <>
            Privacy <Accent dark>notice</Accent>
          </>
        }
        lead={privacy.lead}
      />
      <Section aria-label="Privacy notice">
        <div className="mx-auto max-w-3xl space-y-4">
          {privacy.sections.map((s, i) => (
            <section key={s.title} className="rounded-2xl border border-line bg-white p-7">
              <h2 className="flex items-center gap-3 text-xl font-extrabold text-ink">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-sm text-brand-700">
                  {i + 1}
                </span>
                {s.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
