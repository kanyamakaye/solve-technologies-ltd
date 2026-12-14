import { Container } from "@/components/ui";

const bar = "animate-pulse rounded-full";

// Instant fallback shown while a route's content is loading.
export default function Loading() {
  return (
    <div role="status">
      <span className="sr-only">Loading page…</span>
      <div aria-hidden="true">
        <div className="bg-brand-700">
          <Container className="py-16 sm:py-24">
            <div className={`${bar} h-4 w-32 bg-white/20`} />
            <div className={`${bar} mt-8 h-9 w-full max-w-lg bg-white/20`} />
            <div className={`${bar} mt-3 h-9 w-2/3 max-w-sm bg-white/20`} />
            <div className={`${bar} mt-8 h-4 w-full max-w-xl bg-white/15`} />
          </Container>
        </div>
        <Container className="py-16 sm:py-24">
          <div className={`${bar} h-8 w-64 max-w-full bg-brand-50`} />
          <div className={`${bar} mt-6 h-4 w-full max-w-2xl bg-brand-50`} />
          <div className={`${bar} mt-3 h-4 w-4/5 max-w-xl bg-brand-50`} />
        </Container>
      </div>
    </div>
  );
}
