/** Fact table: label and value in two columns, stacked on phones. */
export function FactTable({ rows }: { rows: readonly { label: string; value: string }[] }) {
  return (
    <dl className="border-t border-line">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 border-b border-line py-4 md:grid-cols-[1fr_2fr] md:gap-8">
          <dt className="font-semibold">{r.label}</dt>
          <dd className="text-muted">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
