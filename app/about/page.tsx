import type { Metadata } from "next";
import Image from "next/image";
import { Icon, type IconName } from "@/components/icons";
import { Container, CtaBanner, IconBadge, PageHero, SectionHeading } from "@/components/ui";
import {
  company,
  mission,
  objectives,
  overview,
  photos,
  registration,
  values,
  vision,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SOLVE TECHNOLOGIES LTD: our company overview, vision, mission, core values, leadership, corporate governance and strategic objectives.",
};

const governance: { label: string; icon: IconName }[] = [
  { label: "Responsible management", icon: "settings" },
  { label: "Transparency", icon: "eye" },
  { label: "Accountability", icon: "shield" },
  { label: "Regulatory compliance", icon: "file" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={photos.kigali}
        crumb="About"
        eyebrow="About us"
        title="Delivering technology that solves real-world challenges"
        intro="A privately owned Rwandan technology company focused on software, data, systems and infrastructure solutions that help organizations operate better and grow sustainably."
      />

      {/* Overview */}
      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Company overview" title="Who we are" />
            <div className="mt-8 space-y-5 leading-relaxed text-muted">
              {overview.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="sticky top-32 rounded-2xl border border-line bg-paper p-8">
              <Image src="/logo.png" alt={company.name} width={1400} height={412} className="h-auto w-full" />
              <dl className="mt-8 divide-y divide-line text-sm">
                {registration.map((r) => (
                  <div key={r.label} className="grid grid-cols-5 gap-4 py-3">
                    <dt className="col-span-2 text-muted">{r.label}</dt>
                    <dd className="col-span-3 font-medium text-navy-900">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className="relative overflow-hidden bg-navy-900 py-24">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <Container className="relative grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white/5 p-10 ring-1 ring-white/10">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-leaf-500 text-white">
              <Icon name="eye" className="h-7 w-7" />
            </span>
            <h2 className="mt-8 font-display text-3xl font-bold text-white">Our Vision</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">{vision}</p>
          </article>
          <article className="rounded-3xl bg-white/5 p-10 ring-1 ring-white/10">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white">
              <Icon name="target" className="h-7 w-7" />
            </span>
            <h2 className="mt-8 font-display text-3xl font-bold text-white">Our Mission</h2>
            {mission.map((m) => (
              <p key={m.slice(0, 32)} className="mt-5 text-lg leading-relaxed text-white/75">
                {m}
              </p>
            ))}
          </article>
        </Container>
      </section>

      {/* Values */}
      <section className="py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Core values"
            title="What we stand for"
            intro="Six principles guide how we work with clients, partners and each other."
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.title} className="rounded-2xl border border-line p-8 transition hover:border-brand-500/40 hover:shadow-lg hover:shadow-navy-900/5">
                <IconBadge name={v.icon} tone={i % 2 ? "leaf" : "brand"} />
                <h3 className="mt-6 font-display text-xl font-bold text-navy-900">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Leadership & governance */}
      <section className="bg-paper py-24">
        <Container className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-10 shadow-sm ring-1 ring-line">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-navy-900 to-brand-600 text-white">
                <Icon name="user" className="h-9 w-9" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-navy-900">{company.ceo}</h3>
              <ul className="mt-3 space-y-1 text-sm font-medium text-brand-600">
                <li>Chief Executive Officer (CEO)</li>
                <li>Chairperson of the Board</li>
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Provides strategic direction, oversees business operations,
                coordinates organizational activities and ensures the company
                pursues its corporate objectives.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Management & corporate governance"
              title="Responsible leadership, accountable growth"
              intro="SOLVE TECHNOLOGIES LTD is established as a private company limited by shares under the laws governing companies in Rwanda. The company is led by its Chief Executive Officer, who also serves as Chairperson of the Board."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {governance.map(({ label, icon }) => (
                <li key={label} className="flex items-center gap-3 rounded-xl bg-white p-4 ring-1 ring-line">
                  <IconBadge name={icon} size="sm" tone="leaf" />
                  <span className="text-sm font-semibold text-navy-900">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Strategic objectives */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="Strategic objectives"
            title="Where we are going"
            intro="The objectives that shape our growth in Rwanda's technology sector and beyond."
          />
          <ol className="mt-14 grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
            {objectives.map((o, i) => (
              <li key={o} className="flex gap-5 border-t border-line pt-6">
                <span className="font-display text-2xl font-extrabold text-brand-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="leading-relaxed text-ink">{o}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Corporate responsibility */}
      <section className="pb-4">
        <Container>
          <div className="grid gap-10 rounded-3xl border border-line bg-linear-to-br from-leaf-50 to-brand-50 p-10 sm:p-14 lg:grid-cols-2">
            <SectionHeading
              eyebrow="Corporate responsibility"
              title="Technology that advances society"
              intro="We recognize the role of technology in economic development, institutional efficiency and social progress."
            />
            <div className="space-y-5 leading-relaxed text-muted">
              <p>
                Our corporate commitment is centered on responsible technology
                development, professional conduct, efficient use of resources
                and the promotion of digital innovation.
              </p>
              <p>
                We aim to contribute to a more digitally enabled society by
                supporting organizations in adopting appropriate technology
                solutions that improve productivity, information management and
                service delivery.
              </p>
              <ul className="grid gap-3 pt-2 sm:grid-cols-2">
                {[
                  "Data confidentiality",
                  "Responsible information management",
                  "Cybersecurity awareness",
                  "Legal & regulatory compliance",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm font-medium text-navy-900">
                    <Icon name="tick" className="h-4 w-4 text-leaf-600" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
