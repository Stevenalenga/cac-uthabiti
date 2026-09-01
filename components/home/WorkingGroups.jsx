import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";
import { twgs } from "@/lib/content/twgs";
import { photos, photoPosition } from "@/lib/content/photos";

const twgPhotos = {
  "women-in-childcare": photos.network,
  "special-needs-inclusion": photos.celebration,
  "legal-policy-regulatory": photos.speaker,
  "maternal-child-health": photos.outreach,
};

export default function WorkingGroups() {
  return (
    <section id="twgs" className="bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                Collective action
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--charcoal)] sm:text-4xl">
                Our areas of collective action
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                Technical Working Groups bring expertise together to design,
                coordinate, and implement targeted interventions across the
                childcare ecosystem.
              </p>
            </div>
            <Link
              href="/twgs"
              className="shrink-0 text-sm font-semibold text-[var(--brand)] hover:underline"
            >
              Explore all working groups →
            </Link>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {twgs.map((twg, i) => {
            const photo = twgPhotos[twg.slug] || photos.network;
            const num = String(i + 1).padStart(2, "0");
            return (
              <FadeIn key={twg.slug} delay={i * 0.05}>
                <Link
                  href={`/twgs/${twg.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-[var(--cream-deep)]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      style={photoPosition(photo)}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
                      {num}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-[var(--charcoal)] group-hover:text-[var(--brand)]">
                      {twg.shortTitle}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                      {twg.description}
                    </p>
                    <span className="mt-5 text-sm font-semibold text-[var(--brand)]">
                      Explore working group →
                    </span>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
