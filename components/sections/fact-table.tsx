/** Label and value rows in a rounded card. Stacks on phones. */
export function FactTable({ rows }: { rows: readonly { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
          <dt className="font-bold text-ink">{r.label}</dt>
          <dd className="text-muted">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
