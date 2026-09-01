import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import PageHero from "@/components/layouts/PageHero";
import { posts } from "@/lib/content/posts";

export const metadata = {
  title: "Insights & Learning",
  description:
    "Reflections, research insights, and lessons from across the childcare ecosystem to inform policy, practice, and collective action.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <main id="main-content" className="bg-white text-[var(--muted)]">
      <PageHero
        title="Insights & Learning"
        description="Reflections, research insights, and lessons from across the childcare ecosystem to inform policy, practice, and collective action."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="relative h-64 overflow-hidden rounded-2xl md:h-80">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>

            <div>
              <span className="mb-3 inline-block text-sm font-medium text-[var(--brand)]">
                Featured Article
              </span>
              <h2 className="mb-4 text-2xl font-semibold text-black">
                {featured.title}
              </h2>
              <p className="mb-6 leading-relaxed">{featured.excerpt}</p>
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-[var(--brand)]" />
                  {featured.dateDisplay}
                </span>
                <Link
                  href={`/blog/${featured.slug}`}
                  className="inline-flex items-center gap-2 font-medium text-[var(--brand)] hover:underline"
                >
                  Read article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-10 text-xl font-semibold text-black">
            Latest Articles
          </h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <article
                key={post.slug}
                className="group overflow-hidden rounded-2xl border transition hover:shadow-lg"
              >
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <span className="mb-3 inline-flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-[var(--brand)]" />
                    {post.dateDisplay}
                  </span>
                  <h3 className="mb-3 text-lg font-semibold text-black transition group-hover:text-[var(--brand)]">
                    {post.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[var(--brand)] hover:underline"
                  >
                    Read more
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
