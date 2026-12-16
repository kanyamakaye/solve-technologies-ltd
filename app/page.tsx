import type { Metadata } from "next";
import { ContactBand, ServiceList, StageList } from "@/components/blocks";
import { ProblemPicker } from "@/components/problem-picker";
import { Container, Section, TextLink } from "@/components/ui";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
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
        <h2 id="services-title" className="text-h2">
          Seven services, one technology partner
        </h2>
        <div className="mt-12">
          <ServiceList />
        </div>
      </Section>

      <Section tone="mist" aria-labelledby="process-title">
        <h2 id="process-title" className="text-h2">
          We start with your problem, not the software
        </h2>
        <div className="mt-12">
          <StageList names />
        </div>
        <p className="mt-8">
          <TextLink href="/how-we-work/">See how we work</TextLink>
        </p>
      </Section>

      <Section aria-labelledby="audience-title">
        <h2 id="audience-title" className="text-h2">
          For public institutions, businesses and NGOs
        </h2>
        <p className="mt-6 max-w-measure text-lead text-muted">
          We work with government institutions, companies, SMEs, schools, NGOs and startups.
        </p>
      </Section>

      <ContactBand />
    </>
  );
}
