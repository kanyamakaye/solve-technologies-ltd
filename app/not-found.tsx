import type { Metadata } from "next";
import { Accent, ButtonLink, PageHero } from "@/components/ui";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <PageHero
      eyebrow="Error 404"
      title={
        <>
          We can&apos;t find <Accent dark>that page</Accent>
        </>
      }
      lead="The address may have changed. Go to our services or contact us."
    >
      <ButtonLink href={routes.services}>Our services</ButtonLink>
      <ButtonLink href={routes.contact} variant="outlineDark">
        Contact us
      </ButtonLink>
    </PageHero>
  );
}
