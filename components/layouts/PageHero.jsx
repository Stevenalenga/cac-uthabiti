export default function PageHero({ title, description }) {
  return (
    <section className="bg-[var(--brand)] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6 text-center text-white">
        <h1 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/90">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
