import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import {
  getAllEventSlugs,
  getEventBySlug,
  getEventStatus,
} from "@/lib/content/events";

export function generateStaticParams() {
  return getAllEventSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event not found" };

  return {
    title: event.title,
    description: event.excerpt,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: {
      title: event.title,
      description: event.excerpt,
      images: [event.image],
    },
  };
}

function EventBody({ body }) {
  return (
    <div className="mt-10 space-y-6 text-base leading-relaxed">
      {body.map((block, index) => {
        if (typeof block === "string") {
          return <p key={`p-${index}`}>{block}</p>;
        }

        if (block.type === "lead") {
          return (
            <p
              key={`lead-${index}`}
              className="text-xl font-semibold text-black/80"
            >
              {block.text}
            </p>
          );
        }

        if (block.type === "heading") {
          return (
            <h2
              key={`h-${index}`}
              className="pt-2 text-xl font-semibold text-black"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={`list-${index}`} className="list-disc space-y-2 pl-5">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        return <p key={`p-${index}`}>{block.text}</p>;
      })}
    </div>
  );
}

export default async function EventDetailPage({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const status = getEventStatus(event);
  const ctaIntent = event.ctaIntent || "other";
  const ctaLabel = event.ctaLabel || "Contact the Secretariat";
  const ctaBlurb =
    event.ctaBlurb ||
    "Reach out to the CAC Secretariat to express interest or request more information about this convening.";

  return (
    <main id="main-content" className="bg-white text-[var(--muted)]">
      <article>
        <div className="relative h-64 w-full md:h-96">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-3xl px-6 pb-10">
            <Link
              href="/events"
              className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to events
            </Link>
            <span
              className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                status === "Upcoming"
                  ? "bg-white/20 text-white"
                  : "bg-white/10 text-white/80"
              }`}
            >
              {status}
            </span>
            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              {event.title}
            </h1>
            <div className="mt-4 flex flex-wrap gap-6 text-sm text-white/90">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {event.dateDisplay}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {event.location}
              </span>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-16">
          <p className="text-lg font-medium leading-relaxed text-black/80">
            {event.excerpt}
          </p>
          <EventBody body={event.body} />

          {status === "Upcoming" || event.externalUrl ? (
            <div className="mt-14 rounded-2xl border border-black/10 p-8">
              <h2 className="text-xl font-semibold text-black">
                {event.ctaHeading ||
                  (status === "Upcoming"
                    ? "Interested in attending?"
                    : "Learn more")}
              </h2>
              <p className="mt-3 leading-relaxed">{ctaBlurb}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {event.externalUrl ? (
                  <a
                    href={event.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-hover)]"
                  >
                    {ctaLabel}
                  </a>
                ) : (
                  <Link
                    href={`/contact?intent=${ctaIntent}`}
                    className="inline-flex rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-hover)]"
                  >
                    {ctaLabel}
                  </Link>
                )}
                <Link
                  href={`/contact?intent=${ctaIntent}`}
                  className="inline-flex rounded-lg border border-black/15 px-5 py-2.5 text-sm font-semibold text-black/80 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                >
                  Contact the Secretariat
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </article>
    </main>
  );
}
