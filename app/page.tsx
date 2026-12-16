import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/contact-band";
import { FeatureGrid, FeatureRows } from "@/components/sections/feature-grid";
import { ProblemPicker } from "@/components/sections/problem-picker";
import { ServiceCards } from "@/components/sections/service-cards";
import { StageCards } from "@/components/sections/stage-list";
import { Accent, ButtonLink, Container, Pill, Section, SectionHeader, TextLink, Wave } from "@/components/ui";
import { about, differences } from "@/content/about";
import { audiences, company } from "@/content/company";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  alternates: { canonical: routes.home },
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-space on-dark pt-16 pb-20 text-white sm:pt-20">
        <Container className="text-center">
          <Pill dark icon="spark">
            Technology partner in Kigali, Rwanda
          </Pill>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl leading-tight font-black tracking-tight sm:text-6xl">
            What do you need to <Accent dark>solve</Accent>?
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            {company.description} {about.overview[1]}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink href={routes.services} icon="chevronDown">
              View our services
            </ButtonLink>
            <ButtonLink href={routes.contact} variant="outlineDark">
              Get started today
            </ButtonLink>
          </div>
        </Container>
        <Container className="mt-14 sm:mt-16">
          <p className="mb-4 text-center text-sm font-bold text-cyan-200">
            Choose the problem closest to yours
          </p>
          <ProblemPicker />
        </Container>
      </section>

      {/* Why choose us */}
      <section className="bg-space on-dark relative border-t border-white/10 pt-20 pb-28 text-white sm:pt-24" aria-labelledby="why-title">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Pill dark>Why Solve Technologies</Pill>
            <h2 id="why-title" className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Why organisations choose <Accent dark>Solve Technologies</Accent>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">{about.overview[0]}</p>
            <div className="mt-8">
              <TextLink href={routes.about} dark>
                More about us
              </TextLink>
            </div>
          </div>
          <FeatureRows items={differences.slice(0, 3)} />
        </Container>
        <Wave />
      </section>

      {/* Services */}
      <Section id="services" aria-labelledby="services-title" className="scroll-mt-20">
        <SectionHeader
          id="services-title"
          eyebrow="Our services"
          title={
            <>
              Seven services, one <Accent>technology partner</Accent>
            </>
          }
          lead="From planning a system to hosting it, each service can stand alone or work with the others."
        />
        <div className="mt-14">
          <ServiceCards withCta />
        </div>
      </Section>

      {/* Process */}
      <Section tone="paper" aria-labelledby="process-title">
        <SectionHeader
          id="process-title"
          eyebrow="How we work"
          title={
            <>
              We start with your problem, <Accent>not the software</Accent>
            </>
          }
          lead="Every project moves through the same six stages, so you always know what has been agreed and what comes next."
        />
        <div className="mt-14">
          <StageCards />
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href={routes.howWeWork} variant="outlineLight">
            Explore our approach
          </ButtonLink>
        </div>
      </Section>

      {/* Who we work with (in place of the reference site's client logos) */}
      <section className="bg-space on-dark relative py-20 text-white sm:py-24" aria-labelledby="audience-title">
        <Container>
          <SectionHeader
            id="audience-title"
            dark
            eyebrow="Who we work with"
            title={
              <>
                For public institutions, <Accent dark>businesses and NGOs</Accent>
              </>
            }
            lead="We support organisations at every stage of digital development, from first technology plans to connecting established systems."
          />
          <div className="mt-14">
            <FeatureGrid items={audiences} dark columns={4} />
          </div>
        </Container>
        <Wave />
      </section>

      <ContactBand />
    </>
  );
}
