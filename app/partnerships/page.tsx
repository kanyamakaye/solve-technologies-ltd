import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ButtonLink, Container, CtaBanner, PageHero, SectionHeading } from "@/components/ui";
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
        title="Growing together through strategic collaboration"
        intro="We recognize that collaboration is essential to achieving sustainable growth and delivering comprehensive technology solutions."
      />

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="Mutually beneficial partnerships"
            intro="SOLVE TECHNOLOGIES LTD is interested in establishing partnerships with organizations that share our commitment to innovation and quality."
          />
          <ul className="mt-10 grid gap-x-12 gap-y-6 sm:mt-12 sm:grid-cols-2 sm:gap-y-8">
            {partnerTypes.map((p) => (
              <li key={p.title} className="flex items-center gap-5">
                <Icon name={p.icon} className="h-6 w-6 shrink-0 text-brand-600" />
                <h3 className="font-display leading-snug font-bold text-navy-900 sm:text-lg">{p.title}</h3>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-brand-700 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              tone="dark"
              title="Collaboration that creates lasting value"
              intro="Through strategic collaboration, we seek to share knowledge, access new opportunities, develop innovative solutions and contribute to the advancement of the technology ecosystem."
            />
            <div className="mt-8">
              <ButtonLink href="/contact?topic=partnership#enquiry" variant="accent">Propose a Partnership</ButtonLink>
            </div>
          </div>
          <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-7">
            {benefits.map((b) => (
              <li key={b.title}>
                <Icon name={b.icon} className="h-7 w-7 text-leaf-300" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-white/90">{b.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBanner
        title="Let's build something meaningful together"
        text="Whether you are a technology provider, an institution or an investor, we would like to hear how we can collaborate."
        secondary={{ href: "/investors", label: "Investor Overview" }}
      />
    </>
  );
}
