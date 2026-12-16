import { contactBand } from "@/content/company";
import { routes } from "@/lib/routes";
import { Accent, ButtonLink, Container } from "@/components/ui";

/** Closing call to action on a dark band, centred. */
export function ContactBand({
  title = contactBand.title,
  text = contactBand.text,
  href = routes.contact,
  action = contactBand.action,
}: {
  title?: string;
  text?: string;
  href?: string;
  action?: string;
}) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="contact-band-title">
      <Container>
        <div className="bg-space on-dark overflow-hidden rounded-3xl px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <h2 id="contact-band-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {words.join(" ")} <Accent dark>{last}</Accent>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">{text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href={href}>{action}</ButtonLink>
            <ButtonLink href={routes.services} variant="outlineDark">
              View our services
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
