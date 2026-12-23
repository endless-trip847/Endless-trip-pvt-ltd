import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { track } from "@/lib/analytics";

const STORIES = [
  {
    title: "A Weekend in Paris",
    tag: "Romantic",
    image: "/trips/swiss-and-paris-paris.jpg",
    country: "france",
  },
  {
    title: "Mysterious Apulia",
    tag: "Discovery",
    image: "/countries/italy.jpg",
    country: "italy",
  },
  {
    title: "Alpine Switzerland",
    tag: "Slow travel",
    image: "/trips/panoramic-switzerland-switzerland-and-paris.jpg",
    country: "switzerland",
  },
  {
    title: "Prague & the Danube",
    tag: "Family",
    image: "/trips/prague-vienna-and-budapest-tour-package-prague-budapest.jpg",
    country: "czechia",
  },
  {
    title: "Turkish Horizons",
    tag: "Friends",
    image: "/trips/discover-wonders-of-turkey-turkey.jpg",
    country: "turkey",
  },
  {
    title: "Grand Europe",
    tag: "Slow travel",
    image: "/trips/swiss-and-paris-paris.jpg",
    country: "france",
  },
] as const;

const MOODS = ["All", "Romantic", "Family", "Friends", "Slow travel", "Discovery"] as const;

export function EuropeStories() {
  const [mood, setMood] = useState<(typeof MOODS)[number]>("All");

  const visible =
    mood === "All" ? STORIES : STORIES.filter((s) => s.tag === mood);

  return (
    <section className="bg-cream px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-light leading-[1.15] tracking-tight text-ink md:text-5xl text-balance">
              Places that set the mood
            </h2>
          </div>
          <ul className="flex flex-wrap gap-x-1 gap-y-2 text-sm">
            {MOODS.map((m) => (
              <li key={m}>
                <button
                  type="button"
                  onClick={() => {
                    setMood(m);
                    track("search_performed", {
                      query: m,
                      resultCount: m === "All" ? STORIES.length : STORIES.filter((s) => s.tag === m).length,
                      source: "home_mood",
                      path: "/",
                    });
                  }}
                  className={[
                    "rounded-full px-3 py-1.5 transition",
                    mood === m
                      ? "bg-ink font-medium text-cream"
                      : "text-muted-foreground hover:text-ink",
                  ].join(" ")}
                >
                  {m}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
          {visible.map((s) => (
            <Link
              key={s.title}
              to="/destinations/$country"
              params={{ country: s.country }}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-md bg-sand">
                <div className="aspect-[16/11] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <span className="absolute left-4 top-4 rounded-full bg-cream/92 px-3 py-1 text-[0.7rem] font-medium tracking-wide text-ink/80 backdrop-blur-sm">
                  {s.tag}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-light tracking-tight text-ink md:text-[1.75rem]">
                {s.title}
              </h3>
            </Link>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="py-16 text-center text-sm text-muted-foreground">
            No places in this mood yet — try another filter.
          </p>
        )}
      </div>
    </section>
  );
}
