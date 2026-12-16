import type { Metadata } from "next";
import { ContactBand, FactTable } from "@/components/blocks";
import { PageIntro, Section, TextLink } from "@/components/ui";
import { company, registration, values } from "@/lib/site";
import { enquireHref } from "@/lib/services";

export const metadata: Metadata = {
  title: "About",
  description:
    "Solve Technologies is a private technology company registered in Rwanda. We design, build and adapt technology that solves practical problems for organisations.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="About Solve Technologies"
        lead="Solve Technologies is a private technology company registered in Rwanda. We design, build and adapt technology that solves practical problems for organisations."
      />

      <Section aria-labelledby="vision-title">
        <h2 id="vision-title" className="text-h2">
          Our vision
        </h2>
        <p className="mt-6 max-w-measure text-lead text-muted">
          To become a leading and trusted technology company in Rwanda and beyond.
        </p>
      </Section>

      <Section tone="mist" aria-labelledby="leadership-title">
        <h2 id="leadership-title" className="text-h2">
          Leadership
        </h2>
        {/* Add the CEO's portrait and a two-sentence biography when supplied. */}
        <p className="mt-6 text-h3 font-heading font-[650]">{company.ceo}</p>
        <p className="mt-2 text-muted">Chief Executive Officer and Chairperson of the Board</p>
      </Section>

      <Section aria-labelledby="values-title">
        <h2 id="values-title" className="text-h2">
          What we value
        </h2>
        <ul className="mt-12 grid border-t border-line md:grid-cols-2 md:gap-x-12 lg:grid-cols-3">
          {values.map((v) => (
            <li key={v.name} className="border-b border-line py-6">
              <h3 className="text-h3">{v.name}</h3>
              <p className="mt-2 text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" id="partner" aria-labelledby="partner-title">
        <h2 id="partner-title" className="text-h2">
          Partner with us
        </h2>
        <p className="mt-6 max-w-measure text-lead text-muted">
          We welcome technology companies, public institutions, research and training organisations,
          development partners and investors.
        </p>
        <p className="mt-8">
          <TextLink href={enquireHref("partnership")}>Discuss a partnership</TextLink>
        </p>
      </Section>

      <Section aria-labelledby="registration-title">
        <h2 id="registration-title" className="text-h2">
          Company registration
        </h2>
        <div className="mt-12 max-w-[50rem]">
          <FactTable rows={registration} />
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
