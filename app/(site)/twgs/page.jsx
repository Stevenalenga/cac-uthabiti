"use client";

import { Users, Scale, HeartPulse, Accessibility } from "lucide-react";

const twgs = [
  {
    title: "Women in Childcare TWG",
    description:
      "Focused on advancing dignified childcare work, strengthening women-led childcare enterprises, and promoting gender-responsive childcare systems.",
    icon: Users,
  },
  {
    title: "Special Needs and Inclusion TWG",
    description:
      "Dedicated to ensuring inclusive childcare systems that respond to the needs of children with disabilities and other marginalized groups.",
    icon: Accessibility,
  },
  {
    title: "Childcare Legal, Policy and Regulatory Reforms TWG",
    description:
      "Works with policymakers and sector actors to strengthen legal, policy, and regulatory frameworks governing childcare provision.",
    icon: Scale,
  },
  {
    title: "Maternal & Child Health Promotion TWG",
    description:
      "Promotes integrated approaches linking childcare, maternal health, early childhood development, and nurturing care practices.",
    icon: HeartPulse,
  },
];

export default function TechnicalWorkingGroupsPage() {
  return (
    <main className="bg-white text-[rgba(0,0,0,.7)]">
      {/* ================= HERO ================= */}
      <section className="bg-[#e54c32] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">
            Technical Working Groups
          </h1>
          <p className="max-w-3xl mx-auto text-white/90 text-lg leading-relaxed">
            The Collaborative Action for Childcare advances its work through
            thematic Technical Working Groups that bring together expertise,
            lived experience, and institutional knowledge to drive coordinated
            action across the childcare ecosystem.
          </p>
        </div>
      </section>

      {/* ================= TWG GRID ================= */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 gap-10">
            {twgs.map((twg, index) => {
              const Icon = twg.icon;
              return (
                <div
                  key={index}
                  className="border rounded-2xl p-8 hover:shadow-lg transition"
                >
                  <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#e54c32]/10 text-[#e54c32]">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h2 className="text-xl font-semibold text-black mb-4">
                    {twg.title}
                  </h2>

                  <p className="leading-relaxed mb-6">
                    {twg.description}
                  </p>

                  <span className="text-sm font-medium text-[#e54c32]">
                    Learn more →
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}