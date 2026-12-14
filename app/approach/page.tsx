import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { LifecycleWheel } from "@/components/infographics";
import { Container, CtaBanner, PageHero, SectionHeading } from "@/components/ui";
import { photos, positioning } from "@/lib/site";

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
            title="Six stages from idea to impact"
            intro="Each engagement moves through a structured lifecycle, and the cycle continues as your requirements and technologies evolve."
          />
          <div className="mt-10 sm:mt-12">
            <LifecycleWheel />
          </div>
        </Container>
      </section>

      {/* Competitive positioning */}
      <section className="bg-brand-700 py-16 sm:py-24">
        <Container>
          <SectionHeading
            tone="dark"
            title="What sets us apart"
            intro="We understand both technical requirements and business objectives, and build long-term relationships around practical, sustainable solutions."
          />
          <ul className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
            {positioning.map((p) => (
              <li key={p.title}>
                <Icon name={p.icon} className="h-7 w-7 text-leaf-300" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-white/90">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
