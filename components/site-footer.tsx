import Link from "next/link";
import { company, contactHref, navigation } from "@/lib/site";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

const links = [
  { href: "/", label: "Home" },
  ...navigation,
  { href: contactHref, label: "Contact" },
  { href: "/privacy/", label: "Privacy notice" },
];

export async function SiteFooter() {
  const year = await getCurrentYear();
  return (
    <footer className="on-pine bg-pine py-16 text-on-pine">
      <div className="mx-auto box-content grid max-w-page gap-12 px-gutter md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          {/* Text wordmark until a white logo is supplied. */}
          <p className="font-heading text-h3 font-[650] text-white">{company.shortName}</p>
          <p className="mt-2">{company.tagline}</p>
        </div>

        <div>
          <h2 className="font-heading text-small font-[650] text-white">Contact</h2>
          <address className="mt-4 not-italic">
            {company.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a
              href={company.phoneHref}
              className="mt-4 inline-flex min-h-12 items-center font-semibold text-white underline underline-offset-4 hover:decoration-2"
            >
              {company.phone}
            </a>
          </address>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-heading text-small font-[650] text-white">Pages</h2>
          <ul className="mt-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-10 items-center text-on-pine underline-offset-4 hover:text-white hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-12 box-content max-w-page px-gutter">
        <p className="border-t border-on-pine/30 pt-6 text-small">
          © {year} {company.name}. Registered in Rwanda.
        </p>
      </div>
    </footer>
  );
}
