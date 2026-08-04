"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "Why Coordination Is the Missing Link in Africa’s Childcare Ecosystem",
    excerpt:
      "Fragmentation across actors continues to limit collective impact. This article explores why coordination is central to delivering quality, affordable childcare.",
    date: "12 Jan 2025",
    image: "/images/blog/coordination.jpg",
  },
  {
    id: 2,
    title: "Elevating Childcare Work: From Informality to Dignified Employment",
    excerpt:
      "Childcare workers are the backbone of early childhood development. What does dignified childcare work look like in practice?",
    date: "28 Dec 2024",
    image: "/images/blog/childcare-worker.jpg",
  },
  {
    id: 3,
    title: "Policy Matters: Government Leadership in Childcare Systems",
    excerpt:
      "Governments play a critical role in shaping sustainable childcare ecosystems. We explore policy lessons from Kenya and beyond.",
    date: "10 Dec 2024",
    image: "/images/blog/policy.jpg",
  },
];

export default function BlogPage() {
  return (
    <main className="bg-white text-[rgba(0,0,0,.7)]">
      {/* ================= HERO ================= */}
      <section className="bg-[#e54c32] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">
            Insights & Learning
          </h1>
          <p className="max-w-2xl mx-auto text-white/90 text-lg leading-relaxed">
            Reflections, research insights, and lessons from across the childcare
            ecosystem to inform policy, practice, and collective action.
          </p>
        </div>
      </section>

      {/* ================= FEATURED POST ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden">
              <Image
                src={posts[0].image}
                alt={posts[0].title}
                fill
                className="object-cover"
              />
            </div>

            <div>
              <span className="inline-block mb-3 text-sm font-medium text-[#e54c32]">
                Featured Article
              </span>

              <h2 className="text-2xl font-semibold text-black mb-4">
                {posts[0].title}
              </h2>

              <p className="mb-6 leading-relaxed">
                {posts[0].excerpt}
              </p>

              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-[#e54c32]" />
                  {posts[0].date}
                </span>

                <Link
                  href={`/blog/${posts[0].id}`}
                  className="inline-flex items-center gap-2 text-[#e54c32] font-medium hover:underline"
                >
                  Read article
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BLOG GRID ================= */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-xl font-semibold text-black mb-10">
            Latest Articles
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.slice(1).map((post) => (
              <article
                key={post.id}
                className="group border rounded-2xl overflow-hidden hover:shadow-lg transition"
              >
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <span className="inline-flex items-center gap-2 text-sm mb-3">
                    <Calendar className="w-4 h-4 text-[#e54c32]" />
                    {post.date}
                  </span>

                  <h4 className="text-lg font-semibold text-black mb-3 group-hover:text-[#e54c32] transition">
                    {post.title}
                  </h4>

                  <p className="mb-5 leading-relaxed text-sm">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-[#e54c32] font-medium text-sm hover:underline"
                  >
                    Read more
                    <ArrowRight className="w-4 h-4" />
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