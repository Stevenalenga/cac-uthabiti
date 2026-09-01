import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Users,
  Scale,
  HeartPulse,
  Accessibility,
  ArrowLeft,
} from "lucide-react";
import { getAllTwgSlugs, getTwgBySlug } from "@/lib/content/twgs";

const iconMap = {
  Users,
  Accessibility,
  Scale,
  HeartPulse,
};

export function generateStaticParams() {
  return getAllTwgSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const twg = getTwgBySlug(slug);
  if (!twg) return { title: "TWG not found" };

  return {
    title: twg.title,
    description: twg.description,
    alternates: { canonical: `/twgs/${twg.slug}` },
    openGraph: {
      title: twg.title,
      description: twg.description,
    },
  };
}

export default async function TwgDetailPage({ params }) {
  const { slug } = await params;
  const twg = getTwgBySlug(slug);
  if (!twg) notFound();

  const Icon = iconMap[twg.icon] || Users;

  return (
    <main id="main-content" className="bg-white text-[var(--muted)]">
      <section className="bg-[var(--brand)] py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-white">
          <Link
            href="/twgs"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All TWGs
          </Link>
          <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/15">
            <Icon className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {twg.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-white/90">
            {twg.description}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl space-y-10 px-6">
          <div className="space-y-5 leading-relaxed">
            {twg.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">Focus areas</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {twg.focusAreas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">
              Who should join
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {twg.whoShouldJoin.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-black/[0.03] p-8">
            <h2 className="text-xl font-semibold text-black">
              Get involved in this TWG
            </h2>
            <p className="mt-3 leading-relaxed">
              Tell us about your organisation and how you’d like to contribute.
              The Secretariat will follow up with next steps.
            </p>
            <Link
              href={`/contact?intent=twg`}
              className="mt-6 inline-flex rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-hover)]"
            >
              Express interest
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
