import Hero from "@/components/home/Hero";
import Ecosystem from "@/components/home/Ecosystem";
import WorkingGroups from "@/components/home/WorkingGroups";
import FeaturedEvent from "@/components/home/FeaturedEvent";
import Insights from "@/components/home/Insights";
import ContributeBand from "@/components/ui/ContributeBand";

export default function HomePage() {
  return (
    <main id="main-content" className="bg-[var(--cream)]">
      <Hero />
      <Ecosystem />
      <WorkingGroups />
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <ContributeBand />
        </div>
      </section>
      <FeaturedEvent />
      <Insights />
    </main>
  );
}
