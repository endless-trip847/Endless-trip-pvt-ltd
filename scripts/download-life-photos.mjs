import { mkdir, access } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import path from "node:path";
import { PLACE_CATALOG, placeSlug } from "./place-catalog.mjs";
import { LIFE_TITLES } from "./life-titles.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const PLACES_DIR = path.join(ROOT, "public/places");
const UA = "EndlessTripsSite/1.0 (destination guides; contact sales@endlesstrips.in)";

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const type = res.headers.get("content-type") || "";
  if (!/image\/(jpeg|jpg|png|webp)/i.test(type) && !/\.(jpe?g|png|webp)(\?|$)/i.test(url)) {
    throw new Error(`not an image: ${type} ${url}`);
  }
  await pipeline(res.body, createWriteStream(dest));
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
  const src = page.thumbnail?.source || null;
  if (!src) return null;
  if (/\.svg(\?|$)/i.test(src) || /map|flag|locator/i.test(src)) return null;
  return src;
}

async function findLifeImage(country, slug, place) {
  const titles = [
    ...(LIFE_TITLES[country]?.[slug] || []),
    place.query,
    place.name,
  ];
  for (const title of titles) {
    try {
      const img = await wikiImage(title.trim());
      if (img) return img;
    } catch (err) {
      console.warn(`wiki failed ${title}: ${err.message}`);
    }
    await sleep(80);
  }
  return null;
}

async function runPool(items, limit, worker) {
  let i = 0;
  async function next() {
    const idx = i++;
    if (idx >= items.length) return;
    await worker(items[idx], idx);
    await next();
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, next));
}

async function main() {
  const jobs = [];
  for (const [country, places] of Object.entries(PLACE_CATALOG)) {
    const dir = path.join(PLACES_DIR, country);
    await mkdir(dir, { recursive: true });
    for (const place of places) jobs.push({ country, place, dir });
  }

  let saved = 0;
  let skipped = 0;
  let missing = 0;

  await runPool(jobs, 2, async ({ country, place, dir }) => {
    const slug = placeSlug(place.name);
    const file = path.join(dir, `${slug}-life.jpg`);
    if (await exists(file)) {
      skipped += 1;
      return;
    }
    try {
      const img = await findLifeImage(country, slug, place);
      if (!img) {
        missing += 1;
        console.warn(`no life image ${country}/${slug}`);
        return;
      }
      await download(img, file);
      saved += 1;
      console.log(`saved ${country}/${slug}-life.jpg`);
    } catch (err) {
      missing += 1;
      console.warn(`life failed ${country}/${slug}: ${err.message}`);
    }
  });

  console.log(JSON.stringify({ saved, skipped, missing, total: jobs.length }));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
