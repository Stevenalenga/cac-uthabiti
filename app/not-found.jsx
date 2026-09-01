import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand)]">
        404
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-black/80">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-black/70">
        The page you are looking for does not exist or may have moved. Return
        home to continue exploring the Collaborative Action for Childcare.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-lg bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-hover)]"
      >
        Back to home
      </Link>
    </main>
  );
}
