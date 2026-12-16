import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/sections/contact-band";
import { CheckList } from "@/components/sections/feature-grid";
import { QuestionList } from "@/components/sections/question-list";
import { ServiceCards } from "@/components/sections/service-cards";
import { Accent, ButtonLink, IconTile, PageHero, Section, SectionHeader, TextLink } from "@/components/ui";
import { company } from "@/content/company";
import { stages } from "@/content/process";
import { getService, services } from "@/content/services";
import { siteUrl } from "@/lib/config";
import { enquireHref, routes, serviceHref } from "@/lib/routes";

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
      <PageHero eyebrow="Services" title={service.name} lead={service.answer ?? service.summary}>
        <ButtonLink href={enquireHref(service.slug)}>Ask about this service</ButtonLink>
        <ButtonLink href={routes.services} variant="outlineDark">
          All services
        </ButtonLink>
      </PageHero>

      {/* Overview and inclusions */}
      <Section aria-labelledby="overview-title">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <IconTile name={service.icon} size="lg" />
            <h2 id="overview-title" className="mt-6 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Overview
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{service.intro}</p>
            <h3 className="mt-10 text-xl font-extrabold text-ink">Is this right for you?</h3>
            <p className="mt-2 text-muted">This service is a good fit when:</p>
            <CheckList items={service.suitedTo} className="mt-5" />
          </div>
          <div className="self-start rounded-3xl border border-line bg-paper p-7 sm:p-9">
            <h2 className="text-2xl font-extrabold text-ink">What this includes</h2>
            <CheckList items={service.includes} className="mt-6" />
            <ButtonLink href={enquireHref(service.slug)} className="mt-8 w-full sm:w-auto">
              Discuss your needs
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* Deliverables and process */}
      <section className="bg-space on-dark py-20 text-white sm:py-24" aria-labelledby="receive-title">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              id="receive-title"
              dark
              align="left"
              eyebrow="What you receive"
              title={
                <>
                  Clear results at <Accent dark>every step</Accent>
                </>
              }
            />
            <CheckList items={service.deliverables} dark className="mt-8" />
          </div>
          <div className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10 sm:p-9">
            <h2 className="text-2xl font-extrabold">How a project runs</h2>
            <p className="mt-3 text-slate-300">
              Every project moves through six stages, from understanding your need to improving the
              solution after launch.
            </p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2">
              {stages.map((s, i) => (
                <li key={s.name} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3">
                  <span className="font-heading text-lg font-black text-leaf-400">{i + 1}</span>
                  <span className="font-semibold">{s.name}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <TextLink href={routes.howWeWork} dark>
                See how we work
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Questions */}
      <Section tone="paper" aria-labelledby="questions-title">
        <SectionHeader
          id="questions-title"
          eyebrow="Questions"
          title={
            <>
              Common <Accent>questions</Accent>
            </>
          }
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <QuestionList items={service.questions} />
        </div>
      </Section>

      {/* Related */}
      {related.length > 0 && (
        <Section aria-labelledby="related-title">
          <SectionHeader
            id="related-title"
            eyebrow="Related services"
            title={
              <>
                Often combined <Accent>with this service</Accent>
              </>
            }
          />
          <div className="mt-12">
            <ServiceCards items={related} />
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
