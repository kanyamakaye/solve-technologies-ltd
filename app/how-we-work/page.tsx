import type { Metadata } from "next";
import { ContactBand, StageList } from "@/components/blocks";
import { Container, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "How we work",
  description: "Every project moves through six stages, starting with the problem you want solved.",
  alternates: { canonical: "/how-we-work/" },
};

export default function HowWeWorkPage() {
  return (
    <>
      <PageIntro
        title="How we work"
        lead="Every project moves through six stages, starting with the problem you want solved."
      />
      <Container className="pt-12 pb-section">
        <StageList />
      </Container>
      <ContactBand />
    </>
  );
}
