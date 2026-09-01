import Image from "next/image";
import {
  Landmark,
  Users,
  Handshake,
  GraduationCap,
  Banknote,
  Building2,
} from "lucide-react";
import FadeIn from "@/components/motion/FadeIn";
import { siteConfig } from "@/lib/content/site";
import { photos, photoPosition } from "@/lib/content/photos";

const actors = [
  {
    icon: Landmark,
    name: "Governments",
    text: "Policy & systems",
  },
  {
    icon: Users,
    name: "Childcare Workers",
    text: "Professionalisation & dignity",
  },
  {
    icon: Handshake,
    name: "Communities",
    text: "Local ownership",
  },
  {
    icon: GraduationCap,
    name: "Researchers",
    text: "Evidence & learning",
  },
  {
    icon: Banknote,
    name: "Funders",
    text: "Investment & sustainability",
  },
  {
    icon: Building2,
    name: "Private Sector",
    text: "Innovation & workplace childcare",
  },
];

export default function Ecosystem() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
              The care ecosystem
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--charcoal)] sm:text-4xl">
              Everyone has a role in building better childcare.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {siteConfig.mission}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
              We convene actors, align priorities through Technical Working
              Groups, share evidence openly, and support reforms that keep
              children at the centre—without inventing competition where
              collaboration should lead.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] bg-[var(--cream-deep)]">
              <Image
                src={photos.outreach.src}
                alt={photos.outreach.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                style={photoPosition(photos.outreach)}
              />
            </div>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {actors.map((actor, i) => {
            const Icon = actor.icon;
            return (
              <FadeIn key={actor.name} delay={i * 0.04}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-black/8 bg-[var(--cream)] p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-[var(--charcoal)]">
                      {actor.name}
                    </span>
                    <span className="mt-1 block text-sm text-[var(--muted)]">
                      {actor.text}
                    </span>
                  </span>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn>
          <p className="mt-8 text-center text-sm font-medium text-[var(--charcoal)]">
            CAC sits at the centre—connecting people, ideas and resources for
            collective action.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
