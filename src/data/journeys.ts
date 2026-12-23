/**
 * Journey catalogue module.
 *
 * Callers ask for a trip type or the full list. Copy, suggested countries,
 * and lookup stay inside this module.
 */

import { getCountry, type CountryGuide } from "@/data/countries";
import { breadcrumbJsonLd, canonicalUrl, SITE } from "@/lib/site";

export type JourneyGuide = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  shapes: string[];
  countrySlugs: string[];
};

const JOURNEYS: JourneyGuide[] = [
  {
    slug: "honeymoon",
    name: "Honeymoon",
    title: "Honeymoon journeys from India",
    description:
      "Private honeymoon planning for Indian couples — Bali, Italy, Switzerland, Kashmir and slower island or lake journeys, shaped around pace and privacy.",
    intro:
      "A honeymoon works when the days are not packed. We plan the arrival, the room, and one or two places done properly — Bali, the Italian lakes, Switzerland, Kashmir, or a quieter coast — around how you actually want to spend the first trip together.",
    shapes: [
      "A private arrival and a room that feels like the trip, not a corridor.",
      "One base, or two, so the days are not lost to transfers.",
      "Meals, a celebration, and time that is not scheduled.",
    ],
    countrySlugs: ["indonesia", "italy", "switzerland", "kashmir", "greece", "kerala"],
  },
  {
    slug: "family",
    name: "Family holiday",
    title: "Family holidays from India",
    description:
      "Family journeys planned from India — Europe, Dubai, Singapore, Kerala and hill routes with stays, transfers and days that suit mixed ages.",
    intro:
      "Family travel fails when the day is too long for the youngest person. We plan rooms, road time, meals, and a pace that lets grandparents and children share the same journey — in Europe, the Gulf, Southeast Asia, or closer to home.",
    shapes: [
      "Connecting rooms or apartments, not a scramble at check-in.",
      "Shorter transfers and one main outing a day.",
      "Food, rest, and a plan B when weather or energy changes.",
    ],
    countrySlugs: ["united-arab-emirates", "singapore", "switzerland", "kerala", "himachal", "italy"],
  },
  {
    slug: "friends",
    name: "Friends trip",
    title: "Friends trips from India",
    description:
      "Friends' journeys from India — Turkey, Spain, Goa, Vietnam and city breaks with a shared base, evenings, and enough free time.",
    intro:
      "A friends trip needs a shared base and evenings that are not over-planned. We look at flights from Indian cities, a neighbourhood that works for the group, and a few days with room to split up.",
    shapes: [
      "One stay the group can actually share.",
      "A mix of one planned day and open evenings.",
      "Clear costs before anyone books a flight.",
    ],
    countrySlugs: ["turkey", "spain", "goa", "vietnam", "hungary", "czechia"],
  },
  {
    slug: "slow-travel",
    name: "Slow travel",
    title: "Slow travel journeys from India",
    description:
      "Unhurried holidays from India — France, Italy, Japan, Kerala and lake or hill journeys with fewer bases and longer days in one place.",
    intro:
      "Slow travel is a short list of places and enough nights in each. We plan France, Italy, Japan, Kerala, or a hill week so the journey is felt, not collected as stamps.",
    shapes: [
      "Fewer hotels, longer stays.",
      "Mornings that are not built around a coach departure.",
      "A table, a walk, and one place understood properly.",
    ],
    countrySlugs: ["france", "italy", "japan", "kerala", "austria", "kashmir"],
  },
  {
    slug: "celebration",
    name: "Celebration",
    title: "Anniversary and celebration trips from India",
    description:
      "Anniversary and celebration journeys from India — a private table, a considered stay, and a destination that fits the occasion.",
    intro:
      "A celebration trip is often one beautiful stay and a few days around it. We plan the room, the meal, and the destination — Italy, Greece, Dubai, Kashmir, or a city you already love — around the date that matters.",
    shapes: [
      "The date held, the room requested, the meal arranged.",
      "A destination that matches the occasion, not a generic circuit.",
      "Time before and after the celebration itself.",
    ],
    countrySlugs: ["italy", "greece", "united-arab-emirates", "kashmir", "switzerland", "france"],
  },
];

const JOURNEY_BY_SLUG = new Map(JOURNEYS.map((journey) => [journey.slug, journey]));

export function listJourneys(): JourneyGuide[] {
  return JOURNEYS;
}

export function getJourney(slug: string): JourneyGuide | undefined {
  return JOURNEY_BY_SLUG.get(slug);
}

export function journeyCountries(slug: string): CountryGuide[] {
  const journey = getJourney(slug);
  if (!journey) return [];
  return journey.countrySlugs
    .map((countrySlug) => getCountry(countrySlug))
    .filter((country): country is CountryGuide => Boolean(country));
}

export function journeyJsonLd(slug: string): unknown[] {
  const journey = getJourney(slug);
  if (!journey) return [];
  const path = `/journeys/${journey.slug}`;
  const countries = journeyCountries(slug);

  return [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Journeys", path: "/journeys" },
      { name: journey.name, path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: journey.title,
      description: journey.description,
      touristType: "Indian travellers",
      url: canonicalUrl(path),
      provider: {
        "@type": "TravelAgency",
        name: SITE.name,
        url: SITE.url,
        telephone: SITE.phoneTel,
      },
      itinerary: {
        "@type": "ItemList",
        itemListElement: countries.map((country, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: country.name,
          url: canonicalUrl(`/destinations/${country.slug}`),
        })),
      },
    },
  ];
}
