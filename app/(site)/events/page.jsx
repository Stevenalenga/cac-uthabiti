"use client";

import Image from "next/image";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Pan-African Childcare Ecosystem Convening",
    date: "18 – 20 March 2025",
    location: "Nairobi, Kenya",
    excerpt:
      "A regional convening bringing together policymakers, practitioners, researchers, and funders to advance coordinated action on childcare systems.",
    image: "/images/events/convening.png",
    status: "Upcoming",
  },
  {
    id: 2,
    title: "Women in Childcare Technical Working Group Meeting",
    date: "10 February 2025",
    location: "Virtual",
    excerpt:
      "A technical discussion focused on dignifying childcare work, strengthening women-led enterprises, and advancing gender-responsive models.",
    image: "/images/events/wic-tg.png",
    status: "Upcoming",
  },
  {
    id: 3,
    title: "Policy Dialogue: Strengthening Childcare Regulation",
    date: "22 November 2024",
    location: "Nairobi, Kenya",
    excerpt:
      "A policy dialogue with government actors and civil society to reflect on regulatory reforms and implementation pathways.",
    image: "/images/events/policy.jpg",
    status: "Past",
  },
];

export default function EventsPage() {
  return (
    <main className="bg-white text-[rgba(0,0,0,.7)]">
      {/* ================= HERO ================= */}
      <section className="bg-[#e54c32] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">
            Events & Convenings
          </h1>
          <p className="max-w-2xl mx-auto text-white/90 text-lg leading-relaxed">
            The Collaborative Action for Childcare convenes diverse actors to
            learn together, align priorities, and accelerate collective action
            across the childcare ecosystem.
          </p>
        </div>
      </section>

      {/* ================= EVENTS LIST ================= */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          {events.map((event, index) => (
            <article
              key={event.id}
              className={`grid gap-10 items-center ${
                index % 2 === 1 ? "md:grid-cols-2 md:flex-row-reverse" : "md:grid-cols-2"
              }`}
            >
              {/* Image */}
              <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Content */}
              <div>
                <span
                  className={`inline-block mb-3 px-3 py-1 text-xs font-medium rounded-full ${
                    event.status === "Upcoming"
                      ? "bg-[#e54c32]/10 text-[#e54c32]"
                      : "bg-black/5 text-black/60"
                  }`}
                >
                  {event.status}
                </span>

                <h2 className="text-2xl font-semibold text-black mb-4">
                  {event.title}
                </h2>

                <p className="mb-6 leading-relaxed">{event.excerpt}</p>

                <div className="flex flex-wrap gap-6 text-sm mb-6">
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#e54c32]" />
                    {event.date}
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#e54c32]" />
                    {event.location}
                  </span>
                </div>

                <button className="inline-flex items-center gap-2 text-[#e54c32] font-medium hover:underline">
                  View details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}