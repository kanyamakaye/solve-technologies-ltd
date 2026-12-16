import type { Question } from "@/content/services";

/**
 * Questions and answers. Native <details> elements open with the keyboard
 * and work without JavaScript.
 */
export function QuestionList({ items }: { items: readonly Question[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold text-ink hover:text-leaf [&::-webkit-details-marker]:hidden">
            {item.q}
            <span
              aria-hidden="true"
              className="font-heading text-h3 leading-none text-leaf group-open:hidden"
            >
              +
            </span>
            <span aria-hidden="true" className="hidden font-heading text-h3 leading-none text-leaf group-open:inline">
              −
            </span>
          </summary>
          <p className="max-w-measure pb-6 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
