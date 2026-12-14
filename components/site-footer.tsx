import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { company, navigation, services } from "@/lib/site";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/75">
      <div className="relative mx-auto max-w-7xl px-6 pt-12 pb-24 sm:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-12">
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="rounded-xl bg-white p-1.5">
                <Image src="/mark.png" alt="" width={44} height={44} className="h-11 w-11" />
              </span>
              <span className="font-display text-lg leading-tight font-bold text-white">
                SOLVE
                <span className="block text-sm font-semibold tracking-wide text-leaf-500">
                  TECHNOLOGIES LTD
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              A Rwandan technology company delivering software engineering, data
              solutions, IT infrastructure and digital transformation for
              organizations of every size.
            </p>
            <p className="mt-5 font-display text-sm font-semibold text-white italic">
              {company.tagline}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-1 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-1.5 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-1 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="inline-block py-1.5 hover:text-white">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h2 className="font-display text-sm font-bold text-white">
              Contact
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" />
                <a href={company.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {company.address.line1}
                  <br />
                  {company.address.line2}
                  <br />
                  {company.address.city}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="phone" className="h-4 w-4 shrink-0 text-leaf-500" />
                <a href={company.phoneHref} className="hover:text-white">
                  {company.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="mail" className="h-4 w-4 shrink-0 text-leaf-500" />
                <a href={`mailto:${company.email}`} className="break-all hover:text-white">
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>
            Registered with the Rwanda Development Board (RDB) · TIN 157487532 ·
            Photography via{" "}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
