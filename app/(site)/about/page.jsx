import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/layouts/PageHero";
import SectionCta from "@/components/ui/SectionCta";
import { photos, photoPosition } from "@/lib/content/photos";
import { siteConfig } from "@/lib/content/site";

export const metadata = {
  title: "About CAC",
  description:
    "The story of the Collaborative Action for Childcare: from a Kenya coordination project to a Pan-African platform for quality, affordable and accessible childcare.",
  alternates: { canonical: "/about" },
};

const timeline = [
  {
    year: "2021–2023",
    title: "Founded in Kenya",
    text: "CAC emerged through the Collaborative Action for Childcare in Kenya project (April 2021–April 2023), hosted by Uthabiti Africa. The work showed an ecosystem hampered less by a lack of resources than by insufficient coordination.",
  },
  {
    year: "2023–2024",
    title: "Thematic Working Groups",
    text: "Partners organised around shared priorities—women in childcare, inclusion, policy and regulation, and maternal and child health—creating spaces to pool expertise and advance collective thinking.",
  },
  {
    year: "May 2025",
    title: "Africa Childcare Forum, Kigali",
    text: "The first continental Forum (ACFKigali2025) convened policymakers, practitioners, caregivers and researchers to treat childcare as essential social infrastructure—and adopted the Kigali Commitments.",
  },
  {
    year: "October 2026",
    title: "Africa Childcare Forum, Mombasa",
    text: "The second Forum (ACFMombasa2026) carried the theme Uniting for Care: Africa’s Call to the World—a co-learning platform for policy, investment and African-led innovation.",
  },
  {
    year: "May 2027",
    title: "Africa Childcare Forum, Uganda",
    text: "ACFUganda2027 takes the conversation to financing Africa’s childcare future, with Uganda as proposed host and CAC as co-host, toward quality, affordable childcare for all by 2035.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-white text-[var(--muted)]">
      <PageHero
        title="About the Collaborative"
        description="CAC is a platform for cooperation, co-creation and learning—bringing governments, practitioners, researchers, funders, businesses and communities together to build childcare systems that help little children thrive."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
              Who we are
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-black">
              An ecosystem platform, not a parallel programme
            </h2>
            <p className="mt-5 leading-relaxed">
              The Collaborative Action for Childcare (CAC) was initiated by{" "}
              {siteConfig.hostedBy} to accelerate quality, affordable and
              accessible childcare. We convene actors, align priorities through
              thematic working groups, share evidence openly, and support
              reforms that keep children at the centre.
            </p>
            <p className="mt-4 leading-relaxed">
              Lasting change happens when the ecosystem works together—aligning
              efforts and building on each other&apos;s strengths, rather than
              inventing competition where collaboration should lead.
            </p>
            <Link
              href="/contact?intent=join"
              className="mt-6 inline-flex text-sm font-semibold text-[var(--brand)] hover:underline"
            >
              Get involved →
            </Link>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem] bg-[var(--cream-deep)]">
            <Image
              src={photos.convening.src}
              alt={photos.convening.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              style={photoPosition(photos.convening)}
            />
          </div>
        </div>
      </section>

      <section className="bg-[var(--cream)] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
            Our History
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-black sm:text-4xl">
            From a Kenya coordination project to a Pan-African movement
          </h2>
          <p className="mt-5 max-w-3xl leading-relaxed">
            CAC began with a practical insight in Kenya: the childcare ecosystem
            was rich in commitment and creativity, yet thin on coordination.
            When actors compete for the same scarce attention, funding and
            policy windows, collective impact suffers—even when individual
            programmes succeed.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed">
            Hosted by {siteConfig.hostedBy}, the 2021–2023 Kenya project became
            a learning ground. Partners practised pooled learning, honest
            policy dialogue, and government-led systems change. That experience
            is why CAC is Pan-African in ambition today: Kenya remains a
            founding context, while partners across Africa—and beyond—join to
            share knowledge, evidence and advocacy for quality childcare.
          </p>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">
            <ol className="space-y-8">
              {timeline.map((item) => (
                <li key={item.year} className="border-l-2 border-[var(--brand)] pl-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
                    {item.year}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-black">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed">{item.text}</p>
                </li>
              ))}
            </ol>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem] bg-[var(--cream-deep)]">
              <Image
                src={photos.network.src}
                alt={photos.network.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                style={photoPosition(photos.network)}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionCta
            heading="Be part of the next chapter"
            text="Whether you represent a government, a care enterprise, a research team or a community organisation, there is a place for you in the Collaborative."
            label="Get involved →"
            showMailto
          />
        </div>
      </section>
    </main>
  );
}
