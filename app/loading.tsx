import Image from "next/image";
import { Container } from "@/components/ui";

// Instant fallback shown while a route's content is loading.
export default function Loading() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading page…</span>

      {/* Hero skeleton */}
      <section className="relative overflow-hidden bg-navy-900">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <Container className="relative py-24">
          <div className="h-3 w-32 animate-pulse rounded-full bg-white/15" />
          <div className="mt-6 h-10 w-full max-w-xl animate-pulse rounded-lg bg-white/15" />
          <div className="mt-3 h-10 w-2/3 max-w-md animate-pulse rounded-lg bg-white/10" />
          <div className="mt-8 h-4 w-full max-w-2xl animate-pulse rounded-full bg-white/10" />
          <div className="mt-3 h-4 w-3/4 max-w-xl animate-pulse rounded-full bg-white/10" />
        </Container>
      </section>

      {/* Branded loader */}
      <Container className="flex flex-col items-center py-20">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-brand-100 border-t-brand-500 border-r-leaf-500" />
          <Image src="/mark.png" alt="" width={56} height={56} className="h-14 w-14 rounded-full" />
        </div>
        <p className="mt-6 font-display text-sm font-semibold tracking-wide text-navy-900">
          Loading…
        </p>
        <div className="mt-12 grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="rounded-2xl border border-line p-6">
              <div className="h-12 w-12 animate-pulse rounded-xl bg-paper" />
              <div className="mt-5 h-4 w-3/4 animate-pulse rounded-full bg-paper" />
              <div className="mt-3 h-3 w-full animate-pulse rounded-full bg-paper" />
              <div className="mt-2 h-3 w-5/6 animate-pulse rounded-full bg-paper" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
