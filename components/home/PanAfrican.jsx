import Image from "next/image";
import FadeIn from "@/components/motion/FadeIn";
import AfricaMap from "@/components/home/AfricaMap";
import { photos, photoPosition } from "@/lib/content/photos";

const countries = ["Kenya", "Uganda", "Ghana", "Malawi", "Ethiopia", "Africa"];

export default function PanAfrican() {
  return (
    <section className="bg-[var(--cream-deep)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <div className="flex justify-center">
              <AfricaMap />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
              Across the continent
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--charcoal)] sm:text-4xl">
              A Pan-African movement
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              From local childcare providers to national governments and global
              partners, CAC connects people and institutions working toward a
              shared childcare future.
            </p>
            <p className="mt-6 text-sm font-semibold tracking-wide text-[var(--charcoal)]">
              {countries.join(" · ")}
            </p>
            <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-[1.75rem] bg-[var(--cream)]">
              <Image
                src={photos.convening.src}
                alt={photos.convening.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                style={photoPosition(photos.convening)}
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
