import type { Metadata } from "next";
import { Container, TextLink } from "@/components/ui";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Container className="py-section">
      <h1 className="max-w-[20ch] text-h1">We can&apos;t find that page</h1>
      <p className="mt-6 max-w-measure text-lead text-muted">
        The address may have changed. Go to <TextLink href={routes.services}>Services</TextLink> or{" "}
        <TextLink href={routes.contact}>contact us</TextLink>.
      </p>
    </Container>
  );
}
