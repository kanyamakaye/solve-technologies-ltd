/** Jump links to the sections of a long page, as pills. */
export function OnThisPage({ items }: { items: readonly { id: string; label: string }[] }) {
  return (
    <nav aria-labelledby="on-this-page" className="rounded-2xl border border-line bg-paper p-6">
      <h2 id="on-this-page" className="text-sm font-bold text-muted">
        On this page
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-flex min-h-10 items-center rounded-full bg-white px-4 text-sm font-bold text-brand-700 ring-1 ring-line hover:ring-brand-400"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
