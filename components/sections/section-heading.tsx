import type { ReactNode } from "react";

/** Section heading with an optional lead paragraph. */
export function SectionHeading({ id, title, lead }: { id: string; title: string; lead?: ReactNode }) {
  return (
    <>
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-measure text-lead text-muted">{lead}</p>}
    </>
  );
}
