import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getCountryPage } from "@/data/country-page";
import { CountryHeroCarousel } from "@/components/site/CountryHeroCarousel";
import { CountryGalleryStrip } from "@/components/site/CountryGalleryStrip";
import { CountryMap } from "@/components/site/CountryMap";
import { CountryPlaceStage } from "@/components/site/CountryPlaceStage";
import { RecommendationAsk } from "@/components/site/RecommendationAsk";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/destinations_/$country")({
  loader: ({ params }) => {
    const page = getCountryPage(params.country);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Country | Endless Trips" }] };
    const { country, jsonLd } = loaderData;
    const head = pageHead({
      title: `${country.name} — when to go, budget and days | Endless Trips`,
      description: `${country.name}: ${country.bestTime}. ${country.days}. Typical budget ${country.budget} per person. Places, maps, flights and entry notes for Indian travellers.`,
      path: `/destinations/${params.country}`,
      image: country.image,
    });
    return {
      ...head,
      scripts: jsonLd.map((doc) => ({
        type: "application/ld+json",
        children: JSON.stringify(doc),
      })),
    };
  },
  component: CountryPage,
});

function CountryPage() {
  const { country, guide, places, notes, slides, gallery, inclusions, exclusions } =
    Route.useLoaderData();
  const [activePlace, setActivePlace] = useState(0);

  useEffect(() => {
    setActivePlace(0);
  }, [country.slug]);

  return (
    <article className="bg-cream">
      <CountryHeroCarousel slides={slides}>
        <nav
          aria-label="Breadcrumb"
          className="mb-4 text-xs uppercase tracking-[0.2em] text-cream/60"
        >
          <Link to="/" className="hover:text-cream">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/destinations" className="hover:text-cream">
            Countries
          </Link>
          <span className="mx-2">/</span>
          <span className="text-cream/90">{country.name}</span>
        </nav>
        <p className="eyebrow text-brass-light">
          {country.region === "domestic" ? "India" : "Country guide"}
        </p>
        <h1 className="mt-3 font-display text-5xl font-light leading-[0.95] tracking-tight text-cream md:text-7xl">
          {country.name}
        </h1>
        <p className="mt-4 max-w-xl font-serif text-xl font-light text-cream/90 md:text-2xl">
          {country.tagline}
        </p>
      </CountryHeroCarousel>

      <div className="relative z-10 mx-auto -mt-8 max-w-[1400px] px-6 md:px-10">
        <dl className="grid gap-6 rounded-[1.6rem] bg-ivory/95 px-6 py-8 shadow-luxe backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-4 md:px-10">
          <Fact label="Best time" value={country.bestTime} />
          <Fact label="Days" value={country.days} />
          <Fact label="Budget" value={country.budget} />
          <Fact label="Flights" value={country.flights} />
        </dl>
      </div>

      <CountryGalleryStrip slides={gallery} />

      <section className="mx-auto max-w-[1400px] px-6 pt-14 md:px-10">
        <p className="max-w-3xl font-serif text-2xl font-light leading-relaxed text-ink md:text-3xl">
          {country.intro}
        </p>
        <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
          {country.budgetNote} {country.daysNote}
        </p>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-10 md:py-16">
        {guide ? (
          <CountryMap
            countryName={country.name}
            mapSrc={guide.map}
            places={places}
            notes={notes}
            activeIndex={activePlace}
            onActiveIndexChange={setActivePlace}
          />
        ) : null}
      </div>

      <CountryPlaceStage
        places={places}
        notes={notes}
        activeIndex={activePlace}
        onActiveIndexChange={setActivePlace}
      />

      <section className="bg-cream px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-2 lg:grid-cols-4">
          {gallery.slice(0, 4).map((slide, index) => (
            <figure
              key={`${slide.src}-mosaic-${index}`}
              className={`overflow-hidden rounded-[1.4rem] bg-sand shadow-soft ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading="lazy"
                className={`w-full object-cover ${index === 0 ? "aspect-[4/3] md:h-full" : "aspect-[4/3]"}`}
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-cream px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm tracking-wide text-muted-foreground">Usually included</p>
            <ul className="mt-6 space-y-3">
              {inclusions.map((item) => (
                <li key={item} className="rounded-2xl bg-ivory px-5 py-4 text-sm leading-6 text-ink/80 shadow-soft">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm tracking-wide text-muted-foreground">Usually outside the land cost</p>
            <ul className="mt-6 space-y-3">
              {exclusions.map((item) => (
                <li key={item} className="rounded-2xl bg-ivory px-5 py-4 text-sm leading-6 text-ink/80 shadow-soft">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-cream via-sand/40 to-cream px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm tracking-wide text-muted-foreground">Before you go</p>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {country.requirements.map((item) => (
              <li
                key={item}
                className="rounded-2xl bg-ivory px-5 py-4 text-sm leading-6 text-ink/80 shadow-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream px-6 pb-20 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <RecommendationAsk
            defaultDestination={country.name}
            heading={`Thinking of ${country.name}?`}
            intro="Share the vibe, the occasion, who is travelling, and your dates."
          />
        </div>
      </section>
    </article>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.16em] text-brass">{label}</dt>
      <dd className="mt-2 font-serif text-2xl font-light text-ink">{value}</dd>
    </div>
  );
}
