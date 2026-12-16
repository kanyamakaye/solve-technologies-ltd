import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/ui";
import { company } from "@/content/company";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Contact",
  description: `Tell us what you need to solve. Call ${company.phone} or send an enquiry.`,
  alternates: { canonical: routes.contact },
};

const detailLink = "font-semibold text-leaf underline underline-offset-4 hover:text-pine break-words";

export default function ContactPage() {
  return (
    <Container className="py-section">
      <h1 id="enquiry-title" className="max-w-[20ch] text-h1">
        Tell us what you need to solve
      </h1>

      {/* On phones the contact details come first, so a visitor can call at once. */}
      <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-16">
        <aside aria-labelledby="details-title" className="border-t border-line pt-6 lg:order-2">
          <h2 id="details-title" className="text-h3">
            Contact details
          </h2>
          <dl className="mt-6 space-y-6">
            <div>
              <dt className="text-small text-muted">Phone</dt>
              <dd>
                <a href={company.phoneHref} className={`${detailLink} inline-flex min-h-12 items-center text-lead`}>
                  {company.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-small text-muted">Email</dt>
              <dd>
                <a href={`mailto:${company.email}`} className={detailLink}>
                  {company.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-small text-muted">Registered office</dt>
              <dd>
                <address className="not-italic">
                  {company.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </dd>
            </div>
          </dl>
        </aside>

        <div className="lg:order-1 lg:col-span-2">
          <ContactForm />
        </div>
      </div>
    </Container>
  );
}
