import { createFileRoute, Link } from "@tanstack/react-router";
import { listJourneys } from "@/data/journeys";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/journeys")({
  head: () =>
    pageHead({
      title: "Journeys by trip type — Honeymoon, family, friends | Endless Trips",
      description:
        "Honeymoon, family, friends, slow travel and celebration journeys planned from India. Each page names the trip type and the countries that usually fit.",
      path: "/journeys",
    }),
  loader: () => ({ journeys: listJourneys() }),
  component: JourneysPage,
});

function JourneysPage() {
  const { journeys } = Route.useLoaderData();

  return (
    <div className="bg-cream">
      <section className="bg-teal pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="eyebrow text-brass-light">Journeys</p>
          <div className="mt-3 brass-rule" />
          <h1 className="mt-6 max-w-5xl font-display text-4xl font-light leading-[0.95] tracking-tight text-cream md:text-7xl text-balance">
            Start with the trip.{" "}
            <em className="font-serif italic font-light">Then the country.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/70">
            Honeymoon, family, friends, slow travel, or a celebration — each
            page is a real URL, with the countries that usually fit.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1400px] gap-6 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">
        {journeys.map((journey) => (
          <Link
            key={journey.slug}
            to="/journeys/$slug"
            params={{ slug: journey.slug }}
            className="rounded-2xl border border-border bg-ivory p-8 transition hover:border-teal/30"
          >
            <p className="eyebrow">{journey.name}</p>
            <h2 className="mt-3 font-display text-3xl font-light">{journey.title}</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              {journey.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
