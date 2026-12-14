import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/icons";
import { StatsBand, CapabilityGrid } from "@/components/infographics";
import { ButtonLink, Container, PageHero, SectionHeading } from "@/components/ui";
import { company, objectives, photos, registration } from "@/lib/site";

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

const streams: { title: string; type: string; icon: IconName; items: string[] }[] = [
  {
    title: "Solution delivery",
    type: "Project-based",
    icon: "code",
    items: ["Custom software development", "Web & database platforms", "Systems analysis & design"],
  },
  {
    title: "Managed services",
    type: "Recurring",
    icon: "server",
    items: ["Hosting & infrastructure", "Software maintenance", "Data processing & management"],
  },
  {
    title: "Software distribution",
    type: "Product & licensing",
    icon: "package",
    items: ["Wholesale software supply", "Licensing arrangements", "Productivity software"],
  },
  {
    title: "Innovation pipeline",
    type: "Research & development",
    icon: "flask",
    items: ["Emerging technology research", "New solution development", "Technology experimentation"],
  },
];

const horizons = [
  { name: "Horizon 1", title: "Build the foundation", items: objectives.slice(0, 3) },
  { name: "Horizon 2", title: "Deepen & partner", items: objectives.slice(3, 6) },
  { name: "Horizon 3", title: "Scale & expand reach", items: objectives.slice(6, 9) },
];

const keyRegistration = registration.filter((r) =>
  ["Legal Structure", "Registration Authority", "Registration Date", "Company Code / TIN", "Chief Executive Officer", "Financial Year"].includes(r.label),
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
      <StatsBand />

      {/* Investment thesis */}
      <section className="py-16 sm:py-24">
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
      <section className="bg-brand-700 py-16 sm:py-24">
        <Container>
          <SectionHeading
            tone="dark"
            title="Four complementary revenue streams"
            intro="Our registered activities combine one-off project income with recurring services, product distribution and an innovation pipeline."
          />
          <ul className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {streams.map((s) => (
              <li key={s.title} className="rounded-2xl bg-white p-6">
                <Icon name={s.icon} className="h-7 w-7 text-brand-600" />
                <h3 className="mt-4 font-display text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="mt-1 text-sm font-semibold text-leaf-600">{s.type}</p>
                <ul className="mt-4 space-y-2">
                  {s.items.map((it) => (
                    <li key={it} className="text-sm leading-snug text-muted">
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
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
            <ul className="mt-8 space-y-3">
              {[
                "Cross-selling across the full technology lifecycle",
                "Long-term client relationships through recurring services",
                "Flexibility to serve SMEs, corporates and the public sector",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 font-medium text-navy-900">
                  <Icon name="tick" className="h-4 w-4 shrink-0 text-leaf-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <CapabilityGrid />
        </Container>
      </section>

      {/* Market reach infographic */}
      <section className="bg-brand-50 py-16 sm:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <figure aria-label="Market expansion path" className="relative mx-auto aspect-square w-full max-w-[480px]">
            <div className="absolute inset-0 flex items-start justify-center rounded-full bg-white pt-[6%]">
              <span className="rounded-full bg-navy-700 px-3 py-1 text-xs font-bold text-white">International markets</span>
            </div>
            <div className="absolute inset-[16%] flex items-start justify-center rounded-full bg-brand-100 pt-[7%]">
              <span className="rounded-full bg-leaf-600 px-3 py-1 text-xs font-bold text-white">Regional markets</span>
            </div>
            <div className="absolute inset-[33%] flex flex-col items-center justify-center rounded-full bg-brand-700 text-center text-white">
              <Icon name="pin" className="h-6 w-6" />
              <span className="mt-1 font-display text-sm font-extrabold">Rwanda</span>
              <span className="text-xs text-white/90">Kigali HQ</span>
            </div>
          </figure>
          <div>
            <SectionHeading
              title="Rooted in Rwanda, built to expand"
              intro="We are establishing our presence in Rwanda's technology sector first, then pursuing opportunities in regional and international markets."
            />
          </div>
        </Container>
      </section>

      {/* Growth horizons */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="Our nine strategic objectives in three growth horizons"
          />
          <ol className="mt-10 grid gap-10 sm:mt-12 lg:grid-cols-3 lg:gap-12">
            {horizons.map((h) => (
              <li key={h.name}>
                <p className="text-sm font-semibold text-brand-600">{h.name}</p>
                <h3 className="mt-1 font-display text-xl font-bold text-navy-900">{h.title}</h3>
                <ul className="mt-5 space-y-4">
                  {h.items.map((o) => (
                    <li key={o} className="leading-relaxed text-muted">
                      {o}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Governance + contact */}
      <section className="bg-brand-50 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              title="Let's discuss the opportunity"
              intro="We welcome conversations with investors, development partners and strategic collaborators. Request our company profile or schedule a meeting with our leadership."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={mailto}>Request Investor Information</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact Us
              </ButtonLink>
            </div>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-navy-900">Governance and registration</h3>
            <dl className="mt-5 space-y-4">
              {keyRegistration.map((r) => (
                <div key={r.label} className="flex justify-between gap-6">
                  <dt className="text-muted">{r.label}</dt>
                  <dd className="min-w-0 text-right font-medium text-navy-900">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}
