import { mkdir, writeFile, readFile, access } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import path from "node:path";
import { COUNTRY_MAP, PLACE_CATALOG, placeSlug } from "./place-catalog.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const PLACES_DIR = path.join(ROOT, "public/places");
const MAPS_DIR = path.join(ROOT, "public/maps/countries");
const DATA_OUT = path.join(ROOT, "src/data/place-guides.ts");
const GEO_CACHE = path.join(ROOT, "scripts/.cache-countries.geojson");
const UA = "EndlessTripsSite/1.0 (destination guides; contact sales@endlesstrips.in)";

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await pipeline(res.body, createWriteStream(dest));
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function wikiImage(title) {
  const url = new URL("https://en.wikipedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    titles: title,
    prop: "pageimages",
    pithumbsize: "1600",
    pilicense: "any",
    redirects: "1",
    origin: "*",
  }).toString();
  const data = await fetchJson(url);
  const page = Object.values(data.query?.pages ?? {})[0];
  if (!page || page.missing != null) return null;
  return page.thumbnail?.source || null;
}

async function commonsImage(query) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrsearch: query,
    gsrnamespace: "6",
    gsrlimit: "10",
    prop: "imageinfo",
    iiprop: "url|mime|size",
    iiurlwidth: "1600",
    origin: "*",
  }).toString();
  const data = await fetchJson(url);
  const pages = Object.values(data.query?.pages ?? {});
  const ranked = pages
    .map((page) => page.imageinfo?.[0])
    .filter(Boolean)
    .filter((info) => /image\/(jpeg|jpg|png|webp)/i.test(info.mime || ""))
    .filter((info) => (info.size || 0) > 40_000)
    .sort((a, b) => (b.size || 0) - (a.size || 0));
  const pick = ranked[0];
  if (!pick) return null;
  return pick.thumburl || pick.url;
}

async function findImage(place, country) {
  const titles = [
    place.name,
    place.name.replace(/ and .+$/, ""),
    place.query,
    `${place.name} ${country}`,
  ];
  for (const title of titles) {
    try {
      const wiki = await wikiImage(title);
      if (wiki) return wiki;
    } catch {
      // Try the next title.
    }
    await sleep(80);
  }
  try {
    return await commonsImage(place.query);
  } catch {
    return null;
  }
}

async function ensureGeojson() {
  if (await exists(GEO_CACHE)) return JSON.parse(await readFile(GEO_CACHE, "utf8"));
  const url =
    "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson";
  const data = await fetchJson(url);
  await mkdir(path.dirname(GEO_CACHE), { recursive: true });
  await writeFile(GEO_CACHE, JSON.stringify(data));
  return data;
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

function buildMapSvg({ rings, bbox, places }) {
  const width = 800;
  const height = 640;
  const pad = 36;
  const land = pathFromRings(rings, bbox, width, height, pad);
  const pins = places
    .map((place, index) => {
      const [x, y] = project(place.lng, place.lat, bbox, width, height, pad);
      return `<g>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="#0d4f5b" stroke="#f6f1e7" stroke-width="2.5"/>
        <text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}" text-anchor="middle" fill="#f6f1e7" font-size="12" font-family="Georgia, serif">${index + 1}</text>
      </g>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img">
  <rect width="${width}" height="${height}" fill="#efe6d6"/>
  <path d="${land}" fill="#d7c7ad" stroke="#0d4f5b" stroke-width="1.6" stroke-linejoin="round"/>
  ${pins}
</svg>
`;
}

async function runPool(items, limit, worker) {
  const results = [];
  let i = 0;
  async function next() {
    const idx = i++;
    if (idx >= items.length) return;
    results[idx] = await worker(items[idx], idx);
    await next();
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, next));
  return results;
}

async function main() {
  await mkdir(PLACES_DIR, { recursive: true });
  await mkdir(MAPS_DIR, { recursive: true });
  const geo = await ensureGeojson();
  const guides = {};

  for (const [country, places] of Object.entries(PLACE_CATALOG)) {
    const dir = path.join(PLACES_DIR, country);
    await mkdir(dir, { recursive: true });
    const mapMeta = COUNTRY_MAP[country] || { iso: "IN" };
    const feature = featureForIso(geo, mapMeta.iso);
    const rings = ringsOf(feature?.geometry);
    const bbox = mapMeta.bbox || (rings.length ? bboxFromRings(rings) : [68, 6, 98, 36]);
    const svg = buildMapSvg({
      rings: rings.filter((ring) =>
        ring.some(([lon, lat]) => lon >= bbox[0] && lon <= bbox[2] && lat >= bbox[1] && lat <= bbox[3]),
      ),
      bbox,
      places,
    });
    await writeFile(path.join(MAPS_DIR, `${country}.svg`), svg);

    const enriched = [];
    await runPool(places, 2, async (place) => {
      const slug = placeSlug(place.name);
      const file = path.join(dir, `${slug}.jpg`);
      const publicPath = `/places/${country}/${slug}.jpg`;
      if (!(await exists(file))) {
        try {
          const img = await findImage(place, country);
          if (img) await download(img, file);
          else console.warn(`no image ${country}/${slug}`);
        } catch (err) {
          console.warn(`image failed ${country}/${slug}: ${err.message}`);
        }
      }
      enriched.push({
        ...place,
        slug,
        image: (await exists(file)) ? publicPath : null,
      });
    });

    // Keep catalog order after parallel downloads.
    guides[country] = {
      map: `/maps/countries/${country}.svg`,
      places: places.map((place) => {
        const slug = placeSlug(place.name);
        const found = enriched.find((item) => item.slug === slug);
        return {
          name: place.name,
          slug,
          lat: place.lat,
          lng: place.lng,
          description: place.description,
          image: found?.image || `/places/${country}/${slug}.jpg`,
          imageAlt: `${place.name} — ${place.query}`,
        };
      }),
    };
    console.log(`ready ${country}`);
  }

  const ts = `export type PlaceGuide = {
  name: string;
  slug: string;
  lat: number;
  lng: number;
  description: string;
  image: string;
  imageAlt: string;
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
