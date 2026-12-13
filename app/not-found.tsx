import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-paper py-32">
      <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
      <Container className="relative text-center">
        <p className="font-display text-7xl font-extrabold text-brand-500">404</p>
        <h1 className="mt-6 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
          This page could not be found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The page you are looking for may have moved or no longer exists.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact Us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
