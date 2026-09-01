import Link from "next/link";
import { Users, Scale, HeartPulse, Accessibility } from "lucide-react";
import PageHero from "@/components/layouts/PageHero";
import { twgs } from "@/lib/content/twgs";

const iconMap = {
  Users,
  Accessibility,
  Scale,
  HeartPulse,
};

export const metadata = {
  title: "Technical Working Groups",
  description:
    "Thematic Technical Working Groups that bring together expertise, lived experience, and institutional knowledge to drive coordinated action across the childcare ecosystem.",
  alternates: { canonical: "/twgs" },
};

export default function TechnicalWorkingGroupsPage() {
  return (
    <main id="main-content" className="bg-white text-[var(--muted)]">
      <PageHero
        title="Technical Working Groups"
        description="The Collaborative Action for Childcare advances its work through thematic Technical Working Groups that bring together expertise, lived experience, and institutional knowledge to drive coordinated action across the childcare ecosystem."
      />

      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 sm:grid-cols-2">
            {twgs.map((twg) => {
              const Icon = iconMap[twg.icon] || Users;
              return (
                <Link
                  key={twg.slug}
                  href={`/twgs/${twg.slug}`}
                  className="rounded-2xl border p-8 transition hover:border-[var(--brand)] hover:shadow-lg"
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--brand)]/10 text-[var(--brand)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mb-4 text-xl font-semibold text-black">
                    {twg.title}
                  </h2>
                  <p className="mb-6 leading-relaxed">{twg.description}</p>
                  <span className="text-sm font-medium text-[var(--brand)]">
                    Learn more →
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-16 rounded-2xl bg-[var(--brand)] px-8 py-10 text-center text-white">
            <h2 className="text-2xl font-semibold">Join a Working Group</h2>
            <p className="mx-auto mt-3 max-w-2xl text-white/90">
              Bring your expertise into a TWG and help design coordinated
              interventions for quality, affordable childcare.
            </p>
            <Link
              href="/contact?intent=twg"
              className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[var(--brand)]"
            >
              Express interest
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
