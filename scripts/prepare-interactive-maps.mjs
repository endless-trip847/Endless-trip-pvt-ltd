import { mkdir, writeFile, readFile, access } from "node:fs/promises";
import path from "node:path";
import { COUNTRY_MAP, PLACE_CATALOG, placeSlug } from "./place-catalog.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const PLACES_DIR = path.join(ROOT, "public/places");
const MAPS_DIR = path.join(ROOT, "public/maps/countries");
const DATA_OUT = path.join(ROOT, "src/data/place-guides.ts");
const GEO_CACHE = path.join(ROOT, "scripts/.cache-countries.geojson");

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

function featureForIso(geo, iso) {
  return geo.features.find((f) => {
    const props = f.properties || {};
    return props.ISO_A2 === iso || props.ISO_A2_EH === iso || props.WB_A2 === iso;
  });
}

function ringsOf(geometry) {
  if (!geometry) return [];
  if (geometry.type === "Polygon") return geometry.coordinates;
  if (geometry.type === "MultiPolygon") return geometry.coordinates.flat();
  return [];
}

function bboxFromRings(rings, pad = 0.08) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const ring of rings) {
    for (const [x, y] of ring) {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }
  const dx = Math.max(0.4, maxX - minX);
  const dy = Math.max(0.4, maxY - minY);
  return [minX - dx * pad, minY - dy * pad, maxX + dx * pad, maxY + dy * pad];
}

function project(lon, lat, bbox, width, height, pad) {
  const [minX, minY, maxX, maxY] = bbox;
  const x = pad + ((lon - minX) / (maxX - minX)) * (width - pad * 2);
  const y = pad + ((maxY - lat) / (maxY - minY)) * (height - pad * 2);
  return [x, y];
}

function pathFromRings(rings, bbox, width, height, pad) {
  return rings
    .map((ring) => {
      const pts = ring.map(([lon, lat]) => project(lon, lat, bbox, width, height, pad));
      if (!pts.length) return "";
      return `M${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L")}Z`;
    })
    .join("");
}

function buildMapSvg({ rings, bbox }) {
  const width = 800;
  const height = 640;
  const pad = 36;
  const land = pathFromRings(rings, bbox, width, height, pad);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img">
  <rect width="${width}" height="${height}" fill="#efe6d6"/>
  <path d="${land}" fill="#d7c7ad" stroke="#0d4f5b" stroke-width="1.6" stroke-linejoin="round"/>
</svg>
`;
}

async function main() {
  const geo = JSON.parse(await readFile(GEO_CACHE, "utf8"));
  await mkdir(MAPS_DIR, { recursive: true });
  const guides = {};

  for (const [country, places] of Object.entries(PLACE_CATALOG)) {
    const mapMeta = COUNTRY_MAP[country] || { iso: "IN" };
    const feature = featureForIso(geo, mapMeta.iso);
    const rings = ringsOf(feature?.geometry);
    const bbox = mapMeta.bbox || (rings.length ? bboxFromRings(rings) : [68, 6, 98, 36]);
    const width = 800;
    const height = 640;
    const pad = 36;
    const svg = buildMapSvg({
      rings: rings.filter((ring) =>
        ring.some(([lon, lat]) => lon >= bbox[0] && lon <= bbox[2] && lat >= bbox[1] && lat <= bbox[3]),
      ),
      bbox,
    });
    await writeFile(path.join(MAPS_DIR, `${country}.svg`), svg);

    guides[country] = {
      map: `/maps/countries/${country}.svg`,
      places: await Promise.all(
        places.map(async (place) => {
          const slug = placeSlug(place.name);
          const imageFile = path.join(PLACES_DIR, country, `${slug}.jpg`);
          const lifeFile = path.join(PLACES_DIR, country, `${slug}-life.jpg`);
          const [x, y] = project(place.lng, place.lat, bbox, width, height, pad);
          return {
            name: place.name,
            slug,
            lat: place.lat,
            lng: place.lng,
            x: Number(((x / width) * 100).toFixed(2)),
            y: Number(((y / height) * 100).toFixed(2)),
            description: place.description,
            image: (await exists(imageFile))
              ? `/places/${country}/${slug}.jpg`
              : `/places/${country}/${slug}.jpg`,
            imageAlt: `${place.name} — ${place.query}`,
            lifeImage: (await exists(lifeFile)) ? `/places/${country}/${slug}-life.jpg` : null,
          };
        }),
      ),
    };
    console.log(`map ${country}`);
  }

  const ts = `export type PlaceGuide = {
  name: string;
  slug: string;
  lat: number;
  lng: number;
  x: number;
  y: number;
  description: string;
  image: string;
  imageAlt: string;
  lifeImage: string | null;
};

export type CountryPlaceGuide = {
  map: string;
  places: PlaceGuide[];
};

export const PLACE_GUIDES: Record<string, CountryPlaceGuide> = ${JSON.stringify(guides, null, 2)};

export function getPlaceGuide(countrySlug: string): CountryPlaceGuide | undefined {
  return PLACE_GUIDES[countrySlug];
}
`;
  await writeFile(DATA_OUT, ts);
  console.log("wrote", DATA_OUT);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
