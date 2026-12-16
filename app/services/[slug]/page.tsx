import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/blocks";
import { ButtonLink, Container, PageIntro, TextLink } from "@/components/ui";
import { enquireHref, getService, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.answer ?? service.summary,
    alternates: { canonical: `/services/${service.slug}/` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <>
      <PageIntro title={service.name} lead={service.answer ?? service.summary} />

      <Container className="py-section">
        <div className="grid gap-16 lg:grid-cols-2">
          <section aria-labelledby="includes-title">
            <h2 id="includes-title" className="text-h2">
              What this includes
            </h2>
            <ul className="mt-8 border-t border-line">
              {service.includes.map((item) => (
                <li key={item} className="border-b border-line py-4">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="project-title">
            <h2 id="project-title" className="text-h2">
              How a project runs
            </h2>
            <p className="mt-6 max-w-measure text-muted">
              Every project moves through six stages, from understanding your need to improving the
              solution after launch.
            </p>
            <p className="mt-6">
              <TextLink href="/how-we-work/">See how we work</TextLink>
            </p>
            <ButtonLink href={enquireHref(service.slug)} className="mt-12">
              Ask about this service
            </ButtonLink>
          </section>
        </div>
      </Container>

      <ContactBand />
    </>
  );
}
