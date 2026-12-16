import { contactBand } from "@/content/company";
import { routes } from "@/lib/routes";
import { ButtonLink, Container } from "@/components/ui";

/** Contact band: heading, one sentence and one button, on mist. */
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
  return (
    <section className="bg-mist py-section" aria-labelledby="contact-band-title">
      <Container>
        <h2 id="contact-band-title" className="text-h2">
          {title}
        </h2>
        <p className="mt-4 max-w-measure text-lead text-muted">{text}</p>
        <ButtonLink href={href} className="mt-8">
          {action}
        </ButtonLink>
      </Container>
    </section>
  );
}
