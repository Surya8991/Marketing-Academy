export default function Loading() {
  return (
    <div role="status" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <span className="sr-only">Loading search…</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="h-9 w-2/5 rounded bg-[var(--muted)]" />
        <div className="h-5 w-2/3 mt-3 rounded bg-[var(--muted)]" />
        <div className="h-12 my-8 rounded-xl bg-[var(--muted)]" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="py-5 border-t border-[var(--border)]">
            <div className="h-5 w-1/3 rounded bg-[var(--muted)]" />
            <div className="h-4 w-4/5 mt-3 rounded bg-[var(--muted)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
