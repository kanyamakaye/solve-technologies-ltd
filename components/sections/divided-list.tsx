/** Items separated by divider lines, in one to three columns. */
export function DividedList({
  items,
  columns = 2,
}: {
  items: readonly string[];
  columns?: 2 | 3;
}) {
  return (
    <ul
      className={`grid border-t border-line md:grid-cols-2 md:gap-x-12 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {items.map((item) => (
        <li key={item} className="border-b border-line py-4">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Named items with a sentence each, separated by divider lines. */
export function NamedList({
  items,
  columns = 3,
}: {
  items: readonly { name: string; text: string }[];
  columns?: 2 | 3;
}) {
  return (
    <ul
      className={`grid border-t border-line md:grid-cols-2 md:gap-x-12 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {items.map((v) => (
        <li key={v.name} className="border-b border-line py-6">
          <h3 className="text-h3">{v.name}</h3>
          <p className="mt-2 text-muted">{v.text}</p>
        </li>
      ))}
    </ul>
  );
}
