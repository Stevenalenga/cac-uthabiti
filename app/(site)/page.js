import Image from "next/image";
import {
  Users,
  Accessibility,
  Scale,
  HeartPulse,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="bg-white">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden">
        {/* Background accents */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#e54c32]/10 blur-3xl" />
          <div className="absolute top-1/3 -left-32 h-96 w-96 rounded-full bg-black/5 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            {/* Badge */}
            <span className="inline-flex items-center rounded-full border border-[#e54c32]/30 bg-[#e54c32]/10 px-4 py-1 text-xs font-medium text-[#e54c32]">
              Pan-African Initiative
            </span>

            {/* Heading */}
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-black/80 sm:text-5xl md:text-6xl">
              Collaborative Action
              <span className="block text-[#e54c32]">
                for Childcare
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-base leading-relaxed text-black/70 sm:text-lg">
              The Collaborative Action for Childcare (CAC) is a Pan-African
              platform for cooperation, co-creation, co-innovation, and learning
              initiated by{" "}
              <span className="font-medium text-black/80">
                Uthabiti Africa
              </span>{" "}
              to accelerate access to quality, affordable childcare for all.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#join"
                className="inline-flex items-center justify-center rounded-lg bg-[#e54c32] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#d9432a]"
              >
                Join the Collaboration
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-lg border border-black/20 px-6 py-3 text-sm font-semibold text-black/70 transition hover:border-[#e54c32] hover:text-[#e54c32]"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* =============== END HERO SECTION =============== */}

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-2">
            
            {/* TEXT CONTENT */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-black/80 sm:text-4xl">
                A Shared Vision for
                <span className="block text-[#e54c32]">
                  Quality Childcare
                </span>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-black/70 sm:text-lg">
                We envision a well-coordinated childcare sector — one with little
                unhealthy competition, where children are safe, childcare workers
                can thrive, and governments are in the lead.
              </p>

              <p className="mt-4 text-base leading-relaxed text-black/70">
                The platform organically emerged during the implementation of the
                Collaborative Action for Childcare in Kenya project, implemented by{" "}
                <span className="font-medium text-black/80">
                  Uthabiti Africa
                </span>{" "}
                between April 2021 and April 2023. During this period, it became clear
                that an incredibly small childcare ecosystem was hampered less by
                resources and more by insufficient coordination — limiting collective
                action and collective impact.
              </p>

              <p className="mt-4 text-base leading-relaxed text-black/70">
                The Collaborative is powered by a shared vision: a sector where
                childcare work is dignified, micro-entrepreneurs can thrive, local
                actors are well-funded, information is openly shared, and children
                have a better start in life. This is a future where governments lead
                the quest for quality, affordable childcare for all.
              </p>

              <p className="mt-4 text-base leading-relaxed text-black/70">
                Today, the Collaborative brings together an ever-expanding network of
                partners — including civil society organizations, government
                institutions, research agencies, childcare enterprises, and other
                actors working to strengthen a supportive childcare operating
                environment.
              </p>
            </div>

            {/* IMAGE */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-[#e54c32]/10 blur-2xl" />
              <img
                src="/images/mother-and-child.jpg"
                alt="Collaborative action for quality childcare in Africa"
                className="relative rounded-2xl object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Objective Section */}
      <section id="objectives" className="bg-[#e54c32] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Objectives of the Collaborative
            </h2>

            <p className="mt-6 text-base leading-relaxed text-white/90 sm:text-lg">
              The main objective of the Collaborative Action for Childcare strategy
              is to cultivate a culture of joint, ecosystem-wide action towards
              delivering quality and affordable childcare services.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm">
              <h3 className="text-lg font-semibold text-white">
                Pooled Learning & Resources
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Enhance pooled learning and resource mobilization to strengthen
                the childcare ecosystem in{" "}
                Kenya.
              </p>
            </div>

            <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm">
              <h3 className="text-lg font-semibold text-white">
                Research & Evidence
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Strengthen research and evidence generation for quality childcare
                delivery by leveraging technical expertise to address shared
                needs and challenges.
              </p>
            </div>

            <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm">
              <h3 className="text-lg font-semibold text-white">
                Partnerships & Coordination
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Strengthen partnerships and coordination among stakeholders
                across the childcare ecosystem to improve collective impact.
              </p>
            </div>

            <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm">
              <h3 className="text-lg font-semibold text-white">
                Technical Working Groups
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Establish thematic technical working groups under the CAC to
                expedite the design and implementation of priority interventions.
              </p>
            </div>

            <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm sm:col-span-2 lg:col-span-1">
              <h3 className="text-lg font-semibold text-white">
                Advancing the Childcare Agenda
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Champion the childcare agenda through advocacy, collaboration,
                and engagement with public and private sector actors.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Principle Section */}
      <section id="principles" className="bg-black/80 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Guiding Principles
            </h2>
            <p className="mt-6 text-base leading-relaxed text-white/90 sm:text-lg">
              The Collaborative conducts its work guided by a set of shared principles
              that ensure integrity, equity, accountability, and sustainable impact
              across the childcare ecosystem.
            </p>
          </div>

          {/* Principles Grid */}
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            {/* 01 */}
            <div className="rounded-xl bg-white/10 p-6">
              <span className="text-sm font-semibold text-[#e54c32]">01</span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Best Interests of the Child
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                All members ensure the child remains at the core of every intervention.
                Decisions and programs are designed and implemented in the best
                interests of the child.
              </p>
            </div>

            {/* 02 */}
            <div className="rounded-xl bg-white/10 p-6">
              <span className="text-sm font-semibold text-[#e54c32]">02</span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Leave No One Behind
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Members commit to diversity, equity, and inclusion, striving to ensure
                access to quality childcare for all children while advancing
                gender-transformative approaches.
              </p>
            </div>

            {/* 03 */}
            <div className="rounded-xl bg-white/10 p-6">
              <span className="text-sm font-semibold text-[#e54c32]">03</span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Partnerships for Sustainable Impact
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Members collaborate to create sustainable, positive outcomes for
                children and women in childcare, grounded in mutual trust, respect,
                commitment, and shared values.
              </p>
            </div>

            {/* 04 */}
            <div className="rounded-xl bg-white/10 p-6">
              <span className="text-sm font-semibold text-[#e54c32]">04</span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Transparency & Accountability
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Members hold themselves and one another accountable for actions,
                decisions, and outcomes, while openly sharing information to enhance
                learning and measurable impact.
              </p>
            </div>

            {/* 05 */}
            <div className="rounded-xl bg-white/10 p-6">
              <span className="text-sm font-semibold text-[#e54c32]">05</span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                High-Quality Learning & Nurturing Care
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Members identify, model, and scale best practices in nurturing care and
                quality learning, supporting their adoption across regions and
                countries.
              </p>
            </div>

            {/* 06 */}
            <div className="rounded-xl bg-white/10 p-6">
              <span className="text-sm font-semibold text-[#e54c32]">06</span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Local Ownership
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                The Collaborative promotes joint fundraising and resource mobilization
                while strengthening local agencies, partners, and voices to drive
                sustainable childcare solutions.
              </p>
            </div>

            {/* 07 */}
            <div className="rounded-xl bg-white/10 p-6">
              <span className="text-sm font-semibold text-[#e54c32]">07</span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Responsible & Synergistic Sharing
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Members leverage each actor’s niche, respect organizational roles, and
                build on collective strengths to address gaps and expand shared
                capacity.
              </p>
            </div>

            {/* 08 */}
            <div className="rounded-xl bg-white/10 p-6">
              <span className="text-sm font-semibold text-[#e54c32]">08</span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Recognition of Partner Contributions
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Contributions of all partners are acknowledged and respected, with
                trust-based collaboration with national and county governments as key
                coordinating leaders.
              </p>
            </div>

            {/* 09 */}
            <div className="rounded-xl bg-white/10 p-6">
              <span className="text-sm font-semibold text-[#e54c32]">09</span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Communication & Branding
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Members commit to open, clear communication, aligning priorities,
                developing shared language, and maintaining strong working
                relationships through effective channels.
              </p>
            </div>

            {/* 10 */}
            <div className="rounded-xl bg-white/10 p-6 sm:col-span-2 lg:col-span-1">
              <span className="text-sm font-semibold text-[#e54c32]">10</span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Conflict Resolution
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Members strive to work in a conflict-sensitive manner, encouraging open
                dialogue and escalating unresolved issues to the steering committee
                when necessary.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Part  */}
      <section id="twgs" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-black/80 sm:text-4xl">
              Thematic Working Groups
            </h2>
            <p className="mt-6 text-base leading-relaxed text-black/70 sm:text-lg">
              The Collaborative advances its objectives through thematic technical
              working groups (TWGs) that bring together diverse expertise to design,
              coordinate, and implement targeted interventions across the childcare
              ecosystem.
            </p>
          </div>

          {/* TWGs Grid */}
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            
            {/* Women in Childcare */}
            <div className="group rounded-xl border border-black/10 p-6 transition hover:border-[#e54c32]">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#e54c32]/10 text-[#e54c32]">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-black/80">
                Women in Childcare TWG
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-black/70">
                Advances the dignity, leadership, and economic empowerment of women
                working across the childcare sector.
              </p>
            </div>

            {/* Special Needs & Inclusion */}
            <div className="group rounded-xl border border-black/10 p-6 transition hover:border-[#e54c32]">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#e54c32]/10 text-[#e54c32]">
                <Accessibility className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-black/80">
                Special Needs & Inclusion TWG
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-black/70">
                Promotes inclusive childcare systems that respond to the needs of
                children with disabilities and other special needs.
              </p>
            </div>

            {/* Legal & Policy */}
            <div className="group rounded-xl border border-black/10 p-6 transition hover:border-[#e54c32]">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#e54c32]/10 text-[#e54c32]">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-black/80">
                Childcare Legal, Policy & Regulatory Reforms TWG
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-black/70">
                Supports legal, policy, and regulatory reforms that enable the
                provision of quality, affordable childcare services.
              </p>
            </div>

            {/* Maternal & Child Health */}
            <div className="group rounded-xl border border-black/10 p-6 transition hover:border-[#e54c32]">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#e54c32]/10 text-[#e54c32]">
                <HeartPulse className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-black/80">
                Maternal & Child Health Promotion TWG
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-black/70">
                Promotes integrated approaches linking childcare with maternal and
                child health, nutrition, and early childhood development.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="join" className="bg-[#e54c32] py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          
          {/* Heading */}
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Join the Collaborative Action
            <span className="block">
              for Quality Childcare
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            The Collaborative Action for Childcare brings together governments,
            civil society, researchers, and childcare enterprises to advance
            coordinated, inclusive, and sustainable solutions for quality,
            affordable childcare.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-sm font-semibold text-[#e54c32] shadow-md transition hover:bg-white/90"
            >
              Join the Collaborative
            </a>

            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/60 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Partner With Us
            </a>
          </div>

          {/* Supporting note */}
          <p className="mt-8 text-xs text-white/80">
            Together, we can strengthen childcare systems and give every child a
            better start in life.
          </p>

        </div>
      </section>


    </main>
  );
}
