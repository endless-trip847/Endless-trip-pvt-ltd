import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { searchCountries } from "@/data/countries";
import { track } from "@/lib/analytics";

export function DestinationSearch() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchCountries(query), [query]);
  const searching = query.trim().length > 0;

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    track("search_performed", {
      query: query.trim(),
      resultCount: results.length,
      source: "destinations",
      path: "/destinations",
    });
  }

  return (
    <section className="mx-auto max-w-[1400px] px-6 pt-10 md:px-10">
      <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-ivory p-5 md:p-6">
        <label className="block" htmlFor="destination-search">
          <span className="text-sm font-medium text-ink">Search a country, city, or region</span>
          <input
            id="destination-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Kashmir, Bali, Italy, honeymoon coast..."
            className="mt-3 w-full rounded-xl border border-border bg-cream px-4 py-3 text-base focus:border-teal/40 focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="mt-4 inline-flex min-h-11 items-center rounded-full bg-teal px-5 py-2 text-sm font-medium text-cream"
        >
          Search guides
        </button>
      </form>

      {searching ? (
        <div className="mt-8">
          <p className="text-sm text-muted-foreground">
            {results.length} {results.length === 1 ? "guide" : "guides"} for “{query.trim()}”
          </p>
          {results.length ? (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((country) => (
                <li key={country.slug}>
                  <Link
                    to="/destinations/$country"
                    params={{ country: country.slug }}
                    className="block rounded-2xl border border-border bg-ivory px-5 py-4 transition hover:border-teal/30"
                  >
                    <p className="font-display text-2xl font-light">{country.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {country.bestTime} · {country.days} · {country.budget}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              No guide matched that search. Try a country name, or tell us the vibe
              and we will recommend.
            </p>
          )}
        </div>
      ) : null}
    </section>
  );
}
