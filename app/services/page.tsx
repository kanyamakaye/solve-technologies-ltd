import type { Metadata } from "next";
import { ContactBand } from "@/components/sections/contact-band";
import { ServiceList } from "@/components/sections/service-list";
import { Container, PageIntro } from "@/components/ui";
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
      <PageIntro title="Services" lead="Choose a service to see what it includes." />
      <Container className="pt-12 pb-section">
        <ServiceList headingLevel="h2" />
      </Container>
      <ContactBand />
    </>
  );
}
