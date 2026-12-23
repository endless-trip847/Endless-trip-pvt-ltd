/**
 * Country page module.
 *
 * One call, `getCountryPage(slug)`, returns everything a country route needs:
 * the guide, places, notes, hero slides, gallery, and per-place slides.
 * Slide de-duplication and the fallback when a place guide is missing stay
 * inside this module.
 */

import { getCountry, type CountryGuide } from "@/data/countries";
import { getPlaceGuide, type CountryPlaceGuide, type PlaceGuide } from "@/data/place-guides";
import { breadcrumbJsonLd, canonicalUrl, SITE } from "@/lib/site";

export type Slide = {
  src: string;
  alt: string;
};

export type CountryPlaceView = PlaceGuide & {
  slides: Slide[];
};

export type CountryPageModel = {
  country: CountryGuide;
  guide: CountryPlaceGuide | undefined;
  places: CountryPlaceView[];
  notes: Record<string, string>;
  slides: Slide[];
  gallery: Slide[];
  inclusions: string[];
  exclusions: string[];
  jsonLd: unknown[];
};

const JOURNEY_INCLUSIONS = [
  "Stays chosen for the place, the pace, and the people travelling.",
  "On-ground travel: cars, trains, boats, and the transfers between days.",
  "A day-by-day plan with time left unscheduled.",
  "Visa guidance and the papers a file usually needs.",
  "Special arrangements such as meals, celebrations, and room requests.",
];

const JOURNEY_EXCLUSIONS = [
  "International or domestic flights, unless the itinerary says they are included.",
  "Visa fees paid to a government or visa centre.",
  "Travel insurance, unless we arrange it at your request.",
  "Meals, drinks, and personal spending not named in the itinerary.",
  "Anything a supplier lists as optional or payable locally.",
];

function uniqueSlides(slides: Array<Slide | null | undefined>): Slide[] {
  const seen = new Set<string>();
  const unique: Slide[] = [];
  for (const slide of slides) {
    if (!slide?.src || seen.has(slide.src)) continue;
    seen.add(slide.src);
    unique.push(slide);
  }
  return unique;
}

function placeSlides(place: PlaceGuide, fallbackImage: string): Slide[] {
  return uniqueSlides([
    place.lifeImage
      ? { src: place.lifeImage, alt: `${place.name}, travellers on the ground` }
      : null,
    { src: place.image || fallbackImage, alt: place.imageAlt },
  ]);
}

function fallbackPlaces(country: CountryGuide): PlaceGuide[] {
  return country.places.map((place, index) => ({
    name: place.name,
    slug: place.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    lat: 0,
    lng: 0,
    x: 20 + (index % 3) * 25,
    y: 30 + Math.floor(index / 3) * 20,
    description: place.note,
    image: country.image,
    imageAlt: country.imageAlt,
    lifeImage: null,
  }));
}

export function getCountryPage(slug: string): CountryPageModel | undefined {
  const country = getCountry(slug);
  if (!country) return undefined;

  const guide = getPlaceGuide(country.slug);
  const rawPlaces = guide?.places ?? fallbackPlaces(country);
  const places = rawPlaces.map((place) => ({
    ...place,
    slides: placeSlides(place, country.image),
  }));
  const notes = Object.fromEntries(country.places.map((place) => [place.name, place.note]));
  const slides = uniqueSlides([
    { src: country.image, alt: country.imageAlt },
    ...places.flatMap((place) => [
      place.lifeImage ? { src: place.lifeImage, alt: `${place.name}, on the ground` } : null,
      { src: place.image, alt: place.imageAlt },
    ]),
  ]).slice(0, 8);
  const gallery = uniqueSlides(
    places.flatMap((place) => [
      place.lifeImage
        ? { src: place.lifeImage, alt: `${place.name}, travellers on the ground` }
        : null,
      { src: place.image, alt: place.imageAlt },
    ]),
  );

  const path = `/destinations/${country.slug}`;
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Countries", path: "/destinations" },
      { name: country.name, path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: country.name,
      description: country.intro,
      url: canonicalUrl(path),
      image: country.image.startsWith("http") ? country.image : canonicalUrl(country.image),
      touristType: "Indian travellers",
      includesAttraction: country.places.map((place) => ({
        "@type": "TouristAttraction",
        name: place.name,
        description: place.note,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: `${country.name} journey with ${SITE.name}`,
      description: `${country.intro} Typical length ${country.days}. Indicative land cost ${country.budget} per person.`,
      touristType: "Indian travellers",
      provider: {
        "@type": "TravelAgency",
        name: SITE.name,
        url: SITE.url,
        telephone: SITE.phoneTel,
      },
      itinerary: {
        "@type": "ItemList",
        itemListElement: country.places.map((place, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: place.name,
          description: place.note,
        })),
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        description: country.budgetNote,
        url: canonicalUrl(path),
        availability: "https://schema.org/InStock",
      },
    },
  ];

  return {
    country,
    guide,
    places,
    notes,
    slides,
    gallery,
    inclusions: JOURNEY_INCLUSIONS,
    exclusions: JOURNEY_EXCLUSIONS,
    jsonLd,
  };
}
