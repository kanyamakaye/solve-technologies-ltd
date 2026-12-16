import type { Metadata } from "next";
import { ContactBand, ServiceList } from "@/components/blocks";
import { Container, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, systems integration, data management, websites and apps, hosting, research and software supply for organisations in Rwanda.",
  alternates: { canonical: "/services/" },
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
