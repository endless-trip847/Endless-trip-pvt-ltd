import { createHash } from "node:crypto";
import { createWriteStream } from "node:fs";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { PLACE_CATALOG, placeSlug } from "./place-catalog.mjs";
import { LIFE_TITLES } from "./life-titles.mjs";

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, "..");
const UA = "EndlessTripsSite/1.0 (destination guides; contact sales@endlesstrips.in)";
const REJECT = /map|flag|locator|logo|coat[_ ]of[_ ]arms|seal|diagram|svg|icon|pdf|djvu|chart|plan of/i;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function hashBuffer(buf) {
  return createHash("md5").update(buf).digest("hex");
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function download(url, dest) {
  const clean = url.split("?")[0];
  const res = await fetch(clean, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${clean}`);
  await pipeline(res.body, createWriteStream(dest));
}

async function inspect(file) {
  const { stdout } = await execFileAsync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", file]);
  const width = Number(stdout.match(/pixelWidth:\s+(\d+)/)?.[1] || 0);
  const height = Number(stdout.match(/pixelHeight:\s+(\d+)/)?.[1] || 0);
  const { stdout: kind } = await execFileAsync("file", ["-b", file]);
  return { width, height, kind: kind.trim() };
}

async function commonsSearch(query) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrsearch: query,
    gsrnamespace: "6",
    gsrlimit: "10",
    prop: "imageinfo",
    iiprop: "url|size|mime",
    iiurlwidth: "1800",
    origin: "*",
  }).toString();
  const data = await fetchJson(url);
  return Object.values(data.query?.pages ?? {})
    .map((page) => {
      const info = page.imageinfo?.[0];
      if (!info) return null;
      const title = page.title || "";
      const mime = info.mime || "";
      const src = info.thumburl || info.url;
      if (!src) return null;
      if (!/image\/(jpeg|jpg|png|webp)/i.test(mime)) return null;
      if (REJECT.test(title) || REJECT.test(src)) return null;
      if ((info.width || 0) < 1100) return null;
      return { title, src, width: info.width, height: info.height };
    })
    .filter(Boolean);
}

function queriesFor(country, place) {
  const slug = placeSlug(place.name);
  const titles = LIFE_TITLES[country]?.[slug] || [];
  return [
    `${place.name} tourists`,
    `${place.name} street`,
    `${place.name} market`,
    ...titles.map((title) => `${title} tourists`),
    ...titles,
    place.query,
  ];
}

async function existingHashes() {
  const { stdout } = await execFileAsync("find", [
    path.join(ROOT, "public/places"),
    "-name",
    "*.jpg",
  ]);
  const hashes = new Map();
  for (const file of stdout.split("\n").filter(Boolean)) {
    const buf = await readFile(file);
    hashes.set(hashBuffer(buf), file);
  }
  return hashes;
}

async function main() {
  const hashes = await existingHashes();
  const tmp = await mkdtemp(path.join(tmpdir(), "life-photos-"));
  const report = [];
  try {
    for (const [country, places] of Object.entries(PLACE_CATALOG)) {
      for (const place of places) {
        const slug = placeSlug(place.name);
        const lifePath = path.join(ROOT, "public/places", country, `${slug}-life.jpg`);
        const placePath = path.join(ROOT, "public/places", country, `${slug}.jpg`);
        let lifeHash = null;
        let placeHash = null;
        try {
          lifeHash = hashBuffer(await readFile(lifePath));
        } catch {
          lifeHash = null;
        }
        try {
          placeHash = hashBuffer(await readFile(placePath));
        } catch {
          placeHash = null;
        }
        const needsReplace = !lifeHash || lifeHash === placeHash;
        if (!needsReplace) continue;

        let saved = false;
        for (const query of queriesFor(country, place)) {
          let candidates = [];
          try {
            candidates = await commonsSearch(query);
          } catch (err) {
            console.warn(`search failed ${country}/${slug} ${query}: ${err.message}`);
            await sleep(200);
            continue;
          }
          for (const candidate of candidates) {
            const raw = path.join(tmp, "candidate");
            try {
              await download(candidate.src, raw);
              const info = await inspect(raw);
              if (info.width < 1100 || info.height < 620) continue;
              if (!/JPEG|PNG/i.test(info.kind)) continue;
              const destTmp = path.join(tmp, "converted.jpg");
              await execFileAsync("sips", ["-s", "format", "jpeg", raw, "--out", destTmp]);
              const buf = await readFile(destTmp);
              const nextHash = hashBuffer(buf);
              if (nextHash === placeHash || hashes.has(nextHash)) continue;
              await writeFile(lifePath, buf);
              hashes.set(nextHash, lifePath);
              console.log(`saved ${country}/${slug}-life.jpg from ${candidate.title} (${info.width}x${info.height})`);
              report.push({ country, slug, title: candidate.title, query });
              saved = true;
              break;
            } catch (err) {
              console.warn(`candidate failed ${country}/${slug}: ${err.message}`);
            }
          }
          if (saved) break;
          await sleep(120);
        }
        if (!saved) {
          console.error(`MISSING ${country}/${slug}-life.jpg`);
          report.push({ country, slug, title: null, query: null });
        }
      }
    }
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
  await writeFile(
    path.join(ROOT, "scripts/.life-refresh-report.json"),
    JSON.stringify(report, null, 2),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
