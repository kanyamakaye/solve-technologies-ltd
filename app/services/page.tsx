import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container, CtaBanner, IconBadge, PageHero } from "@/components/ui";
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
        eyebrow="Our services"
        title="Core business activities and services"
        intro="SOLVE TECHNOLOGIES LTD operates across seven technology business areas, as reflected in its official company registration with the Rwanda Development Board."
      />

      {/* Service index */}
      <section className="border-b border-line bg-white">
        <Container className="py-8">
          <nav aria-label="Services on this page">
            <ul className="flex flex-wrap gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <a
                    href={`#${s.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-navy-900 transition-colors hover:border-brand-500 hover:text-brand-600"
                  >
                    <span className="font-display text-xs font-bold text-brand-500">{s.number}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      <div className="py-12">
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-title`}
            className="scroll-mt-32 py-12"
          >
            <Container>
              <div
                className={`grid gap-10 rounded-3xl p-8 sm:p-12 lg:grid-cols-12 ${
                  i % 2 ? "bg-paper" : "border border-line bg-white"
                }`}
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <IconBadge name={s.icon} tone={i % 2 ? "leaf" : "brand"} />
                    <span className="font-display text-sm font-bold tracking-widest text-muted">
                      SERVICE {s.number}
                    </span>
                  </div>
                  <h2
                    id={`${s.slug}-title`}
                    className="mt-6 font-display text-2xl leading-tight font-bold text-balance text-navy-900 sm:text-3xl"
                  >
                    {s.title}
                  </h2>
                  <p className="mt-5 leading-relaxed text-muted">{s.intro}</p>
                  <p className="mt-6 border-l-4 border-leaf-500 pl-4 leading-relaxed font-medium text-navy-900">
                    {s.outcome}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <h3 className="text-xs font-bold tracking-[0.18em] text-brand-600 uppercase">
                    {s.listLabel}
                  </h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm font-medium text-ink ring-1 ring-line"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf-50 text-leaf-600">
                          <Icon name="tick" className="h-3 w-3" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Discuss this service with us
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Container>
          </section>
        ))}
      </div>

      <CtaBanner
        title="Need a solution tailored to your organization?"
        text="We combine our service areas into integrated solutions that fit your objectives, budget and operating environment."
      />
    </>
  );
}
