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
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                Collective action
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--charcoal)] sm:text-4xl">
                Thematic areas for collective action
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                Bringing expertise and shared priorities to the childcare
                systems agenda.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
                Building strong childcare systems requires action across several
                interconnected areas. CAC has historically brought stakeholders
                together through thematic Technical Working Groups, creating
                spaces for sharing expertise, identifying priorities and
                advancing collective thinking.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
                These thematic areas continue to inform CAC&apos;s work and
                provide a foundation for collaboration, knowledge-sharing and
                future action across the childcare ecosystem.
              </p>
            </div>
            <Link
              href="/twgs"
              className="shrink-0 text-sm font-semibold text-[var(--brand)] hover:underline"
            >
              Explore all themes →
            </Link>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {twgs.map((twg, i) => {
            const photo = twgPhotos[twg.slug] || photos.network;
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
                    <h3 className="text-xl font-semibold text-[var(--charcoal)] group-hover:text-[var(--brand)]">
                      {twg.shortTitle}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                      {twg.description}
                    </p>
                    <span className="mt-5 text-sm font-semibold text-[var(--brand)]">
                      Explore this theme →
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
