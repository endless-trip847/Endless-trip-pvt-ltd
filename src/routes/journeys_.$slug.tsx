import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { RecommendationAsk } from "@/components/site/RecommendationAsk";
import { getJourney, journeyCountries, journeyJsonLd } from "@/data/journeys";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/journeys_/$slug")({
  loader: ({ params }) => {
    const journey = getJourney(params.slug);
    if (!journey) throw notFound();
    return { journey, countries: journeyCountries(params.slug) };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Journey | Endless Trips" }] };
    const head = pageHead({
      title: `${loaderData.journey.title} | Endless Trips`,
      description: loaderData.journey.description,
      path: `/journeys/${params.slug}`,
    });
    return {
      ...head,
      scripts: journeyJsonLd(params.slug).map((doc) => ({
        type: "application/ld+json",
        children: JSON.stringify(doc),
      })),
    };
  },
  component: JourneyPage,
});

function JourneyPage() {
  const { journey, countries } = Route.useLoaderData();

  return (
    <article className="bg-cream">
      <section className="bg-teal pb-16 pt-28 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.2em] text-cream/60">
            <Link to="/" className="hover:text-cream">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/journeys" className="hover:text-cream">
              Journeys
            </Link>
            <span className="mx-2">/</span>
            <span className="text-cream/90">{journey.name}</span>
          </nav>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-light leading-[0.95] tracking-tight text-cream md:text-7xl">
            {journey.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">{journey.intro}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
        <p className="text-sm tracking-wide text-muted-foreground">How we usually shape it</p>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {journey.shapes.map((item) => (
            <li key={item} className="rounded-2xl bg-ivory px-5 py-4 text-sm leading-6 text-ink/80 shadow-soft">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-16 md:px-10">
        <h2 className="font-display text-3xl font-light md:text-4xl">Countries that often fit</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <Link
              key={country.slug}
              to="/destinations/$country"
              params={{ country: country.slug }}
              className="overflow-hidden rounded-2xl bg-ivory shadow-soft"
            >
              <img
                src={country.image}
                alt={country.imageAlt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="p-5">
                <h3 className="font-display text-2xl font-light">{country.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {country.days} · from {country.budget}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <RecommendationAsk
            heading={`Planning a ${journey.name.toLowerCase()}?`}
            intro="Share the vibe, who is travelling, and your dates. We will recommend the country and the pace."
          />
        </div>
      </section>
    </article>
  );
}
