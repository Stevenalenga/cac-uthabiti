import Image from "next/image";
import Link from "next/link";
import { photos, photoPosition } from "@/lib/content/photos";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--cream)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--brand)]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-[var(--brand)]/10"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-2 lg:gap-16 lg:pb-28 lg:pt-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand)]">
            Pan-African platform
          </p>
          <h1 className="mt-4 max-w-xl text-4xl font-bold tracking-tight text-[var(--charcoal)] sm:text-5xl lg:text-6xl">
            Building the childcare systems Africa needs to thrive.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Collaborative Action for Childcare brings governments, practitioners,
            researchers, funders, businesses and communities together to build
            quality, affordable childcare systems across Africa.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact?intent=join"
              className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-hover)]"
            >
              Join the Collaborative
            </Link>
            <Link
              href="/#twgs"
              className="inline-flex items-center justify-center rounded-full border border-[var(--charcoal)]/15 bg-white px-7 py-3 text-sm font-semibold text-[var(--charcoal)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              Explore Our Work
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl px-4 sm:px-8">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[2.25rem] bg-[var(--cream-deep)] shadow-xl">
            <Image
              src={photos.network.src}
              alt={photos.network.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover"
              style={photoPosition(photos.network)}
            />
          </div>

          <div className="absolute -left-3 bottom-8 hidden h-40 w-36 overflow-hidden rounded-3xl border-4 border-[var(--cream)] bg-[var(--cream-deep)] shadow-lg sm:block md:-left-8 md:h-44 md:w-40">
            <Image
              src={photos.partners.src}
              alt={photos.partners.alt}
              fill
              sizes="180px"
              className="object-cover"
              style={photoPosition(photos.partners)}
            />
          </div>

          <div className="absolute -right-2 top-6 hidden h-36 w-32 overflow-hidden rounded-3xl border-4 border-[var(--cream)] bg-[var(--cream-deep)] shadow-lg sm:block md:-right-6 md:h-40 md:w-36">
            <Image
              src={photos.champions.src}
              alt={photos.champions.alt}
              fill
              sizes="160px"
              className="object-cover"
              style={photoPosition(photos.champions)}
            />
          </div>

          <div className="absolute bottom-4 right-4 max-w-[220px] rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
              Pan-African platform
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--charcoal)]">
              Connecting · Learning · Innovating · Acting
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
