import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, ExternalLink } from "lucide-react";
import PageHero from "@/components/layouts/PageHero";
import SectionCta from "@/components/ui/SectionCta";
import { posts } from "@/lib/content/posts";
import { resources } from "@/lib/content/resources";

export const metadata = {
  title: "Insights & Learning",
  description:
    "Reflections, research insights, and lessons from across the childcare ecosystem—including CAC articles and writing from Uthabiti Africa and the Africa Childcare Forum.",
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
          <h2 className="mb-8 text-xl font-semibold text-black">
            From the Collaborative
          </h2>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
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
              <h3 className="mb-4 text-2xl font-semibold text-black">
                {featured.title}
              </h3>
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

          {rest.length > 0 ? (
            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              {rest.map((post) => (
                <article
                  key={post.slug}
                  className="group overflow-hidden rounded-2xl border transition hover:shadow-lg"
                >
                  <div className="relative aspect-[3/2]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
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
          ) : null}
        </div>
      </section>

      <section className="bg-[var(--cream)] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-black">
                From the ecosystem
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed">
                Writing from Uthabiti Africa and the Africa Childcare Forum on
                systems, workforce, financing and African-led solutions.
              </p>
            </div>
            <a
              href="https://uthabitiafrica.org/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[var(--brand)] hover:underline"
            >
              Uthabiti Africa blog →
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {resources.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-black/8 bg-white p-6 transition hover:border-[var(--brand)] hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--brand)]">
                  {item.source}
                  {item.dateDisplay ? ` · ${item.dateDisplay}` : ""}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-black group-hover:text-[var(--brand)]">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed">{item.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--brand)]">
                  Read on {item.source}
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionCta
            heading="Contribute to the childcare systems agenda"
            text="We welcome researchers, practitioners and partners who want to share evidence, practice notes or questions from their work."
            label="Get involved →"
            showMailto
          />
        </div>
      </section>
    </main>
  );
}
