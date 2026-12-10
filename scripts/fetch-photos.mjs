// Downloads every Unsplash photo listed in src/data/media.ts (the ids inside
// u("...") calls), saves it as a 1920 px wide WebP in public/images/site/, and
// writes a tiny blurred preview for each one to src/data/photo-blur.json.
//
// Run after adding or changing a photo id in media.ts:  npm run photos
// Photos that are already downloaded are skipped.

import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = new URL("..", import.meta.url);
const path = (rel) => fileURLToPath(new URL(rel, root));

const mediaTs = await readFile(path("src/data/media.ts"), "utf8");
const ids = [...new Set([...mediaTs.matchAll(/u\("([0-9a-f-]+)"/g)].map((m) => m[1]))];

await mkdir(path("public/images/site"), { recursive: true });
const blurFile = path("src/data/photo-blur.json");
let blur = {};
try {
  blur = JSON.parse(await readFile(blurFile, "utf8"));
} catch {}

const exists = (p) => access(p).then(() => true, () => false);

async function download(url, attempts = 6) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(90_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (i >= attempts) throw err;
      await new Promise((r) => setTimeout(r, 2000 * i));
    }
  }
}

let fetched = 0;
const failed = [];

async function processId(id) {
  const file = path(`public/images/site/${id}.webp`);
  try {
    if (!(await exists(file))) {
      const buf = await download(`https://images.unsplash.com/photo-${id}?w=2000&q=85&fm=jpg&fit=max`);
      await sharp(buf).rotate().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 75 }).toFile(file);
      fetched++;
    }
    if (!blur[id]) {
      const tiny = await sharp(file).resize({ width: 12 }).webp({ quality: 40 }).toBuffer();
      blur[id] = `data:image/webp;base64,${tiny.toString("base64")}`;
    }
    process.stdout.write(".");
  } catch (err) {
    failed.push(`${id}: ${err.message}`);
    process.stdout.write("x");
  }
}

// A few downloads at a time.
const queue = [...ids];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await processId(queue.shift());
  }),
);

const sorted = Object.fromEntries(Object.entries(blur).filter(([k]) => ids.includes(k)).sort());
await writeFile(blurFile, JSON.stringify(sorted, null, 2) + "\n");

console.log(`\n${ids.length} photos, ${fetched} downloaded, ${failed.length} failed.`);
if (failed.length) {
  console.log(failed.join("\n"));
  process.exitCode = 1;
}
