import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/contact-band";
import { NamedList } from "@/components/sections/divided-list";
import { QuestionList } from "@/components/sections/question-list";
import { SectionHeading } from "@/components/sections/section-heading";
import { StageList } from "@/components/sections/stage-list";
import { Container, PageIntro, Section } from "@/components/ui";
import { principles, questions } from "@/content/process";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "How we work",
  description: "Every project moves through six stages, starting with the problem you want solved.",
  alternates: { canonical: routes.howWeWork },
};

export default function HowWeWorkPage() {
  return (
    <>
      <PageIntro
        title="How we work"
        lead="Every project moves through six stages, starting with the problem you want solved."
      />
      <Container className="pt-8">
        <p className="max-w-measure">
          A technology project needs more than code. It needs a clear understanding of the work,
          careful planning, sound building and testing, and support once the solution is in use.
          The stages below keep each of those steps visible to you.
        </p>
      </Container>

      <Container className="pt-12 pb-section">
        <StageList />
      </Container>

      <Section tone="mist" aria-labelledby="principles-title">
        <SectionHeading id="principles-title" title="What you can expect from us" />
        <div className="mt-12">
          <NamedList items={principles} />
        </div>
      </Section>

      <Section aria-labelledby="questions-title">
        <SectionHeading id="questions-title" title="Common questions" />
        <div className="mt-8 max-w-[50rem]">
          <QuestionList items={questions} />
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
