import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";
import { photos, photoPosition } from "@/lib/content/photos";

export default function JoinBand() {
  return (
    <section id="join" className="relative overflow-hidden py-24 md:py-32">
      <Image
        src={photos.convening.src}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        style={photoPosition(photos.convening)}
      />
      <div className="absolute inset-0 bg-[var(--charcoal)]/75" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s build Africa&apos;s childcare future — together.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Join a growing ecosystem of people and organisations working toward
            quality, affordable childcare for all.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact?intent=join"
              className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-hover)]"
            >
              Join the Collaborative
            </Link>
            <Link
              href="/contact?intent=partner"
              className="inline-flex items-center justify-center rounded-full border border-white/50 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Partner With Us
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
