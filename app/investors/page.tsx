import type { Metadata } from "next";
import Image from "next/image";
import { Icon, type IconName } from "@/components/icons";
import { AtAGlance, CapabilityHub } from "@/components/infographics";
import { ButtonLink, Container, PageHero, SectionHeading } from "@/components/ui";
import { company, objectives, photos, registration, targetMarkets } from "@/lib/site";

export const metadata: Metadata = {
  title: "Investors",
  description:
    "Investor overview of SOLVE TECHNOLOGIES LTD: a diversified technology business model, integrated capabilities, strategic growth horizons and governance.",
};

const thesis: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Rising demand for digital transformation",
    text: "Businesses and public institutions increasingly depend on digital systems. We are positioned to serve that demand across the economy.",
    icon: "chart",
  },
  {
    title: "Integrated, multidisciplinary capabilities",
    text: "Seven registered business areas let us deliver complete solutions rather than isolated services, which deepens client relationships.",
    icon: "layers",
  },
  {
    title: "Diversified revenue model",
    text: "Project delivery, recurring hosting and maintenance, software distribution and R&D create multiple, complementary income streams.",
    icon: "briefcase",
  },
  {
    title: "Accountable governance",
    text: "A private company limited by shares, registered with RDB and committed to transparency, accountability and regulatory compliance.",
    icon: "shield",
  },
];

const streams: { title: string; type: string; icon: IconName; items: string[]; bar: string }[] = [
  {
    title: "Solution delivery",
    type: "Project-based",
    icon: "code",
    items: ["Custom software development", "Web & database platforms", "Systems analysis & design"],
    bar: "bg-brand-600",
  },
  {
    title: "Managed services",
    type: "Recurring",
    icon: "server",
    items: ["Hosting & infrastructure", "Software maintenance", "Data processing & management"],
    bar: "bg-leaf-600",
  },
  {
    title: "Software distribution",
    type: "Product & licensing",
    icon: "package",
    items: ["Wholesale software supply", "Licensing arrangements", "Productivity software"],
    bar: "bg-navy-700",
  },
  {
    title: "Innovation pipeline",
    type: "Research & development",
    icon: "flask",
    items: ["Emerging technology research", "New solution development", "Technology experimentation"],
    bar: "bg-brand-700",
  },
];

const horizons = [
  { name: "Horizon 1", title: "Build the foundation", items: objectives.slice(0, 3), color: "bg-brand-600" },
  { name: "Horizon 2", title: "Deepen & partner", items: objectives.slice(3, 6), color: "bg-leaf-600" },
  { name: "Horizon 3", title: "Scale & expand reach", items: objectives.slice(6, 9), color: "bg-navy-700" },
];

const keyRegistration = registration.filter((r) =>
  ["Legal Structure", "Registration Authority", "Registration Date", "Company Code / TIN", "Financial Year"].includes(r.label),
);

