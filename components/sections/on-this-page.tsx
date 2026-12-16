/** Jump links to the sections of a long page. */
export function OnThisPage({ items }: { items: readonly { id: string; label: string }[] }) {
  return (
    <nav aria-labelledby="on-this-page" className="mt-12">
      <h2 id="on-this-page" className="text-small font-semibold text-muted">
        On this page
      </h2>
      <ul className="mt-2 flex flex-wrap gap-x-8 gap-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-flex min-h-12 items-center font-semibold text-leaf underline decoration-1 underline-offset-4 hover:text-pine hover:decoration-2"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
