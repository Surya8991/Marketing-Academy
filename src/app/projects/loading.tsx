export default function Loading() {
  return (
    <div role="status" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <span className="sr-only">Loading practice projects…</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="h-12 w-2/3 max-w-md rounded bg-[var(--muted)]" />
        <div className="h-5 mt-5 max-w-2xl rounded bg-[var(--muted)]" />
        <div className="h-5 mt-3 w-1/3 rounded bg-[var(--muted)]" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl my-10">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded bg-[var(--muted)]" />
          ))}
        </div>
        <div className="h-40 rounded-xl bg-[var(--muted)]" />
      </div>
    </div>
  );
}
