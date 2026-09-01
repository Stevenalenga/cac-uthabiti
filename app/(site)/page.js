import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import Ecosystem from "@/components/home/Ecosystem";
import WorkingGroups from "@/components/home/WorkingGroups";
import Journey from "@/components/home/Journey";
import PanAfrican from "@/components/home/PanAfrican";
import FeaturedEvent from "@/components/home/FeaturedEvent";
import Insights from "@/components/home/Insights";
import JoinBand from "@/components/home/JoinBand";

export default function HomePage() {
  return (
    <main id="main-content" className="bg-[var(--cream)]">
      <Hero />
      <StatsBar />
      <Ecosystem />
      <WorkingGroups />
      <Journey />
      <PanAfrican />
      <FeaturedEvent />
      <Insights />
      <JoinBand />
    </main>
  );
}
