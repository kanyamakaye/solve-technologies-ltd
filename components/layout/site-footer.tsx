import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { company, footerLinks } from "@/content/company";
import { services } from "@/content/services";
import { serviceHref } from "@/lib/routes";
import logo from "@/public/logo-header.png";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

const heading = "font-heading text-lg font-extrabold text-white";
const link = "inline-flex min-h-9 items-center text-brand-100 hover:text-white hover:underline underline-offset-4";

export async function SiteFooter() {
  const year = await getCurrentYear();
  return (
    <footer className="on-dark relative mt-8 bg-linear-to-b from-brand-800 to-navy-900 text-brand-100">
      {/* Curved top edge */}
      <svg aria-hidden="true" viewBox="0 0 1440 48" preserveAspectRatio="none" className="absolute inset-x-0 -top-8 h-8 w-full fill-brand-800 sm:-top-12 sm:h-12">
        <path d="M0 48h1440V18C1200 34 960 36 720 22S240 0 0 20z" />
      </svg>

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 pt-16 pb-12 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1.4fr]">
        <div>
          <span className="inline-flex rounded-xl bg-white px-4 py-3">
            <Image src={logo} alt={company.shortName} className="h-9 w-auto" />
          </span>
          <p className="mt-6 max-w-sm leading-relaxed">{company.description}</p>
          <p className="mt-4 font-heading font-extrabold text-white italic">{company.tagline}</p>
        </div>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className={heading}>
            Company
          </h2>
          <ul className="mt-4">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className={heading}>
            Services
          </h2>
          <ul className="mt-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s.slug)} className={link}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Our contacts</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={company.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Icon name="phone" className="h-5 w-5 shrink-0 text-leaf-400" />
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all hover:text-white">
                <Icon name="mail" className="h-5 w-5 shrink-0 text-leaf-400" />
                {company.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-leaf-400" />
              <address className="not-italic">
                {company.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-6 text-sm sm:flex-row sm:justify-between sm:px-8">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>Registered with the Rwanda Development Board (RDB)</p>
        </div>
      </div>
    </footer>
  );
}
