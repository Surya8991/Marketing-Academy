export default function Loading() {
  return (
    <div role="status" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <span className="sr-only">Loading lesson…</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="h-4 w-1/3 rounded bg-[var(--muted)]" />
        <div className="h-12 w-4/5 my-6 rounded bg-[var(--muted)]" />
        <div className="h-5 w-3/5 rounded bg-[var(--muted)]" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="mt-10 space-y-3">
            <div className="h-6 w-2/5 rounded bg-[var(--muted)]" />
            <div className="h-4 rounded bg-[var(--muted)]" />
            <div className="h-4 w-5/6 rounded bg-[var(--muted)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
