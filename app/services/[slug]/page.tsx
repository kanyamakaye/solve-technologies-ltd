import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/sections/contact-band";
import { QuestionList } from "@/components/sections/question-list";
import { ServiceList } from "@/components/sections/service-list";
import { BulletList } from "@/components/sections/stage-list";
import { ButtonLink, Container, PageIntro, Section, TextLink } from "@/components/ui";
import { company } from "@/content/company";
import { stages } from "@/content/process";
import { getService, services } from "@/content/services";
import { enquireHref, routes, serviceHref } from "@/lib/routes";
import { siteUrl } from "@/lib/config";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.answer ?? service.summary,
    alternates: { canonical: serviceHref(service.slug) },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const related = service.related.map(getService).filter((s) => s !== undefined);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.intro,
    url: new URL(serviceHref(service.slug), siteUrl).toString(),
    areaServed: "Rwanda",
    provider: { "@type": "Organization", name: company.name, telephone: company.phone },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <PageIntro title={service.name} lead={service.answer ?? service.summary} />
      <Container className="pt-8">
        <p className="max-w-measure">{service.intro}</p>
        <ButtonLink href={enquireHref(service.slug)} className="mt-8">
          Ask about this service
        </ButtonLink>
      </Container>

      <Section aria-labelledby="includes-title">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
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
          </div>
          <div>
            <h2 className="text-h2">Is this right for you?</h2>
            <p className="mt-4 text-muted">This service is a good fit when:</p>
            <BulletList items={service.suitedTo} className="mt-6" />
          </div>
        </div>
      </Section>

      <Section tone="mist" aria-labelledby="receive-title">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 id="receive-title" className="text-h2">
              What you receive
            </h2>
            <BulletList items={service.deliverables} className="mt-8" />
          </div>
          <div>
            <h2 className="text-h2">How a project runs</h2>
            <p className="mt-4 max-w-measure text-muted">
              Every project moves through six stages, from understanding your need to improving the
              solution after launch.
            </p>
            <ol className="mt-6 space-y-2">
              {stages.map((s, i) => (
                <li key={s.name} className="flex gap-4">
                  <span className="w-4 font-semibold text-leaf">{i + 1}</span>
                  {s.name}
                </li>
              ))}
            </ol>
            <p className="mt-6">
              <TextLink href={routes.howWeWork}>See how we work</TextLink>
            </p>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="questions-title">
        <h2 id="questions-title" className="text-h2">
          Common questions
        </h2>
        <div className="mt-8 max-w-[50rem]">
          <QuestionList items={service.questions} />
        </div>
      </Section>

      {related.length > 0 && (
        <Section aria-labelledby="related-title" className="pt-0">
          <h2 id="related-title" className="text-h2">
            Related services
          </h2>
          <div className="mt-8">
            <ServiceList items={related} />
          </div>
        </Section>
      )}

      <ContactBand
        title={`Talk to us about ${service.name.toLowerCase()}`}
        text="Describe what you need in a few sentences and we will reply by email."
        href={enquireHref(service.slug)}
        action="Ask about this service"
      />
    </>
  );
}
