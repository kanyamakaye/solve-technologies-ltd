import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/contact-band";
import { ServiceCards } from "@/components/sections/service-cards";
import { Accent, PageHero, Section } from "@/components/ui";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, systems integration, data management, websites and apps, hosting, research and software supply for organisations in Rwanda.",
  alternates: { canonical: routes.services },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Technology services built around <Accent dark>your needs</Accent>
          </>
        }
        lead="Seven registered business areas covering the full life of your digital systems. Choose a service to see what it includes."
      />
      <Section aria-labelledby="all-services">
        <h2 id="all-services" className="sr-only">
          All services
        </h2>
        <ServiceCards withCta />
      </Section>
      <ContactBand />
    </>
  );
}