export default function InvestorsPage() {
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent("Investor enquiry – SOLVE TECHNOLOGIES LTD")}`;

  return (
    <>
      <PageHero
        image={photos.meeting}
        crumb="Investors"
        title="Invest in a growing technology partner from Rwanda"
        intro="SOLVE TECHNOLOGIES LTD combines software engineering, data, infrastructure and research capabilities in one integrated business built to grow with the digital economy."
      />

      {/* At a glance */}
      <AtAGlance />

      {/* Investment thesis */}
      <section className="py-20">
        <Container>
          <SectionHeading
            title="Why SOLVE TECHNOLOGIES LTD"
            intro="Four reasons our business model is built for durable, long-term value creation."
          />
          <ul className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {thesis.map((t) => (
              <li key={t.title} className="flex gap-5">
                <Icon name={t.icon} className="mt-0.5 h-7 w-7 shrink-0 text-brand-600" />
                <div>
                  <h3 className="font-display text-lg leading-snug font-bold text-navy-900">{t.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Business model infographic */}
      <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-24">
        <Container className="relative">
          <SectionHeading
            tone="dark"
            align="center"
            title="Four complementary revenue streams"
            intro="Our registered activities combine one-off project income with recurring services, product distribution and an innovation pipeline."
          />
          <figure aria-label="Revenue streams" className="mt-16">
            <div className="mx-auto mb-6 flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3 shadow-xl">
              <Image src="/mark.png" alt="" width={32} height={32} className="h-8 w-8" />
              <span className="font-display text-sm font-extrabold text-navy-900">SOLVE TECHNOLOGIES LTD</span>
            </div>
            <div className="mx-auto hidden h-8 w-[75%] border-x-2 border-t-2 border-dashed border-white/25 lg:block" aria-hidden="true" />
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {streams.map((s) => (
                <li key={s.title} className="overflow-hidden rounded-2xl bg-white">
                  <div className={`h-1.5 ${s.bar}`} />
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${s.bar}`}>
                        <Icon name={s.icon} className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-muted">
                        {s.type}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-navy-900">{s.title}</h3>
                    <ul className="mt-3 space-y-2">
                      {s.items.map((it) => (
                        <li key={it} className="flex items-center gap-2 text-sm text-muted">
                          <Icon name="tick" className="h-3.5 w-3.5 text-leaf-600" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </figure>
        </Container>
      </section>

      {/* Capability ecosystem */}
      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              title="One company, seven connected business areas"
              intro="Each capability strengthens the others: systems design leads to development, development to hosting and maintenance, and research feeds new solutions back into the portfolio."
            />
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "Cross-selling across the full technology lifecycle",
                "Long-term client relationships through recurring services",
                "Flexibility to serve SMEs, corporates and the public sector",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 font-medium text-navy-900">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-leaf-50 text-leaf-600">
                    <Icon name="tick" className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <CapabilityHub />
        </Container>
      </section>

      {/* Market reach infographic */}
      <section className="bg-paper py-16 sm:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <figure aria-label="Market expansion path" className="relative mx-auto aspect-square w-full max-w-[480px]">
            <div className="absolute inset-0 flex items-start justify-center rounded-full border-2 border-dashed border-navy-700/25 bg-white/60 pt-[6%]">
              <span className="rounded-full bg-navy-700 px-3 py-1 text-xs font-bold text-white">International markets</span>
            </div>
            <div className="absolute inset-[16%] flex items-start justify-center rounded-full border-2 border-leaf-500/40 bg-leaf-50 pt-[7%]">
              <span className="rounded-full bg-leaf-600 px-3 py-1 text-xs font-bold text-white">Regional markets</span>
            </div>
            <div className="absolute inset-[33%] flex flex-col items-center justify-center rounded-full bg-linear-to-br from-brand-500 to-brand-700 text-center text-white shadow-xl">
              <Icon name="pin" className="h-6 w-6" />
              <span className="mt-1 font-display text-sm font-extrabold">Rwanda</span>
              <span className="text-[0.7rem] text-white/80">Kigali HQ</span>
            </div>
          </figure>
          <div>
            <SectionHeading
              title="Rooted in Rwanda, built to expand"
              intro="We are establishing our presence in Rwanda's technology sector first, then pursuing opportunities in regional and international markets."
            />
            <p className="mt-8 text-sm font-semibold text-navy-900">Target client segments</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {targetMarkets.map((m) => (
                <li key={m.title} className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-navy-900 ring-1 ring-line">
                  <Icon name={m.icon} className="h-3.5 w-3.5 text-brand-500" />
                  {m.title}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Growth horizons */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            align="center"
            title="Our nine strategic objectives in three growth horizons"
          />
          <ol className="relative mt-16 grid gap-6 lg:grid-cols-3">
            <span className="absolute top-6 right-[16%] left-[16%] hidden h-1 rounded-full bg-linear-to-r from-brand-500 via-leaf-500 to-navy-700 lg:block" aria-hidden="true" />
            {horizons.map((h, hi) => (
              <li key={h.name} className="relative">
                <div className="flex flex-col items-center text-center">
                  <span className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full font-display font-bold text-white ring-8 ring-white ${h.color}`}>
                    {hi + 1}
                  </span>
                  <p className="mt-4 text-sm font-semibold text-muted">{h.name}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-navy-900">{h.title}</h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {h.items.map((o) => (
                    <li key={o} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-sm leading-relaxed text-ink">
                      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${h.color}`} />
                      {o}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Governance + CTA */}
      <section className="pb-24">
        <Container>
          <div className="grid overflow-hidden rounded-3xl bg-navy-900 lg:grid-cols-2">
            <div className="px-6 py-10 sm:p-14">
              <SectionHeading
                tone="dark"
                title="Transparent, registered, accountable"
              />
              <dl className="mt-8 divide-y divide-white/10 text-sm">
                {keyRegistration.map((r) => (
                  <div key={r.label} className="flex justify-between gap-6 py-3">
                    <dt className="text-white/60">{r.label}</dt>
                    <dd className="text-right font-medium text-white">{r.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-6 py-3">
                  <dt className="text-white/60">CEO & Board Chairperson</dt>
                  <dd className="text-right font-medium text-white">{company.ceo}</dd>
                </div>
              </dl>
            </div>
            <div className="relative flex flex-col justify-center overflow-hidden bg-linear-to-br from-brand-600 to-brand-700 px-6 py-10 sm:p-14">
              <div className="relative">
                <h2 className="font-display text-3xl font-bold text-balance text-white">
                  Let&apos;s discuss the opportunity
                </h2>
                <p className="mt-4 text-white/80">
                  We welcome conversations with investors, development partners
                  and strategic collaborators. Request our company profile or
                  schedule a meeting with our leadership.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={mailto}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-brand-50"
                  >
                    <Icon name="mail" className="h-4 w-4" />
                    Request Investor Information
                  </a>
                  <ButtonLink href="/contact" variant="ghost-dark">
                    Contact Us
                  </ButtonLink>
                </div>
                <p className="mt-6 flex items-center gap-2 text-sm text-white/80">
                  <Icon name="phone" className="h-4 w-4" />
                  {company.phone}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
