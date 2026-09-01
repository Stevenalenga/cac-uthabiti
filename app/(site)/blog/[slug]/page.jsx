import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { getAllPostSlugs, getPostBySlug } from "@/lib/content/posts";

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: "article",
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main id="main-content" className="bg-white text-[var(--muted)]">
      <article>
        <div className="relative h-64 w-full md:h-96">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-3xl px-6 pb-10">
            <Link
              href="/blog"
              className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to insights
            </Link>
            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/85">
              <Calendar className="h-4 w-4" />
              {post.dateDisplay}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-16">
          <p className="text-lg font-medium leading-relaxed text-black/80">
            {post.excerpt}
          </p>
          <div className="mt-10 space-y-6 text-base leading-relaxed">
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[var(--brand)] px-8 py-10 text-white">
            <h2 className="text-xl font-semibold">Continue the conversation</h2>
            <p className="mt-3 text-white/90">
              Join a Technical Working Group or partner with CAC to turn insight
              into coordinated action.
            </p>
            <Link
              href="/contact?intent=join"
              className="mt-6 inline-flex rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[var(--brand)]"
            >
              Get involved
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
