import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, "..");
const UA = "EndlessTripsSite/1.0 (destination guides; contact sales@endlesstrips.in)";

const JOBS = [
  {
    dest: "public/places/austria/innere-stadt.jpg",
    titles: ["Café Central", "Graben, Vienna", "Stephansplatz"],
  },
  {
    dest: "public/places/austria/innere-stadt-life.jpg",
    titles: ["Graben, Vienna", "Café Central", "Stephansplatz"],
  },
  {
    dest: "public/places/greece/mykonos.jpg",
    titles: ["Windmills of Mykonos", "Little Venice, Mykonos", "Mykonos town"],
  },
  {
    dest: "public/places/greece/mykonos-life.jpg",
    titles: ["Little Venice, Mykonos", "Windmills of Mykonos", "Mykonos town"],
  },
  {
    dest: "public/places/hong-kong/star-ferry.jpg",
    titles: ["Star Ferry Pier, Central", "Star Ferry", "Victoria Harbour"],
  },
  {
    dest: "public/places/hong-kong/star-ferry-life.jpg",
    titles: ["Star Ferry", "Tsim Sha Tsui", "Victoria Harbour"],
  },
  {
    dest: "public/places/indonesia/gili-islands.jpg",
    titles: ["Gili Trawangan", "Gili Meno", "Gili Air"],
  },
  {
    dest: "public/places/indonesia/gili-islands-life.jpg",
    titles: ["Gili Trawangan", "Gili Air", "Gili Meno"],
  },
  {
    dest: "public/places/indonesia/uluwatu.jpg",
    titles: ["Pura Luhur Uluwatu", "Uluwatu Temple", "Uluwatu"],
  },
  {
    dest: "public/places/indonesia/uluwatu-life.jpg",
    titles: ["Kecak", "Pura Luhur Uluwatu", "Uluwatu"],
  },
  {
    dest: "public/places/kashmir/gulmarg-to-tangmarg-life.jpg",
    titles: ["Gulmarg Gondola", "Gulmarg", "Tangmarg"],
  },
  {
    dest: "public/places/south-africa/cape-town-life.jpg",
    titles: ["Bo-Kaap", "V&A Waterfront", "Camps Bay"],
  },
  {
    dest: "public/places/nepal/chitwan.jpg",
    titles: ["Chitwan National Park", "Sauraha", "Chitwan"],
  },
  {
    dest: "public/places/egypt/luxor.jpg",
    titles: ["Karnak", "Luxor Temple", "Valley of the Kings"],
  },
  {
    dest: "public/places/india/goa.jpg",
    titles: ["Baga Beach", "Calangute", "Goa"],
  },
  {
    dest: "public/places/united-kingdom/edinburgh.jpg",
    titles: ["Royal Mile", "Edinburgh Castle", "Edinburgh"],
  },
  {
    dest: "public/places/argentina/mendoza-life.jpg",
    titles: ["Mendoza wine", "Mendoza, Argentina", "Luján de Cuyo"],
  },
  {
    dest: "public/places/italy/apulia.jpg",
    titles: ["Alberobello", "Lecce", "Ostuni"],
  },
  {
    dest: "public/places/italy/apulia-life.jpg",
    titles: ["Alberobello", "Polignano a Mare", "Lecce"],
  },
  {
    dest: "public/places/malaysia/penang.jpg",
    titles: ["George Town, Penang", "Penang street art", "Penang"],
  },
  {
    dest: "public/places/france/loire-valley.jpg",
    titles: ["Château de Chenonceau", "Château de Chambord", "Loire Valley"],
  },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function wikiImage(title) {
  const url = new URL("https://en.wikipedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    titles: title,
    prop: "pageimages",
    pithumbsize: "1800",
    pilicense: "any",
    redirects: "1",
    origin: "*",
  }).toString();
  const data = await fetchJson(url);
  const page = Object.values(data.query?.pages ?? {})[0];
  if (!page || page.missing != null) return null;
  const src = page.original?.source || page.thumbnail?.source || null;
  if (!src) return null;
  if (/\.svg(\?|$)/i.test(src) || /map|flag|locator|logo|coat_of_arms|seal/i.test(src)) return null;
  return src;
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await pipeline(res.body, createWriteStream(dest));
}

async function inspect(file) {
  const { stdout } = await execFileAsync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", file]);
  const width = Number(stdout.match(/pixelWidth:\s+(\d+)/)?.[1] || 0);
  const height = Number(stdout.match(/pixelHeight:\s+(\d+)/)?.[1] || 0);
  const { stdout: kind } = await execFileAsync("file", ["-b", file]);
  return { width, height, kind: kind.trim() };
}

async function main() {
  const tmp = await mkdtemp(path.join(tmpdir(), "place-photos-"));
  try {
    for (const job of JOBS) {
      let saved = false;
      for (const title of job.titles) {
        try {
          const src = await wikiImage(title);
          if (!src) continue;
          const candidate = path.join(tmp, "candidate");
          await download(src, candidate);
          const info = await inspect(candidate);
          if (info.width < 900 || info.height < 500) {
            console.warn(`skip small ${title} ${info.width}x${info.height}`);
            continue;
          }
          if (!/JPEG|JFIF|PNG image data, \d+ x \d+, 8-bit\/color RGB/i.test(info.kind) && !/JPEG/i.test(info.kind)) {
            // Allow ordinary photographs saved as PNG, reject maps/logos by later visual check.
          }
          const dest = path.join(ROOT, job.dest);
          await execFileAsync("sips", ["-s", "format", "jpeg", candidate, "--out", dest]);
          console.log(`saved ${job.dest} from ${title} (${info.width}x${info.height})`);
          saved = true;
          break;
        } catch (err) {
          console.warn(`failed ${job.dest} / ${title}: ${err.message}`);
        }
        await sleep(120);
      }
      if (!saved) console.error(`MISSING ${job.dest}`);
    }
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
