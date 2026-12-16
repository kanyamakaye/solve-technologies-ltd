import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/contact-band";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { QuestionList } from "@/components/sections/question-list";
import { StageTimeline } from "@/components/sections/stage-list";
import { Accent, PageHero, Section, SectionHeader } from "@/components/ui";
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
      <PageHero
        eyebrow="Our approach"
        title={
          <>
            A clear path from problem <Accent dark>to solution</Accent>
          </>
        }
        lead="A technology project needs more than code. It needs a clear understanding of the work, careful planning, sound building and testing, and support once the solution is in use."
      />

      <Section aria-labelledby="stages-title">
        <SectionHeader
          id="stages-title"
          eyebrow="Six stages"
          title={
            <>
              Every project, <Accent>step by step</Accent>
            </>
          }
          lead="Every project moves through six stages, starting with the problem you want solved."
        />
        <div className="mx-auto mt-14 max-w-5xl">
          <StageTimeline />
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="principles-title">
        <SectionHeader
          id="principles-title"
          eyebrow="Our commitments"
          title={
            <>
              What you can <Accent>expect from us</Accent>
            </>
          }
        />
        <div className="mt-14">
          <FeatureGrid items={principles} />
        </div>
      </Section>

      <Section aria-labelledby="questions-title">
        <SectionHeader
          id="questions-title"
          eyebrow="Questions"
          title={
            <>
              Common <Accent>questions</Accent>
            </>
          }
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <QuestionList items={questions} />
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
