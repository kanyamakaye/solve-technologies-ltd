import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/icons";
import { Container, CtaBanner, PageHero, SectionHeading } from "@/components/ui";
import {
  company,
  mission,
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

// The CEO and chairperson are introduced in the leadership section below.
const registrationDetails = registration.filter((r) => r.value !== company.ceo);

const commitments = [
  "Transparency and accountability",
  "Legal and regulatory compliance",
  "Data confidentiality",
  "Responsible information management",
  "Cybersecurity awareness",
  "Efficient use of resources",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={photos.kigali}
        crumb="About"
        title={
          <>
            Delivering technology that solves{" "}
            <span className="whitespace-nowrap">real-world</span> challenges
          </>
        }
        intro="A privately owned Rwandan technology company focused on software, data, systems and infrastructure solutions that help organizations operate better and grow sustainably."
      />

      {/* Overview */}
      <section className="py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading title="Who we are" />
            <div className="mt-8 space-y-5 leading-relaxed text-muted">
              {overview.slice(0, 3).map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-2xl bg-brand-50 p-6 sm:p-8 lg:sticky lg:top-28">
              <Image src="/logo.png" alt={company.name} width={1400} height={412} className="h-auto w-full mix-blend-multiply" />
              <dl className="mt-8 space-y-4 text-sm">
                {registrationDetails.map((r) => (
                  <div key={r.label} className="grid grid-cols-5 gap-4">
                    <dt className="col-span-2 text-muted">{r.label}</dt>
                    <dd className="col-span-3 min-w-0 font-medium break-words text-navy-900">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className="bg-brand-700 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <article>
            <h2 className="font-display text-3xl font-bold text-white">Our vision</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/90">{vision}</p>
          </article>
          <article>
            <h2 className="font-display text-3xl font-bold text-white">Our mission</h2>
            {mission.map((m) => (
              <p key={m.slice(0, 32)} className="mt-5 text-lg leading-relaxed text-white/90">
                {m}
              </p>
            ))}
          </article>
        </Container>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="What we stand for"
            intro="Six principles guide how we work with clients, partners and each other."
          />
          <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <li key={v.title}>
                <Icon name={v.icon} className="h-7 w-7 text-brand-600" />
                <h3 className="mt-4 font-display text-xl font-bold text-navy-900">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Leadership, governance & responsibility */}
      <section className="bg-brand-50 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              title="Responsible leadership, accountable growth"
              intro="We are a private company limited by shares under the laws governing companies in Rwanda, led by a Chief Executive Officer who also chairs the Board."
            />
            <div className="mt-8">
              <p className="font-display text-lg font-bold text-navy-900 min-[360px]:text-xl">{company.ceo}</p>
              <p className="mt-1 text-muted">Chief Executive Officer and Chairperson of the Board</p>
            </div>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-navy-900">Our commitments</h3>
            <p className="mt-3 leading-relaxed text-muted">
              We aim to contribute to a more digitally enabled society through
              responsible technology development and professional conduct.
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {commitments.map((t) => (
                <li key={t} className="flex items-start gap-3 leading-snug font-medium text-ink">
                  <Icon name="tick" className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
