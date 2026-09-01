import Image from "next/image";
import FadeIn from "@/components/motion/FadeIn";
import { photos } from "@/lib/content/photos";

const steps = [
  {
    title: "Connect",
    text: "Meet the people shaping childcare.",
  },
  {
    title: "Learn",
    text: "Share evidence, research and experience.",
  },
  {
    title: "Co-create",
    text: "Design solutions together.",
  },
  {
    title: "Act",
    text: "Turn ideas into programmes and policy.",
  },
  {
    title: "Scale",
    text: "Take what works across Africa.",
  },
];

export default function Journey() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src={photos.celebration.src}
                alt={photos.celebration.alt}
                width={900}
                height={700}
                className="h-80 w-full object-cover md:h-[28rem]"
              />
            </div>
          </FadeIn>

          <div>
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                From ideas to impact
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--charcoal)] sm:text-4xl">
                From collaboration to collective action
              </h2>
            </FadeIn>

            <ol className="mt-10 space-y-6">
              {steps.map((step, i) => (
                <FadeIn key={step.title} delay={i * 0.04}>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-lg font-semibold uppercase tracking-wide text-[var(--charcoal)]">
                        {step.title}
                      </span>
                      <span className="mt-1 block text-sm text-[var(--muted)]">
                        {step.text}
                      </span>
                    </span>
                  </li>
                </FadeIn>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
