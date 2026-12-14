import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { AtAGlance, ProcessTrace } from "@/components/infographics";
import {
  ButtonLink,
  Container,
  ContactStrip,
  MarketList,
  SectionHeading,
  SlantPhoto,
} from "@/components/ui";
import { company, mission, photos, positioning, services, vision } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* ───────────────── Hero ───────────────── */}
      <section className="relative overflow-hidden bg-navy-900">
        <Container className="relative z-10 pt-12 pb-10 sm:pt-16 lg:flex lg:min-h-[36rem] lg:items-center lg:py-20">
          <div className="lg:max-w-[50%]">
            <h1 className="font-display text-4xl leading-[1.08] font-extrabold text-balance text-white sm:text-5xl xl:text-6xl">
              Technology solutions for a smarter digital future
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-white/80">
              We design, build and integrate reliable software, data and
              infrastructure solutions that help businesses, institutions and
              communities in Rwanda and beyond work better.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact#enquiry">Start a Project</ButtonLink>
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

      <AtAGlance />

      {/* ───────────────── Services ───────────────── */}
      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                title="End-to-end technology services"
                intro="Seven registered business areas covering the full lifecycle of your digital systems."
              />
              <div className="mt-8 hidden lg:block">
                <p className="text-sm leading-relaxed text-muted">
                  Not sure which one you need? Share your challenge and we will
                  help you choose the right approach.
                </p>
                <div className="mt-5">
                  <ButtonLink href="/contact#enquiry" variant="secondary">
                    Talk to Our Team
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>

          <ul className="border-t border-line lg:col-span-8">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link
                  href={`/services#${s.slug}`}
                  className="group -mx-3 flex items-start gap-4 rounded-lg px-3 py-5 transition-colors hover:bg-brand-50 sm:gap-6 sm:py-6"
                >
                  <Icon name={s.icon} className="mt-0.5 h-6 w-6 shrink-0 text-brand-600" />
                  <span className="flex-1">
                    <span className="block font-display text-base leading-snug font-bold text-navy-900 sm:text-lg">
                      {s.title}
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted sm:text-base">
                      {s.short}
                    </span>
                  </span>
                  <Icon
                    name="arrowRight"
                    className="mt-1 h-5 w-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <div className="lg:hidden">
            <ButtonLink href="/contact#enquiry" variant="secondary">
              Talk to Our Team
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ───────────────── How we work ───────────────── */}
      <section className="bg-paper py-16 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              title="A clear path from requirements to results"
              intro="Every engagement follows the same six stages, so you always know what comes next."
            />
            <div className="shrink-0">
              <ButtonLink href="/approach" variant="secondary">
                Explore Our Approach
              </ButtonLink>
            </div>
          </div>
          <div className="mt-12 lg:mt-16">
            <ProcessTrace />
          </div>
        </Container>
      </section>

      {/* ───────────────── Who we are ───────────────── */}
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              title="A technology partner built in Kigali"
              intro="We are a privately owned technology company incorporated in the Republic of Rwanda. We translate client requirements into practical, reliable, scalable and efficient technology solutions."
            />
            <div className="mt-8">
              <ButtonLink href="/about" variant="secondary">
                More About Us
              </ButtonLink>
            </div>
          </div>
          <dl className="space-y-8">
            <div className="border-t-2 border-leaf-500 pt-5">
              <dt className="font-display text-xl font-bold text-navy-900">Our vision</dt>
              <dd className="mt-3 leading-relaxed text-muted">{vision}</dd>
            </div>
            <div className="border-t-2 border-brand-500 pt-5">
              <dt className="font-display text-xl font-bold text-navy-900">Our mission</dt>
              <dd className="mt-3 leading-relaxed text-muted">{mission[0]}</dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* ───────────────── Why us ───────────────── */}
      <section className="bg-navy-900 py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              tone="dark"
              title="A partner that understands both technology and business"
              intro="Software engineering, systems design, data processing, infrastructure and research in one team."
            />
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
              <Image
                src={photos.servers.src}
                alt={photos.servers.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 1px"
                className="object-cover"
              />
            </div>
          </div>
          <ul className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
            {positioning.map((p) => (
              <li key={p.title} className="flex gap-5 py-5 sm:py-6">
                <Icon name={p.icon} className="mt-0.5 h-6 w-6 shrink-0 text-leaf-500" />
                <div>
                  <h3 className="font-display text-lg leading-snug font-bold text-white">{p.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-white/75">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ───────────────── Who we serve ───────────────── */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title="Who we serve"
            intro="We support organizations at every stage of digital growth, from initial technology planning to software development and systems integration."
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
                <ButtonLink href="/investors">Investor Overview</ButtonLink>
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
