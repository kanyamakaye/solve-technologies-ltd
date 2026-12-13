import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { LifecycleWheel, ValueChain } from "@/components/infographics";
import { Container, CtaBanner, IconBadge, PageHero, SectionHeading } from "@/components/ui";
import { photos, positioning, targetMarkets, whyUs } from "@/lib/site";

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
        eyebrow="Service delivery"
        title="More than software: a disciplined approach to delivery"
        intro="Successful technology projects require a clear understanding of business needs, proper planning, technical execution and continuous improvement. Our six-stage approach brings all four together."
      />

      {/* Lifecycle infographic */}
      <section className="py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Our methodology"
            title="Six stages from idea to impact"
            intro="Each engagement moves through a structured lifecycle, and the cycle continues as your requirements and technologies evolve."
          />
          <div className="mt-16">
            <LifecycleWheel />
          </div>
        </Container>
      </section>

      {/* Value chain infographic */}
      <section className="relative bg-paper py-24">
        <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
        <Container className="relative">
          <SectionHeading
            eyebrow="How we create value"
            title="From business challenge to measurable impact"
            intro="We align every technical decision with your organizational objectives, so the solution delivers results, not just software."
          />
          <div className="mt-12">
            <ValueChain />
          </div>
        </Container>
      </section>

      {/* Competitive positioning */}
      <section className="relative overflow-hidden bg-navy-900 py-24">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Competitive positioning"
            title="What sets us apart"
            intro="A combination of software engineering, systems design, data processing, technology infrastructure and research and development capabilities."
          />
          <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {positioning.map((p) => (
              <li key={p.title} className="rounded-2xl bg-white/5 p-8 ring-1 ring-white/10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-leaf-500/15 text-leaf-500">
                  <Icon name={p.icon} />
                </span>
                <h3 className="mt-6 font-display text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-white/65">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Target markets */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="Target clients & markets"
            title="Who we work with"
            intro="Our services support organizations at different stages of digital development, from initial technology planning to software development and systems integration."
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {targetMarkets.map((m) => (
              <li key={m.title} className="flex items-center gap-4 rounded-2xl border border-line p-6 transition hover:border-brand-500/40 hover:shadow-md">
                <IconBadge name={m.icon} />
                <span className="font-medium text-navy-900">{m.title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Why work with us */}
      <section className="bg-paper py-24">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Why work with us"
            title="Why work with SOLVE TECHNOLOGIES LTD?"
            intro="Organizations seeking technology solutions need a partner that understands both technical requirements and business objectives. We aim to establish long-term relationships by understanding your challenges and working toward practical, sustainable and effective solutions."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {whyUs.map((w) => (
              <li key={w} className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm font-medium text-ink ring-1 ring-line">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                  <Icon name="tick" className="h-3 w-3" />
                </span>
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
