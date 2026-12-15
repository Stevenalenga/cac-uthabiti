import Link from "next/link";
import { Users, Scale, HeartPulse, Accessibility } from "lucide-react";
import PageHero from "@/components/layouts/PageHero";
import ContributeBand from "@/components/ui/ContributeBand";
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

          <div className="mt-16">
            <ContributeBand />
          </div>
        </div>
      </section>
    </main>
  );
}
