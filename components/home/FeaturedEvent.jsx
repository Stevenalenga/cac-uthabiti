import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";
import { photos, photoPosition } from "@/lib/content/photos";
import { getUpcomingEvents } from "@/lib/content/events";

export default function FeaturedEvent() {
  const event = getUpcomingEvents()[0];

  if (!event) return null;

  const href = event.externalUrl || `/events/${event.slug}`;
  const isExternal = Boolean(event.externalUrl);

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
            What&apos;s happening across the Collaborative
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--charcoal)] sm:text-4xl">
            Featured event
          </h2>
        </FadeIn>

        <FadeIn delay={0.08}>
          <article className="mt-10 overflow-hidden rounded-[2rem] bg-[var(--charcoal)] lg:grid lg:grid-cols-2">
            <div className="relative aspect-[3/2] bg-[var(--cream-deep)]">
              <Image
                src={photos.partners.src}
                alt={photos.partners.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                style={photoPosition(photos.partners)}
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                {event.dateDisplay}
              </p>
              <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
                {event.title}
              </h3>
              <p className="mt-2 text-sm text-white/70">{event.location}</p>
              <p className="mt-5 text-base leading-relaxed text-white/80">
                {event.excerpt}
              </p>
              <Link
                href={href}
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="mt-8 inline-flex w-fit items-center justify-center rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-hover)]"
              >
                {event.ctaLabel || "Register"} →
              </Link>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  );
}
