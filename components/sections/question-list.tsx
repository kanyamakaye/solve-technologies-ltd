import { Icon } from "@/components/icons";
import type { Question } from "@/content/services";

/** Questions and answers as rounded cards. Native <details>: keyboard and no-JS friendly. */
export function QuestionList({ items }: { items: readonly Question[] }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <details
          key={item.q}
          className="group rounded-2xl border border-line bg-white open:border-brand-200 open:shadow-lg open:shadow-brand-600/5"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 px-6 py-4 font-bold text-ink hover:text-brand-700 [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <Icon name="chevronDown" className="h-4 w-4 transition-transform group-open:rotate-180" />
            </span>
          </summary>
          <p className="px-6 pb-6 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
