/**
 * Map explorer module.
 *
 * Callers ask for a region and receive map art, pins, and the matching
 * country guide. Pin-to-country lookup and map JSON stay inside this module.
 */

import mapPins from "@/data/map-pins.json";
import { getCountry, type CountryGuide } from "@/data/countries";

export type MapRegionId =
  | "europe"
  | "japan"
  | "indonesia"
  | "spain"
  | "south-america"
  | "georgia";

export type MapPin = {
  id: string;
  label: string;
  cx: number;
  cy: number;
  countrySlug?: string;
  country?: CountryGuide;
};

export type MapRegion = {
  id: MapRegionId;
  label: string;
  blurb: string;
  src: string;
  viewBox: string;
  pins: MapPin[];
};

const REGION_COPY: Array<Pick<MapRegion, "id" | "label" | "blurb">> = [
  {
    id: "europe",
    label: "Europe",
    blurb:
      "Alpine passes, capitals and coastlines — Paris, Rome, Spain and the corridors between them.",
  },
  {
    id: "japan",
    label: "Japan",
    blurb: "Temple mornings, train corridors and quiet coasts — Japan paced for Indian travellers.",
  },
  {
    id: "indonesia",
    label: "Indonesia",
    blurb: "Bali temples, island hops and slow Indonesian days — crafted around your group.",
  },
  {
    id: "spain",
    label: "Spain",
    blurb: "Barcelona light, Madrid tables and Andalusian evenings — Spain up close.",
  },
  {
    id: "south-america",
    label: "South America",
    blurb:
      "Brazil’s coast energy and Argentina’s wide skies — South America when the brief asks for it.",
  },
  {
    id: "georgia",
    label: "Georgia",
    blurb:
      "Caucasus wine country and mountain towns — Georgia for travellers who want something rarer.",
  },
];

const PIN_COUNTRY: Record<string, string> = {
  paris: "france",
  rome: "italy",
  spain: "spain",
  switzerland: "switzerland",
  london: "united-kingdom",
  greece: "greece",
  turkey: "turkey",
  georgia: "georgia",
  prague: "czechia",
  vienna: "austria",
  budapest: "hungary",
  tokyo: "japan",
  kyoto: "japan",
  hokkaido: "japan",
  bali: "indonesia",
  java: "indonesia",
  lombok: "indonesia",
  barcelona: "spain",
  madrid: "spain",
  seville: "spain",
  mallorca: "spain",
  brazil: "brazil",
  argentina: "argentina",
  peru: "peru",
  tbilisi: "georgia",
  kakheti: "georgia",
  kazbegi: "georgia",
};

function isMapRegionId(value: string): value is MapRegionId {
  return REGION_COPY.some((region) => region.id === value);
}

export function listMapRegions(): Array<Pick<MapRegion, "id" | "label" | "blurb">> {
  return REGION_COPY;
}

export function getMapRegion(id: string): MapRegion {
  const regionId = isMapRegionId(id) ? id : "europe";
  const copy = REGION_COPY.find((region) => region.id === regionId) ?? REGION_COPY[0];
  const map = mapPins[regionId];

  return {
    ...copy,
    src: map.src,
    viewBox: map.viewBox,
    pins: map.pins.map((pin) => {
      const countrySlug = PIN_COUNTRY[pin.id];
      return {
        id: pin.id,
        label: pin.label,
        cx: pin.cx,
        cy: pin.cy,
        countrySlug,
        country: countrySlug ? getCountry(countrySlug) : undefined,
      };
    }),
  };
}
