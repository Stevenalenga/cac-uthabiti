import Image from "next/image";
import FadeIn from "@/components/motion/FadeIn";
import { photos, photoPosition } from "@/lib/content/photos";

const stats = [
  { value: "4", label: "Technical working groups" },
  { value: "6", label: "Ecosystem actor groups" },
  { value: "5+", label: "African countries engaged" },
  { value: "1", label: "Shared vision for quality childcare" },
];

export default function StatsBar() {
  return (
    <section className="relative overflow-hidden bg-[var(--charcoal)]">
      <div className="absolute inset-0">
        <Image
          src={photos.convening.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
          style={photoPosition(photos.convening)}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-16">
        <FadeIn>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            One ecosystem. Collective action. Greater impact.
          </p>
        </FadeIn>
        <div className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.05}>
              <p className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 max-w-[12rem] text-sm text-white/75">
                {stat.label}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
