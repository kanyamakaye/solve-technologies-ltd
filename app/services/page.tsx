import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ServiceNav } from "@/components/service-nav";
import { ButtonLink, Container, CtaBanner, PageHero } from "@/components/ui";
import { photos, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software development and customization, data processing, IT infrastructure and hosting, systems analysis and design, web development, research and development, and software distribution.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={photos.servers}
        crumb="Services"
        title="Core business activities and services"
        intro="SOLVE TECHNOLOGIES LTD operates across seven technology business areas, as reflected in its official company registration with the Rwanda Development Board."
      />

      <ServiceNav />

      <Container className="divide-y divide-line">
        {services.map((s) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-title`}
            className="grid scroll-mt-30 gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-7">
              <Icon name={s.icon} className="h-8 w-8 text-brand-600" />
              <h2
                id={`${s.slug}-title`}
                className="mt-4 font-display text-2xl leading-tight font-bold text-balance text-navy-900 sm:text-3xl"
              >
                {s.title}
              </h2>
              <p className="mt-4 leading-relaxed text-muted sm:text-lg">{s.intro}</p>
              <p className="mt-4 leading-relaxed font-medium text-navy-900">{s.outcome}</p>
              <div className="mt-7 hidden lg:block">
                <ButtonLink href={`/contact?topic=${s.slug}#enquiry`} variant="secondary">
                  Discuss This Service
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pt-12">
              <h3 className="font-display font-bold text-navy-900">{s.listLabel}</h3>
              <ul className="mt-4 space-y-3">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 leading-snug text-ink">
                    <Icon name="tick" className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 lg:hidden">
                <ButtonLink href={`/contact?topic=${s.slug}#enquiry`} variant="secondary">
                  Discuss This Service
                </ButtonLink>
              </div>
            </div>
          </section>
        ))}
      </Container>

      <CtaBanner
        title="Need a solution tailored to your organization?"
        text="We combine our service areas into integrated solutions that fit your objectives, budget and operating environment."
        secondary={{ href: "/approach", label: "See How We Work" }}
      />
    </>
  );
}
