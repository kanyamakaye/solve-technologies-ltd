import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ContactBand } from "@/components/sections/contact-band";
import { FactTable } from "@/components/sections/fact-table";
import { CheckList, FeatureGrid } from "@/components/sections/feature-grid";
import { OnThisPage } from "@/components/sections/on-this-page";
import { Accent, ButtonLink, Container, IconTile, PageHero, Pill, Section, SectionHeader } from "@/components/ui";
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
      <PageHero
        eyebrow="Who we are"
        title={
          <>
            Technology that solves <Accent dark>real problems</Accent>
          </>
        }
        lead={about.lead}
      />

      {/* Overview */}
      <Section aria-labelledby="overview-title">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <Pill>About Solve Technologies</Pill>
            <h2 id="overview-title" className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              A Rwandan company built to <Accent>solve</Accent>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              {about.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <OnThisPage items={aboutSections} />
        </div>
      </Section>

      {/* Vision and mission */}
      <section id="purpose" className="bg-space on-dark scroll-mt-20 py-20 text-white sm:py-24" aria-labelledby="purpose-title">
        <Container>
          <h2 id="purpose-title" className="sr-only">
            Vision and mission
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { title: "Our vision", text: about.vision, icon: "eye" as const },
              { title: "Our mission", text: about.mission, icon: "target" as const },
            ].map((b, i) => (
              <div key={b.title} className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10 sm:p-10">
                <IconTile name={b.icon} index={i} size="lg" />
                <h3 className="mt-6 text-2xl font-extrabold">{b.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-slate-300">{b.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <Section id="leadership" className="scroll-mt-20" aria-labelledby="leadership-title">
        <SectionHeader
          id="leadership-title"
          eyebrow="Leadership"
          title={
            <>
              Led with <Accent>accountability</Accent>
            </>
          }
        />
        {/* Replace the icon with the CEO's portrait and add a two-sentence biography when supplied. */}
        <div className="mx-auto mt-12 flex max-w-xl flex-col items-center rounded-3xl border border-line bg-white p-10 text-center">
          <span
            aria-hidden="true"
            className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-brand-500 to-leaf-500 text-white"
          >
            <Icon name="user" className="h-11 w-11" />
          </span>
          <p className="mt-6 font-heading text-2xl font-extrabold text-ink">{company.ceo.name}</p>
          <p className="mt-1 text-muted">{company.ceo.role}</p>
        </div>
      </Section>

      {/* Values */}
      <Section tone="paper" id="values" className="scroll-mt-20" aria-labelledby="values-title">
        <SectionHeader
          id="values-title"
          eyebrow="Our values"
          title={
            <>
              What we <Accent>stand for</Accent>
            </>
          }
          lead="Six principles guide how we work with clients, partners and each other."
        />
        <div className="mt-14">
          <FeatureGrid items={values} />
        </div>
      </Section>

      {/* Differences */}
      <Section id="difference" className="scroll-mt-20" aria-labelledby="difference-title">
        <SectionHeader
          id="difference-title"
          eyebrow="Why work with us"
          title={
            <>
              How we work <Accent>differently</Accent>
            </>
          }
          lead="Organisations need a partner that understands both the technology and the work it supports."
        />
        <div className="mt-14">
          <FeatureGrid items={differences} />
        </div>
      </Section>

      {/* Clients */}
      <section id="clients" className="bg-space on-dark scroll-mt-20 py-20 text-white sm:py-24" aria-labelledby="clients-title">
        <Container>
          <SectionHeader
            id="clients-title"
            dark
            eyebrow="Who we work with"
            title={
              <>
                Serving organisations <Accent dark>across sectors</Accent>
              </>
            }
            lead="We support organisations at every stage of digital development, from first technology plans to software development and systems integration."
          />
          <div className="mt-14">
            <FeatureGrid items={audiences} dark columns={4} />
          </div>
        </Container>
      </section>

      {/* Priorities */}
      <Section id="priorities" className="scroll-mt-20" aria-labelledby="priorities-title">
        <SectionHeader
          id="priorities-title"
          eyebrow="Strategic objectives"
          title={
            <>
              Our <Accent>priorities</Accent>
            </>
          }
          lead="The objectives that guide how the company grows."
        />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {priorities.map((p, i) => (
            <li key={p} className="flex gap-4 rounded-2xl border border-line bg-white p-6">
              <span className="font-heading text-3xl font-black text-brand-200">{String(i + 1).padStart(2, "0")}</span>
              <span className="pt-1 font-semibold text-ink">{p}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Governance */}
      <Section tone="paper" id="responsibility" className="scroll-mt-20" aria-labelledby="responsibility-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              id="responsibility-title"
              align="left"
              eyebrow="Governance"
              title={
                <>
                  Governance and <Accent>responsibility</Accent>
                </>
              }
            />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              {governance.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-white p-8 sm:p-10">
            <h3 className="text-xl font-extrabold text-ink">Our commitments</h3>
            <CheckList items={governance.commitments} className="mt-6" />
          </div>
        </div>
      </Section>

      {/* Partnerships */}
      <Section id="partner" className="scroll-mt-20" aria-labelledby="partner-title">
        <SectionHeader
          id="partner-title"
          eyebrow="Partnerships"
          title={
            <>
              Partner <Accent>with us</Accent>
            </>
          }
          lead={partnership.text}
        />
        <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-line bg-paper p-8 sm:p-10">
          <CheckList items={partnership.types} columns={2} />
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href={enquireHref("partnership")}>Discuss a partnership</ButtonLink>
        </div>
      </Section>

      {/* Registration */}
      <Section tone="paper" id="registration" className="scroll-mt-20" aria-labelledby="registration-title">
        <SectionHeader
          id="registration-title"
          eyebrow="Official details"
          title={
            <>
              Company <Accent>registration</Accent>
            </>
          }
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <FactTable rows={registration} />
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
