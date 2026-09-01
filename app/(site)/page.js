import Image from "next/image";
import Link from "next/link";
import {
  Users,
  Accessibility,
  Scale,
  HeartPulse,
  Building2,
  GraduationCap,
  Landmark,
  Briefcase,
} from "lucide-react";
import FadeIn from "@/components/motion/FadeIn";
import { siteConfig } from "@/lib/content/site";
import { twgs } from "@/lib/content/twgs";

const iconMap = {
  Users,
  Accessibility,
  Scale,
  HeartPulse,
};

const principles = [
  {
    num: "01",
    title: "Best Interests of the Child",
    text: "Every intervention keeps the child at the centre—designed and delivered in the child’s best interests.",
  },
  {
    num: "02",
    title: "Leave No One Behind",
    text: "Diversity, equity, and inclusion guide access to quality childcare, with gender-transformative approaches.",
  },
  {
    num: "03",
    title: "Partnerships for Sustainable Impact",
    text: "Collaboration grounded in mutual trust, respect, commitment, and shared values.",
  },
  {
    num: "04",
    title: "Transparency & Accountability",
    text: "Partners hold one another accountable and share information openly to deepen learning and impact.",
  },
  {
    num: "05",
    title: "High-Quality Learning & Nurturing Care",
    text: "Identify, model, and scale best practices in nurturing care and quality learning across contexts.",
  },
  {
    num: "06",
    title: "Local Ownership",
    text: "Strengthen local agencies, partners, and voices while mobilising resources for sustainable solutions.",
  },
];

const conveneActors = [
  {
    icon: Landmark,
    label: "Government",
    text: "National and county leaders shaping policy and coordination",
  },
  {
    icon: Building2,
    label: "Civil society",
    text: "Organisations advancing practice, advocacy, and community reach",
  },
  {
    icon: GraduationCap,
    label: "Research",
    text: "Evidence partners generating insight for shared decisions",
  },
  {
    icon: Briefcase,
    label: "Enterprises",
    text: "Childcare providers and women-led micro-enterprises",
  },
];

