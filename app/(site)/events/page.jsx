import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import PageHero from "@/components/layouts/PageHero";
import ContributeBand from "@/components/ui/ContributeBand";
import {
  getEventStatus,
  getPastEvents,
  getUpcomingEvents,
} from "@/lib/content/events";

export const metadata = {
  title: "Events & Convenings",
  description:
    "Convenings and dialogues that bring policymakers, practitioners, researchers, and funders together to accelerate collective action on childcare.",
  alternates: { canonical: "/events" },
};

function EventRow({ event, reverse = false }) {
  const status = getEventStatus(event);

  return (
    <article
      className={`grid items-center gap-10 md:grid-cols-2 ${
        reverse ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-[var(--cream-deep)] shadow-lg">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      <div>
        <span
          className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${
            status === "Upcoming"
              ? "bg-[var(--brand)]/10 text-[var(--brand)]"
              : "bg-black/5 text-black/60"
          }`}
        >
          {status}
        </span>
        <h3 className="mb-4 text-2xl font-semibold text-black">{event.title}</h3>
        <p className="mb-6 leading-relaxed">{event.excerpt}</p>
        <div className="mb-6 flex flex-wrap gap-6 text-sm">
          <span className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[var(--brand)]" />
            {event.dateDisplay}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[var(--brand)]" />
            {event.location}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-2 font-medium text-[var(--brand)] hover:underline"
          >
            View details
            <ArrowRight className="h-4 w-4" />
          </Link>
          {event.externalUrl ? (
            <a
              href={event.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-black/70 hover:text-[var(--brand)]"
            >
              {event.ctaLabel || "View on ACF website"}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function EventsPage() {
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();

  return (
    <main id="main-content" className="bg-white text-[var(--muted)]">
      <PageHero
        title="Events & Convenings"
        description="The Collaborative Action for Childcare convenes diverse actors to learn together, align priorities, and accelerate collective action across the childcare ecosystem."
      />

      <section className="py-24">
        <div className="mx-auto max-w-6xl space-y-20 px-6">
          {upcoming.length > 0 ? (
            <div>
              <h2 className="mb-10 text-xl font-semibold text-black">Upcoming</h2>
              <div className="space-y-16">
                {upcoming.map((event, index) => (
                  <EventRow
                    key={event.slug}
                    event={event}
                    reverse={index % 2 === 1}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {past.length > 0 ? (
            <div>
              <h2 className="mb-10 text-xl font-semibold text-black">Past</h2>
              <div className="space-y-16">
                {past.map((event, index) => (
                  <EventRow
                    key={event.slug}
                    event={event}
                    reverse={index % 2 === 1}
                  />
                ))}
              </div>
            </div>
          ) : null}

          <ContributeBand />
        </div>
      </section>
    </main>
  );
}
