import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { ContactForm } from "@/components/forms/contact-form";
import { Accent, Container, PageHero } from "@/components/ui";
import { company } from "@/content/company";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Contact",
  description: `Tell us what you need to solve. Call ${company.phone} or send an enquiry.`,
  alternates: { canonical: routes.contact },
};

const details: { icon: IconName; label: string; value: ReactNode }[] = [
  {
    icon: "phone",
    label: "Call us",
    value: (
      <a href={company.phoneHref} className="text-lg font-bold text-brand-700 hover:underline">
        {company.phone}
      </a>
    ),
  },
  {
    icon: "mail",
    label: "Email us",
    value: (
      <a href={`mailto:${company.email}`} className="font-bold break-all text-brand-700 hover:underline">
        {company.email}
      </a>
    ),
  },
  {
    icon: "pin",
    label: "Registered office",
    value: (
      <address className="text-ink not-italic">
        {company.address.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </address>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Tell us what you need <Accent dark>to solve</Accent>
          </>
        }
        lead="Describe your challenge in a few sentences and we will reply by email. Prefer to talk? Call us directly."
      />

      <Container className="py-20 sm:py-24">
        {/* On phones the contact details come first, so a visitor can call at once. */}
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
          <aside aria-labelledby="details-title" className="space-y-4 lg:order-2">
            <h2 id="details-title" className="text-2xl font-extrabold text-ink">
              Contact details
            </h2>
            {details.map((d) => (
              <div key={d.label} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name={d.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-muted">{d.label}</p>
                  <div className="mt-1">{d.value}</div>
                </div>
              </div>
            ))}
          </aside>

          <div className="rounded-3xl border border-line bg-white p-6 shadow-xl shadow-brand-600/5 sm:p-10 lg:order-1 lg:col-span-2">
            <h2 id="enquiry-title" className="text-2xl font-extrabold text-ink">
              Send us a message
            </h2>
            <p className="mt-2 mb-8 text-muted">All fields are required unless marked optional.</p>
            <ContactForm />
          </div>
        </div>
      </Container>
    </>
  );
}
