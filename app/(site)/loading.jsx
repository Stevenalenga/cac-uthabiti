export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-24" aria-busy="true" aria-live="polite">
      <div className="h-10 w-48 animate-pulse rounded bg-black/5" />
      <div className="mt-6 h-4 w-full max-w-xl animate-pulse rounded bg-black/5" />
      <div className="mt-3 h-4 w-full max-w-lg animate-pulse rounded bg-black/5" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-40 animate-pulse rounded-xl bg-black/5" />
        ))}
      </div>
    </div>
  );
}
