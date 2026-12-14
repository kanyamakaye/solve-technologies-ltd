import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { ProcessCards, StatsBand } from "@/components/infographics";
import {
  ButtonLink,
  Container,
  ContactStrip,
  IconBadge,
  MarketList,
  SectionHeading,
  SlantPhoto,
} from "@/components/ui";
import { company, mission, photos, services, values, vision } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* ───────────────── Hero ───────────────── */}
      <section className="relative overflow-hidden bg-brand-700">
        <Container className="relative z-10 pt-12 pb-10 sm:pt-16 lg:flex lg:min-h-[36rem] lg:items-center lg:py-20">
          <div className="lg:max-w-[50%]">
            <Link
              href="/about"
              className="group mb-6 inline-flex min-h-9 items-center gap-2 rounded-full border border-white/35 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <Icon name="pin" className="h-4 w-4 text-leaf-300" />
              Based in Kigali, Rwanda
            </Link>
            <h1 className="font-display text-4xl leading-[1.08] font-extrabold text-balance text-white sm:text-5xl xl:text-6xl">
              Technology solutions for a{" "}
              <span className="text-leaf-300">smarter digital future</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-white/90">
              We design, build and integrate reliable software, data and
              infrastructure solutions that help businesses, institutions and
              communities in Rwanda and beyond work better.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact#enquiry" variant="accent">
                Start a Project
              </ButtonLink>
              <ButtonLink href="/services" variant="ghost-dark">
                Our Services
              </ButtonLink>
            </div>
          </div>
        </Container>
        <SlantPhoto
          image={photos.team}
          position="object-[60%_30%]"
          className="relative aspect-[16/10] sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[48%]"
        />
      </section>

      <StatsBand />

      {/* ───────────────── Who we are ───────────────── */}
      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading eyebrow="Who we are" title="A technology partner built in Kigali" />
            <p className="mt-6 border-l-4 border-brand-600 pl-5 text-lg leading-relaxed text-pretty text-ink sm:text-xl">
              We translate client requirements into practical, reliable, scalable
              and efficient technology solutions.
            </p>
            <p className="mt-6 leading-relaxed text-muted">
              SOLVE TECHNOLOGIES LTD is a privately owned company incorporated in
              the Republic of Rwanda.
            </p>
          </div>
          <div className="rounded-3xl bg-brand-700 p-7 text-white shadow-xl shadow-brand-700/20 sm:p-10">
            <h3 className="font-display text-xl font-bold">Our mission</h3>
            <p className="mt-3 leading-relaxed text-white/90">{mission[0]}</p>
            <h3 className="mt-7 font-display text-xl font-bold">Our vision</h3>
            <p className="mt-3 leading-relaxed text-white/90">{vision}</p>
            <Link
              href="/about"
              className="group mt-7 inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"
            >
              More about us
              <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Container>
      </section>

      {/* ───────────────── Services ───────────────── */}
      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Our services"
              title="Services built around your operations"
              intro="Seven registered business areas covering the full lifecycle of your digital systems."
            />
            <div className="shrink-0">
              <ButtonLink href="/services" variant="secondary">
                All Services
              </ButtonLink>
            </div>
          </div>

          <ul className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.map((s) => (
              <li
                key={s.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg hover:shadow-navy-900/10"
              >
                <div className="flex items-center gap-4 border-b-[3px] border-brand-600 bg-brand-50 px-6 py-5 lg:py-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white lg:h-14 lg:w-14">
                    <Icon name={s.icon} className="h-6 w-6 lg:h-7 lg:w-7" />
                  </span>
                  <h3 className="font-display leading-snug font-bold text-navy-900 lg:text-lg">{s.label}</h3>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex-1 leading-relaxed text-muted">{s.short}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <ButtonLink href={`/services#${s.slug}`} label={`Learn more about ${s.label}`}>
                      Learn More
                    </ButtonLink>
                    <Link
                      href={`/contact?topic=${s.slug}#enquiry`}
                      aria-label={`Enquire about ${s.label}`}
                      className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-600 underline-offset-4 hover:underline"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </li>
            ))}
            <li className="flex flex-col justify-center rounded-2xl bg-navy-900 p-7 sm:p-9 lg:col-span-2">
              <h3 className="font-display text-xl font-bold text-balance text-white sm:text-2xl">
                Not sure which service you need?
              </h3>
              <p className="mt-3 max-w-lg leading-relaxed text-white/80">
                Share your challenge and we will help you choose the right
                technology approach.
              </p>
              <div className="mt-6">
                <ButtonLink href="/contact#enquiry" variant="accent">
                  Talk to Our Team
                </ButtonLink>
              </div>
            </li>
          </ul>
        </Container>
      </section>

      {/* ───────────────── Why us ───────────────── */}
      <section className="bg-brand-50 py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Solve Technologies"
              title="A partner that understands both technology and business"
              intro="Our values shape how we work with every client, from the first conversation to long-term support."
            />
            <div className="mt-8">
              <ButtonLink href="/about">Learn About Us</ButtonLink>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7">
            {values.slice(0, 4).map((v) => (
              <li key={v.title} className="rounded-2xl bg-white p-6 sm:p-7">
                <div className="flex items-center gap-4 sm:block">
                  <IconBadge name={v.icon} />
                  <h3 className="font-display text-lg font-bold text-navy-900 sm:mt-5">{v.title}</h3>
                </div>
                <p className="mt-3 leading-relaxed text-muted sm:mt-2">{v.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ───────────────── How we work ───────────────── */}
      <section className="bg-brand-700 py-16 sm:py-24">
        <Container>
          <SectionHeading
            align="center"
            tone="dark"
            eyebrow="How we work"
            title={
              <>
                A clear path from requirements to <span className="text-leaf-300">results</span>
              </>
            }
            intro="Every engagement follows the same six stages, so you always know what comes next."
          />
          <div className="mt-10 sm:mt-14">
            <ProcessCards />
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/approach" variant="ghost-dark">
              Explore Our Approach
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ───────────────── Who we serve ───────────────── */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Who we serve"
            title="Supporting every stage of digital growth"
            intro="From initial technology planning to software development and systems integration."
          />
          <div className="mt-10">
            <MarketList />
          </div>
        </Container>
      </section>

      {/* ───────────────── Investors ───────────────── */}
      <section>
        <Container>
          <div className="grid overflow-hidden rounded-2xl bg-navy-900 lg:grid-cols-2">
            <div className="px-6 py-10 sm:p-14">
              <SectionHeading
                tone="dark"
                eyebrow="For investors and partners"
                title="Grow with Rwanda's digital economy"
                intro="A diversified technology business with recurring service potential and a clear roadmap toward regional and international markets."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/investors" variant="accent">
                  Investor Overview
                </ButtonLink>
                <ButtonLink href="/partnerships" variant="ghost-dark">
                  Partner With Us
                </ButtonLink>
              </div>
            </div>
            <div className="relative hidden min-h-72 lg:block">
              <Image
                src={photos.meeting.src}
                alt={photos.meeting.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 50vw, 1px"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <ContactStrip phone={company.phone} phoneHref={company.phoneHref} />
    </>
  );
}
