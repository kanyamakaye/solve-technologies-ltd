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
    icon: "whatsapp",
    title: "WhatsApp",
    lines: [company.phone],
    href: company.whatsappHref,
    action: "Start a chat",
    external: true,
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
        title="Let's talk about your next technology project"
        intro="Whether you need custom software, data solutions, infrastructure or expert advice, our team is ready to help you find the right solution."
      />

      <section id="enquiry" className="scroll-mt-18 py-12 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="min-w-0 lg:col-span-7">
            <div>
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

          <aside className="min-w-0 space-y-10 lg:col-span-5">
            <div>
              <h2 className="font-display text-xl font-bold text-navy-900">Reach us directly</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {channels.map((c) => (
                  <li key={c.title}>
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-start gap-4 py-4"
                    >
                      <Icon name={c.icon} className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-navy-900">{c.title}</span>
                        {c.lines.map((l) => (
                          <span key={l} className="block leading-relaxed break-words text-muted">
                            {l}
                          </span>
                        ))}
                        <span className="mt-1 inline-block text-sm font-semibold text-brand-600 underline-offset-4 group-hover:underline">
                          {c.action}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-navy-900 p-6 text-white sm:p-9">
              <div>
                <h2 className="font-display text-xl font-bold">What happens next?</h2>
                <ol className="mt-6 space-y-5">
                  {[
                    ["We listen", "We review your enquiry and contact you to understand your objectives and challenges."],
                    ["We plan", "We recommend appropriate technologies and an implementation approach."],
                    ["We deliver", "We develop, test and deploy your solution, then support its continuous improvement."],
                  ].map(([t, d], i) => (
                    <li key={t} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf-600 font-display text-sm font-bold">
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
          </aside>
        </Container>
      </section>
    </>
  );
}