export default function HomePage() {
  return (
    <main id="main-content" className="bg-white">
      {/* Full-bleed hero */}
      <section className="relative min-h-[78vh] overflow-hidden md:min-h-[85vh]">
        <Image
          src="/images/mother-and-child.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/25" />

        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-6 pb-16 pt-28 md:min-h-[85vh] md:pb-24 md:pt-32">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/90">
            {siteConfig.name}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Collaborative Action
            <span className="mt-1 block text-white">for Childcare</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            A Pan-African platform for cooperation and learning—so children are
            safe, care workers thrive, and governments lead quality, affordable
            childcare.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/#join"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-hover)]"
            >
              Join the Collaborative
            </Link>
            <Link
              href="/#about"
              className="inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Our vision
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold tracking-tight text-black/80 sm:text-4xl">
                A shared vision for
                <span className="block text-[var(--brand)]">
                  quality childcare
                </span>
              </h2>
              <p className="mt-4 text-lg font-medium text-black/80">
                {siteConfig.mission}
              </p>
              <p className="mt-3 text-sm text-black/60">
                Who it’s for: civil society, government, research institutions,
                and childcare enterprises ready to coordinate for collective
                impact.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid items-start gap-12 md:grid-cols-2">
            <FadeIn>
              <div className="space-y-4 text-base leading-relaxed text-black/70">
                <p>
                  We envision a well-coordinated childcare sector—one with little
                  unhealthy competition, where children are safe, childcare
                  workers can thrive, and governments are in the lead.
                </p>
                <p>
                  The platform emerged during the Collaborative Action for
                  Childcare in Kenya project (April 2021–April 2023), hosted by{" "}
                  <span className="font-medium text-black/80">
                    {siteConfig.hostedBy}
                  </span>
                  . That experience showed an ecosystem hampered less by
                  resources and more by insufficient coordination—limiting
                  collective action and impact.
                </p>
                <p>
                  Today CAC is Pan-African in ambition: Kenya remains our
                  founding context and learning ground, while partners across
                  Africa join to pool knowledge, evidence, and advocacy for
                  government-led quality childcare.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-8">
                <h3 className="text-lg font-semibold text-black/80">
                  How we work
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-black/70">
                  We convene actors, align priorities through Technical Working
                  Groups, share evidence openly, and support reforms that keep
                  children at the centre—without inventing competition where
                  collaboration should lead.
                </p>
                <ul className="mt-6 space-y-4">
                  {conveneActors.map((actor) => {
                    const Icon = actor.icon;
                    return (
                      <li key={actor.label} className="flex gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand)]/10 text-[var(--brand)]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-black/80">
                            {actor.label}
                          </span>
                          <span className="text-sm text-black/65">
                            {actor.text}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section id="objectives" className="bg-[var(--brand)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Objectives of the Collaborative
              </h2>
              <p className="mt-6 text-base leading-relaxed text-white/90 sm:text-lg">
                Cultivate a culture of joint, ecosystem-wide action towards
                delivering quality and affordable childcare services.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Pooled Learning & Resources",
                text: "Enhance pooled learning and resource mobilisation to strengthen childcare ecosystems across Africa—building on lessons from Kenya and peer contexts.",
              },
              {
                title: "Research & Evidence",
                text: "Strengthen research and evidence generation for quality childcare by leveraging technical expertise to address shared needs.",
              },
              {
                title: "Partnerships & Coordination",
                text: "Strengthen partnerships and coordination among stakeholders to improve collective impact.",
              },
              {
                title: "Technical Working Groups",
                text: "Establish thematic TWGs under CAC to expedite design and implementation of priority interventions.",
              },
              {
                title: "Advancing the Childcare Agenda",
                text: "Champion the childcare agenda through advocacy, collaboration, and engagement with public and private actors.",
              },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05}>
                <div className="h-full rounded-xl bg-white/10 p-6 backdrop-blur-sm">
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/90">
                    {item.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Principles — public-facing set */}
      <section id="principles" className="bg-black/80 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Guiding Principles
              </h2>
              <p className="mt-6 text-base leading-relaxed text-white/90 sm:text-lg">
                Shared principles that keep integrity, equity, and children’s
                best interests at the centre of coordinated action.
              </p>
            </div>
          </FadeIn>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((item, i) => (
              <FadeIn key={item.num} delay={i * 0.04}>
                <div className="h-full border-l-2 border-[var(--brand)] pl-5">
                  <span className="text-sm font-semibold text-[var(--brand)]">
                    {item.num}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/85">
                    {item.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TWGs teaser */}
      <section id="twgs" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-black/80 sm:text-4xl">
                  Thematic Working Groups
                </h2>
                <p className="mt-6 text-base leading-relaxed text-black/70 sm:text-lg">
                  TWGs bring together diverse expertise to design, coordinate,
                  and implement targeted interventions across the childcare
                  ecosystem.
                </p>
              </div>
              <Link
                href="/twgs"
                className="shrink-0 text-sm font-semibold text-[var(--brand)] hover:underline"
              >
                Explore all TWGs →
              </Link>
            </div>
          </FadeIn>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {twgs.map((twg, i) => {
              const Icon = iconMap[twg.icon] || Users;
              return (
                <FadeIn key={twg.slug} delay={i * 0.05}>
                  <Link
                    href={`/twgs/${twg.slug}`}
                    className="group flex h-full flex-col rounded-xl border border-black/10 p-6 transition hover:border-[var(--brand)]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--brand)]/10 text-[var(--brand)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-black/80 group-hover:text-[var(--brand)]">
                      {twg.shortTitle}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-black/70">
                      {twg.description}
                    </p>
                    <span className="mt-4 text-sm font-medium text-[var(--brand)]">
                      Learn more →
                    </span>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section id="join" className="bg-[var(--brand)] py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Join the Collaborative Action
              <span className="block">for Quality Childcare</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              <span className="font-medium text-white">Join</span> to
              participate in TWGs and collective learning.{" "}
              <span className="font-medium text-white">Partner</span> if your
              institution wants a formal collaboration on policy, research, or
              programme delivery.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact?intent=join"
                className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-sm font-semibold text-[var(--brand)] shadow-md transition hover:bg-white/90"
              >
                Join the Collaborative
              </Link>
              <Link
                href="/contact?intent=partner"
                className="inline-flex items-center justify-center rounded-lg border border-white/60 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Partner With Us
              </Link>
            </div>

            <p className="mt-8 text-xs text-white/80">
              Together, we can strengthen childcare systems and give every child
              a better start in life.
            </p>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
