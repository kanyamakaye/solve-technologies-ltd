import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import {
  AtAGlance,
  CapabilityHub,
  LifecycleWheel,
  ValueChain,
} from "@/components/infographics";
import {
  ButtonLink,
  Container,
  ContactStrip,
  IconBadge,
  SectionHeading,
} from "@/components/ui";
import {
  company,
  mission,
  photos,
  positioning,
  services,
  targetMarkets,
  vision,
} from "@/lib/site";

const heroPoints = [
  "Custom software & web platforms",
  "Data processing & database solutions",
  "Systems design & IT infrastructure",
];

const investorStats = [
  { value: "4", label: "Complementary revenue streams" },
  { value: "7", label: "Integrated business areas" },
  { value: "3", label: "Strategic growth horizons" },
  { value: "9", label: "Target client segments" },
];

export default function HomePage() {
  return (
    <>
      {/* ───────────────── Hero ───────────────── */}
      <section className="relative overflow-hidden bg-navy-900">
        <Image
          src={photos.team.src}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-navy-950/95 via-navy-900/85 to-navy-900/40"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />

        <Container className="relative grid items-center gap-12 pt-20 pb-32 sm:pt-28 sm:pb-36 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ul className="flex flex-wrap gap-2">
              {company.sectors.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85 ring-1 ring-white/15 backdrop-blur"
                >
                  {s}
                </li>
              ))}
            </ul>
            <h1 className="mt-7 font-display text-4xl leading-[1.1] font-extrabold text-balance text-white sm:text-5xl lg:text-6xl">
              Technology solutions for a{" "}
              <span className="bg-linear-to-r from-brand-500 to-leaf-500 bg-clip-text text-transparent">
                smarter digital future
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-white/80">
              We design, build and integrate reliable software, data and
              infrastructure solutions that help businesses, institutions and
              communities in Rwanda and beyond work better.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start a Project</ButtonLink>
              <ButtonLink href="/services" variant="ghost-dark">
                Our Services
              </ButtonLink>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative ml-auto max-w-sm rounded-3xl bg-white/95 p-8 shadow-2xl backdrop-blur">
              <Image
                src="/mark.png"
                alt=""
                width={512}
                height={512}
                priority
                className="mx-auto h-32 w-32"
              />
              <p className="mt-5 text-center font-display text-sm font-bold text-navy-900">
                {company.tagline}
              </p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm text-ink">
                {heroPoints.map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-50 text-leaf-600">
                      <Icon name="tick" className="h-3.5 w-3.5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────────── Key facts ───────────────── */}
      <section className="relative z-10 -mt-20">
        <Container>
          <AtAGlance />
        </Container>
      </section>

      {/* ───────────────── Who we are ───────────────── */}
      <section className="py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A trusted technology partner, built in Kigali"
              intro="We are a privately owned technology company incorporated in the Republic of Rwanda. We translate client requirements into practical, reliable, scalable and efficient technology solutions."
            />
            <p className="mt-5 leading-relaxed text-muted">
              Our work spans software applications, database solutions,
              web-based platforms, integrated computer systems and data
              management, all supporting efficiency, innovation, productivity
              and sustainable growth.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="secondary">
                More About Us
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-5">
            <article className="relative overflow-hidden rounded-2xl bg-navy-900 p-8">
              <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
              <div className="relative flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-leaf-500 text-white">
                  <Icon name="eye" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">Our Vision</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{vision}</p>
                </div>
              </div>
            </article>
            <article className="rounded-2xl border border-line bg-paper p-8">
              <div className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white">
                  <Icon name="target" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-navy-900">Our Mission</h3>
                  <p className="mt-2 leading-relaxed text-muted">{mission[0]}</p>
                </div>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* ───────────────── Services ───────────────── */}
      <section className="relative bg-paper py-24">
        <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
        <Container className="relative">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="What we do"
              title="End-to-end technology services"
              intro="Seven registered business areas covering the full lifecycle of your digital systems."
            />
            <div className="shrink-0">
              <ButtonLink href="/services" variant="secondary">
                All Services
              </ButtonLink>
            </div>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-xl hover:shadow-navy-900/5"
                >
                  <div className="flex items-center justify-between">
                    <IconBadge name={s.icon} />
                    <span className="font-display text-sm font-bold text-brand-500/50">
                      {s.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display leading-snug font-bold text-navy-900">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">
                    Learn more
                    <Icon
                      name="arrowRight"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="flex h-full flex-col justify-between rounded-2xl bg-linear-to-br from-brand-500 to-brand-700 p-6 text-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <Icon name="phone" />
                  </span>
                  <h3 className="mt-5 font-display font-bold">Not sure where to start?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    Share your challenge and we will help you choose the right
                    technology approach.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                  Talk to our team
                  <Icon name="arrowRight" className="h-4 w-4" />
                </span>
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      {/* ───────────────── Capabilities & value chain ───────────────── */}
      <section className="py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="hidden sm:block">
              <CapabilityHub />
            </div>
            <div>
              <SectionHeading
                eyebrow="Integrated capabilities"
                title="Everything your digital systems need, under one roof"
                intro="Our capabilities connect: we analyze and design your systems, build the software and databases, host and maintain them, and keep improving them through research and development."
              />
              <ul className="mt-8 space-y-3">
                {[
                  "One accountable partner across the full lifecycle",
                  "Solutions aligned with your business objectives",
                  "Scalable systems that grow with your organization",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-sm font-medium text-navy-900">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-50 text-leaf-600">
                      <Icon name="tick" className="h-3.5 w-3.5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-20">
            <h3 className="mb-6 text-center text-xs font-bold tracking-[0.18em] text-brand-600 uppercase">
              How we turn challenges into results
            </h3>
            <ValueChain />
          </div>
        </Container>
      </section>

      {/* ───────────────── How we work ───────────────── */}
      <section className="relative bg-paper py-24">
        <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
        <Container className="relative">
          <SectionHeading
            align="center"
            eyebrow="How we work"
            title="A proven path from requirements to results"
            intro="A clear understanding of business needs, proper planning, technical execution and continuous improvement."
          />
          <div className="mt-14">
            <LifecycleWheel />
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/approach" variant="secondary">
              Explore Our Approach
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ───────────────── Why us ───────────────── */}
      <section className="relative overflow-hidden bg-navy-900 py-24">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <Container className="relative grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              tone="dark"
              eyebrow="Why Solve Technologies"
              title="A partner that understands both technology and business"
              intro="We combine software engineering, systems design, data processing, infrastructure and research capabilities to deliver solutions that fit your organization."
            />
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10 lg:block">
              <Image
                src={photos.servers.src}
                alt={photos.servers.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy-950/70 to-transparent" aria-hidden="true" />
            </div>
          </div>
          <ul className="space-y-4 lg:col-span-7">
            {positioning.map((p, i) => (
              <li
                key={p.title}
                className="flex gap-5 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:bg-white/[0.08]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-leaf-500/15 text-leaf-500">
                  <Icon name={p.icon} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    <span className="mr-2 text-leaf-500">{String(i + 1).padStart(2, "0")}</span>
                    {p.title}
                  </h3>
                  <p className="mt-1 leading-relaxed text-white/70">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ───────────────── Who we serve ───────────────── */}
      <section className="py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Who we serve"
            title="Supporting organizations at every stage of digital growth"
            intro="From initial technology planning to software development and systems integration."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {targetMarkets.map((m) => (
              <li
                key={m.title}
                className="flex items-center gap-4 rounded-xl border border-line bg-white p-5 transition hover:border-brand-500/40 hover:shadow-md"
              >
                <IconBadge name={m.icon} size="sm" />
                <span className="text-sm font-semibold text-navy-900">{m.title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ───────────────── Investors ───────────────── */}
      <section>
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-navy-900">
            <Image
              src={photos.meeting.src}
              alt=""
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-linear-to-r from-navy-950 via-navy-900/95 to-navy-900/75"
              aria-hidden="true"
            />
            <div className="relative grid gap-10 p-8 sm:p-14 lg:grid-cols-2 lg:items-center">
              <div>
                <SectionHeading
                  tone="dark"
                  eyebrow="For investors & partners"
                  title="Grow with Rwanda's digital economy"
                  intro="A diversified technology business with integrated capabilities, recurring service potential and a clear roadmap toward regional and international markets."
                />
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/investors">Investor Overview</ButtonLink>
                  <ButtonLink href="/partnerships" variant="ghost-dark">
                    Partner With Us
                  </ButtonLink>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-4">
                {investorStats.map((s) => (
                  <li key={s.label} className="rounded-2xl bg-navy-950/60 p-6 ring-1 ring-white/15">
                    <p className="font-display text-4xl font-extrabold text-white">{s.value}</p>
                    <p className="mt-1 text-sm text-white/75">{s.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <ContactStrip phone={company.phone} phoneHref={company.phoneHref} />
    </>
  );
}
