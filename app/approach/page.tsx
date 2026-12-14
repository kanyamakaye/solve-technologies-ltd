import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { LifecycleWheel, ValueChain } from "@/components/infographics";
import { Container, CtaBanner, MarketList, PageHero, SectionHeading } from "@/components/ui";
import { photos, positioning, whyUs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How SOLVE TECHNOLOGIES LTD delivers technology projects: requirements analysis, solution design, development, quality assurance, deployment and continuous improvement.",
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        image={photos.team}
        crumb="Our Approach"
        title="More than software: a disciplined approach to delivery"
        intro="Successful technology projects require a clear understanding of business needs, proper planning, technical execution and continuous improvement. Our six-stage approach brings all four together."
      />

      {/* Lifecycle infographic */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            align="center"
            title="Six stages from idea to impact"
            intro="Each engagement moves through a structured lifecycle, and the cycle continues as your requirements and technologies evolve."
          />
          <div className="mt-16">
            <LifecycleWheel />
          </div>
        </Container>
      </section>

      {/* Value chain infographic */}
      <section className="relative bg-paper py-16 sm:py-24">
        <Container className="relative">
          <SectionHeading
            title="From business challenge to measurable impact"
            intro="We align every technical decision with your organizational objectives, so the solution delivers results, not just software."
          />
          <div className="mt-12">
            <ValueChain />
          </div>
        </Container>
      </section>

      {/* Competitive positioning */}
      <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-24">
        <Container className="relative">
          <SectionHeading
            tone="dark"
            title="What sets us apart"
            intro="A combination of software engineering, systems design, data processing, technology infrastructure and research and development capabilities."
          />
          <ul className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
            {positioning.map((p) => (
              <li key={p.title}>
                <Icon name={p.icon} className="h-7 w-7 text-leaf-500" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Target markets */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="Who we work with"
            intro="Our services support organizations at different stages of digital development, from initial technology planning to software development and systems integration."
          />
          <div className="mt-10">
            <MarketList />
          </div>
        </Container>
      </section>

      {/* Why work with us */}
      <section className="bg-paper py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            title="Why work with SOLVE TECHNOLOGIES LTD?"
            intro="Organizations seeking technology solutions need a partner that understands both technical requirements and business objectives. We aim to establish long-term relationships by understanding your challenges and working toward practical, sustainable and effective solutions."
          />
          <ul className="divide-y divide-line border-y border-line">
            {whyUs.map((w) => (
              <li key={w} className="flex items-start gap-3 py-3.5 font-medium text-ink">
                <Icon name="tick" className="mt-1 h-4 w-4 shrink-0 text-leaf-600" />
                {w}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
