import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Icon, type IconName } from "@/components/icons";
import { Container, PageHero } from "@/components/ui";
import { company, photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact SOLVE TECHNOLOGIES LTD in Nyarutarama, Kigali. Call +250 781 093 413 or send us an enquiry about software, data or IT infrastructure projects.",
};

const channels: {
  icon: IconName;
  title: string;
  lines: string[];
  href: string;
  action: string;
  external?: boolean;
}[] = [
  {
    icon: "phone",
    title: "Call us",
    lines: [company.phone],
    href: company.phoneHref,
    action: "Call now",
  },
  {
    icon: "mail",
    title: "Email us",
    lines: [company.email],
    href: `mailto:${company.email}`,
    action: "Send an email",
  },
  {
    icon: "pin",
    title: "Head office",
    lines: [company.address.line1, company.address.line2, company.address.city],
    href: company.address.mapsUrl,
    action: "Get directions",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={photos.kigali}
        crumb="Contact"
        eyebrow="Contact us"
        title="Let's talk about your next technology project"
        intro="Whether you need custom software, data solutions, infrastructure or expert advice, our team is ready to help you find the right solution."
      />

      <section className="relative -mt-12 pb-8">
        <Container className="grid gap-5 md:grid-cols-3">
          {channels.map((c) => (
            <a
              key={c.title}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group rounded-2xl bg-white p-7 shadow-lg ring-1 shadow-navy-900/5 ring-line transition hover:-translate-y-1 hover:ring-brand-500/40"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 text-white">
                <Icon name={c.icon} />
              </span>
              <h2 className="mt-5 font-display text-lg font-bold text-navy-900">{c.title}</h2>
              <p className="mt-2 text-sm leading-relaxed break-words text-muted">
                {c.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">
                {c.action}
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </Container>
      </section>

      <section id="enquiry" className="scroll-mt-32 py-16">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-line p-8 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Send us an enquiry
              </h2>
              <p className="mt-3 text-muted">
                Share a few details and we will get back to you to discuss your
                requirements.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white sm:p-10">
              <div className="absolute inset-0 bg-grid" aria-hidden="true" />
              <div className="relative">
                <h2 className="font-display text-xl font-bold">What happens next?</h2>
                <ol className="mt-6 space-y-5">
                  {[
                    ["We listen", "We review your enquiry and contact you to understand your objectives and challenges."],
                    ["We plan", "We recommend appropriate technologies and an implementation approach."],
                    ["We deliver", "We develop, test and deploy your solution, then support its continuous improvement."],
                  ].map(([t, d], i) => (
                    <li key={t} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf-500 font-display text-sm font-bold">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold">{t}</p>
                        <p className="mt-1 text-sm leading-relaxed text-white/70">{d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-paper p-8">
              <h2 className="font-display text-lg font-bold text-navy-900">Registered office</h2>
              <address className="mt-3 leading-relaxed text-muted not-italic">
                {company.name}
                <br />
                {company.address.line1}
                <br />
                {company.address.line2}
                <br />
                {company.address.city}
              </address>
              <a
                href={company.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                <Icon name="pin" className="h-4 w-4" />
                Open in Google Maps
              </a>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
