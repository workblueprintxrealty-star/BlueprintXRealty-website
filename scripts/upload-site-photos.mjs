/**
 * Moves every stock photo used by the site design (photo("…") calls) into
 * ImageKit and writes lib/site-photos.json, which lib/site.ts uses so the site
 * serves those images from ImageKit.
 *
 * Run from site/:  node scripts/upload-site-photos.mjs
 * Safe to re-run: already-uploaded photos are skipped.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const env = Object.fromEntries(
  fs
    .readFileSync(path.join(root, ".env.local"), "utf8")
    .split(/\r?\n/)
    .map((l) => l.match(/^([A-Z_]+)=(.*)$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2].trim()])
);
const key = env.IMAGEKIT_PRIVATE_KEY;
if (!key) throw new Error("IMAGEKIT_PRIVATE_KEY missing in .env.local");
const auth = "Basic " + Buffer.from(key + ":").toString("base64");

// find every photo("…") id in the source
const ids = new Set();
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(tsx?|mjs)$/.test(e.name)) for (const m of fs.readFileSync(p, "utf8").matchAll(/photo\("([0-9a-f-]+)"\)/g)) ids.add(m[1]);
  }
};
["app", "components", "lib"].forEach((d) => walk(path.join(root, d)));

const outFile = path.join(root, "lib", "site-photos.json");
const map = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, "utf8")) : {};

let added = 0;
for (const id of ids) {
  if (map[id]) continue;
  const form = new FormData();
  // 2400px wide is plenty for full-screen heroes; ImageKit resizes per device on delivery
  form.append("file", `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=85&w=2400`);
  form.append("fileName", `${id}.jpg`);
  form.append("folder", "/blueprintx/site");
  form.append("useUniqueFileName", "false");
  form.append("overwriteFile", "true");
  let ok = false;
  for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
    const r = await fetch("https://upload.imagekit.io/api/v1/files/upload", { method: "POST", headers: { Authorization: auth }, body: form });
    const body = await r.json();
    if (r.ok && body.url) {
      map[id] = body.url;
      ok = true;
      added++;
      fs.writeFileSync(outFile, JSON.stringify(map, null, 2) + "\n");
      console.log(`  uploaded ${id}`);
    } else {
      console.warn(`  retry ${id} (${r.status}) ${body.message ?? ""}`);
      await new Promise((res) => setTimeout(res, 1500 * attempt));
    }
  }
  if (!ok) console.error(`  FAILED ${id}`);
}
fs.writeFileSync(outFile, JSON.stringify(map, null, 2) + "\n");
console.log(`${ids.size} photos in use, ${added} uploaded now, ${Object.keys(map).length} mapped.`);
