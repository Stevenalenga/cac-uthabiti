import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";
import { posts } from "@/lib/content/posts";
import SectionCta from "@/components/ui/SectionCta";

export default function Insights() {
  const latest = posts.slice(0, 3);

  return (
    <section className="bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                Knowledge
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--charcoal)] sm:text-4xl">
                Latest insights
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-[var(--brand)] hover:underline"
            >
              All insights →
            </Link>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {latest.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-[var(--muted)]">{post.dateDisplay}</p>
                  <h3 className="mt-2 text-lg font-semibold text-[var(--charcoal)] group-hover:text-[var(--brand)]">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <div className="mt-14">
          <SectionCta
            heading="Share learning with the Collaborative"
            text="Have evidence, practice notes or questions from your work? We welcome researchers, practitioners and partners who want to contribute to the childcare systems agenda."
            label="Get involved →"
          />
        </div>
      </div>
    </section>
  );
}
