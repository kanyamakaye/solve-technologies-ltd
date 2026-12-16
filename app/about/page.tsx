import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/contact-band";
import { DividedList, NamedList } from "@/components/sections/divided-list";
import { FactTable } from "@/components/sections/fact-table";
import { OnThisPage } from "@/components/sections/on-this-page";
import { SectionHeading } from "@/components/sections/section-heading";
import { BulletList } from "@/components/sections/stage-list";
import { Container, PageIntro, Section, TextLink } from "@/components/ui";
import {
  about,
  aboutSections,
  differences,
  governance,
  partnership,
  priorities,
  values,
} from "@/content/about";
import { audiences, company, registration } from "@/content/company";
import { enquireHref, routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "About",
  description: about.lead,
  alternates: { canonical: routes.about },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro title={about.title} lead={about.lead} />
      <Container className="pt-8">
        <div className="max-w-measure space-y-4">
          {about.overview.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <OnThisPage items={aboutSections} />
      </Container>

      <Section id="purpose" aria-labelledby="purpose-title">
        <h2 id="purpose-title" className="sr-only">
          Vision and mission
        </h2>
        <div className="grid gap-12 border-t border-line pt-12 md:grid-cols-2">
          <div>
            <h3 className="text-h3">Our vision</h3>
            <p className="mt-4 text-lead text-muted">{about.vision}</p>
          </div>
          <div>
            <h3 className="text-h3">Our mission</h3>
            <p className="mt-4 text-lead text-muted">{about.mission}</p>
          </div>
        </div>
      </Section>

      <Section tone="mist" id="leadership" aria-labelledby="leadership-title">
        <SectionHeading id="leadership-title" title="Leadership" />
        {/* Add the CEO's portrait and a two-sentence biography when supplied. */}
        <p className="mt-8 font-heading text-h3 font-[650]">{company.ceo.name}</p>
        <p className="mt-2 text-muted">{company.ceo.role}</p>
      </Section>

      <Section id="values" aria-labelledby="values-title">
        <SectionHeading id="values-title" title="What we value" />
        <div className="mt-12">
          <NamedList items={values} />
        </div>
      </Section>

      <Section tone="mist" id="difference" aria-labelledby="difference-title">
        <SectionHeading
          id="difference-title"
          title="How we work differently"
          lead="Organisations need a partner that understands both the technology and the work it supports."
        />
        <div className="mt-12">
          <NamedList items={differences} />
        </div>
      </Section>

      <Section id="clients" aria-labelledby="clients-title">
        <SectionHeading
          id="clients-title"
          title="Who we work with"
          lead="We support organisations at every stage of digital development, from first technology plans to software development and systems integration."
        />
        <div className="mt-12">
          <DividedList items={audiences} />
        </div>
      </Section>

      <Section tone="mist" id="priorities" aria-labelledby="priorities-title">
        <SectionHeading id="priorities-title" title="Our priorities" lead="The objectives that guide how the company grows." />
        <ol className="mt-12 grid border-t border-line md:grid-cols-2 md:gap-x-12 lg:grid-cols-3">
          {priorities.map((p, i) => (
            <li key={p} className="flex gap-4 border-b border-line py-4">
              <span className="w-6 shrink-0 font-semibold text-leaf">{i + 1}</span>
              {p}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="responsibility" aria-labelledby="responsibility-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="responsibility-title" title="Governance and responsibility" />
            <div className="mt-6 max-w-measure space-y-4 text-muted">
              {governance.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-h3">Our commitments</h3>
            <BulletList items={governance.commitments} className="mt-6" />
          </div>
        </div>
      </Section>

      <Section tone="mist" id="partner" aria-labelledby="partner-title">
        <SectionHeading id="partner-title" title="Partner with us" lead={partnership.text} />
        <div className="mt-12">
          <DividedList items={partnership.types} />
        </div>
        <p className="mt-8">
          <TextLink href={enquireHref("partnership")}>Discuss a partnership</TextLink>
        </p>
      </Section>

      <Section id="registration" aria-labelledby="registration-title">
        <SectionHeading id="registration-title" title="Company registration" />
        <div className="mt-12 max-w-[50rem]">
          <FactTable rows={registration} />
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
