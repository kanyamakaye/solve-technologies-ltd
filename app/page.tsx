import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/contact-band";
import { DividedList } from "@/components/sections/divided-list";
import { ProblemPicker } from "@/components/sections/problem-picker";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceList } from "@/components/sections/service-list";
import { StageNames } from "@/components/sections/stage-list";
import { Container, Section, TextLink } from "@/components/ui";
import { audiences, company } from "@/content/company";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  alternates: { canonical: routes.home },
};

export default function HomePage() {
  return (
    <>
      <section className="on-pine bg-pine py-section text-white">
        <Container>
          <h1 className="max-w-[16ch] text-h1">What do you need to solve?</h1>
          <p className="mt-6 max-w-measure text-lead text-on-pine">{company.description}</p>
          <ProblemPicker />
        </Container>
      </section>

      <Section aria-labelledby="services-title">
        <SectionHeading
          id="services-title"
          title="Seven services, one technology partner"
          lead="From planning a system to hosting it, each service can stand alone or work with the others."
        />
        <div className="mt-12">
          <ServiceList />
        </div>
      </Section>

      <Section tone="mist" aria-labelledby="process-title">
        <SectionHeading
          id="process-title"
          title="We start with your problem, not the software"
          lead="Every project moves through the same six stages, so you always know what has been agreed and what comes next."
        />
        <div className="mt-12">
          <StageNames />
        </div>
        <p className="mt-8">
          <TextLink href={routes.howWeWork}>See how we work</TextLink>
        </p>
      </Section>

      <Section aria-labelledby="audience-title">
        <SectionHeading
          id="audience-title"
          title="For public institutions, businesses and NGOs"
          lead="We work with organisations at every stage of digital development, from first technology plans to connecting established systems."
        />
        <div className="mt-12">
          <DividedList items={audiences} />
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
