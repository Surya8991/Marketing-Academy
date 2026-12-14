export default function Loading() {
  return (
    <div role="status" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <span className="sr-only">Loading lessons…</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="h-10 w-2/3 max-w-md rounded bg-[var(--muted)]" />
        <div className="h-5 mt-4 mb-10 w-4/5 rounded bg-[var(--muted)]" />
        <div className="grid md:grid-cols-2 gap-5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-48 rounded-xl bg-[var(--muted)]" />
          ))}
        </div>
      </div>
    </div>
  );
}
