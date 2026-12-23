import { createFileRoute, Link } from "@tanstack/react-router";
import { COUNTRIES, featuredCountries } from "@/data/countries";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/destinations")({
  head: () =>
    pageHead({
      title: "Countries — Where to go, and when | Endless Trips",
      description:
        "Country guides for Indian travellers — best time to visit, typical budget, recommended days, places, flights and entry notes.",
      path: "/destinations",
    }),
  component: DestinationsPage,
});

function DestinationsPage() {
  const featured = featuredCountries();
  const moreWorld = COUNTRIES.filter(
    (country) => country.region === "international" && !country.featured,
  );
  const indiaHub = COUNTRIES.find((country) => country.slug === "india");
  const india = COUNTRIES.filter(
    (country) => country.region === "domestic" && country.slug !== "india",
  );

  return (
    <div className="bg-cream">
      <section className="bg-teal pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="eyebrow text-brass-light">Countries</p>
          <div className="mt-3 brass-rule" />
          <h1 className="mt-6 max-w-5xl font-display text-4xl font-light leading-[0.95] tracking-tight text-cream md:text-7xl text-balance">
            Start with a country.{" "}
            <em className="font-serif italic font-light">We will shape the days.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/70">
            Best time, a typical budget, how many days to keep, and the places
            worth the journey — with maps, photographs and notes written for
            Indian travellers.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 pb-24 md:px-10">
        <CountryGroup
          title="Countries we highlight"
          note={`${featured.length} countries`}
          items={featured}
          large
        />
        <CountryGroup
          title="Further afield"
          note={`${moreWorld.length} countries`}
          items={moreWorld}
        />
        <CountryGroup
          title="Within India"
          note={`${india.length} regions`}
          items={india}
          lead={indiaHub}
        />
      </div>
    </div>
  );
}

function CountryGroup({
  title,
  note,
  items,
  large = false,
  lead,
}: {
  title: string;
  note: string;
  items: typeof COUNTRIES;
  large?: boolean;
  lead?: (typeof COUNTRIES)[number];
}) {
  if (!items.length && !lead) return null;
  return (
    <section className="mt-20 first:mt-14 md:mt-28 md:first:mt-20">
      <div className="flex items-end justify-between border-b border-border pb-4">
        <h2 className="font-display text-3xl font-light md:text-4xl">{title}</h2>
        <span className="text-[11px] font-semibold uppercase tracking-widest text-brass">
          {note}
        </span>
      </div>
      {lead ? (
        <div className="mt-10 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          <CountryCard country={lead} large />
        </div>
      ) : null}
      <div
        className={
          large
            ? "mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
            : "mt-10 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4"
        }
      >
        {items.map((country) => (
          <CountryCard key={country.slug} country={country} large={large} />
        ))}
      </div>
    </section>
  );
}

function CountryCard({
  country,
  large = false,
}: {
  country: (typeof COUNTRIES)[number];
  large?: boolean;
}) {
  return (
    <Link
      to="/destinations/$country"
      params={{ country: country.slug }}
      className="group block overflow-hidden rounded-2xl shadow-luxe"
    >
      <div
        className={`relative overflow-hidden bg-sand ${
          large ? "aspect-[4/5]" : "aspect-[3/4]"
        }`}
      >
        <img
          src={country.image}
          alt={country.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/85 via-teal-deep/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-cream md:p-5">
          <h3 className="font-display text-2xl font-light text-cream drop-shadow md:text-3xl">
            {country.name}
          </h3>
          <p className="mt-1 text-xs text-brass-light">
            {country.bestTime} · {country.days}
          </p>
        </div>
      </div>
    </Link>
  );
}
