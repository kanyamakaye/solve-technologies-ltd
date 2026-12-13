import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ButtonLink, Container, CtaBanner, IconBadge, PageHero, SectionHeading } from "@/components/ui";
import { partnerTypes, photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "SOLVE TECHNOLOGIES LTD welcomes mutually beneficial partnerships with technology companies, public institutions, research bodies, development partners and investors.",
};

const benefits = [
  { title: "Share knowledge", text: "Exchange expertise and best practices across the technology ecosystem.", icon: "book" },
  { title: "Access new opportunities", text: "Open doors to new markets, projects and clients together.", icon: "compass" },
  { title: "Develop innovative solutions", text: "Combine capabilities to build solutions neither party could alone.", icon: "spark" },
  { title: "Advance the ecosystem", text: "Contribute to the growth of Rwanda's technology sector and beyond.", icon: "rocket" },
] as const;

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        image={photos.meeting}
        crumb="Partnerships"
        eyebrow="Partnerships & collaboration"
        title="Growing together through strategic collaboration"
        intro="We recognize that collaboration is essential to achieving sustainable growth and delivering comprehensive technology solutions."
      />

      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="Who we partner with"
            title="Mutually beneficial partnerships"
            intro="SOLVE TECHNOLOGIES LTD is interested in establishing partnerships with organizations that share our commitment to innovation and quality."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partnerTypes.map((p, i) => (
              <li key={p.title} className="rounded-2xl border border-line p-7 transition hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-lg hover:shadow-navy-900/5">
                <IconBadge name={p.icon} tone={i % 2 ? "leaf" : "brand"} />
                <h3 className="mt-5 font-display font-bold leading-snug text-navy-900">{p.title}</h3>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy-900 py-24">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <Container className="relative grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              tone="dark"
              eyebrow="Why partner with us"
              title="Collaboration that creates lasting value"
              intro="Through strategic collaboration, we seek to share knowledge, access new opportunities, develop innovative solutions and contribute to the advancement of the technology ecosystem."
            />
            <div className="mt-10">
              <ButtonLink href="/contact#enquiry">Propose a Partnership</ButtonLink>
            </div>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {benefits.map((b) => (
              <li key={b.title} className="rounded-2xl bg-white/5 p-7 ring-1 ring-white/10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-leaf-500/15 text-leaf-500">
                  <Icon name={b.icon} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{b.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBanner
        title="Let's build something meaningful together"
        text="Whether you are a technology provider, an institution or an investor, we would like to hear how we can collaborate."
      />
    </>
  );
}
