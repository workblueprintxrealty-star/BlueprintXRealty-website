/**
 * Scans /public for drop-in media and writes lib/media.json.
 * Runs automatically before `npm run dev` and `npm run build` (see package.json).
 *
 *   public/projects/<project-slug>/hero.(jpg|jpeg|png|webp|avif)
 *   public/projects/<project-slug>/gallery-1.jpg, gallery-2.jpg, …
 *   public/listings/<listing-slug>/hero.jpg, gallery-1.jpg, …
 *   public/developers/<developer-slug>.(svg|png|webp)
 *   public/brochures/<project-slug>.pdf
 *   public/video/hero.(mp4|webm), hero-2.mp4, hero-3.mp4, … (played one after another)
 */
import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "public");
const IMG = /\.(jpe?g|png|webp|avif)$/i;
const list = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir) : []);
const url = (...parts) => "/" + parts.join("/");

function scanFolders(kind) {
  const out = {};
  for (const slug of list(path.join(root, kind))) {
    const dir = path.join(root, kind, slug);
    if (!fs.statSync(dir).isDirectory()) continue;
    const files = list(dir).filter((f) => IMG.test(f));
    const hero = files.find((f) => /^hero\./i.test(f));
    const gallery = files
      .filter((f) => /^gallery-\d+\./i.test(f))
      .sort((a, b) => parseInt(a.match(/\d+/)[0], 10) - parseInt(b.match(/\d+/)[0], 10))
      .map((f) => url(kind, slug, f));
    if (hero || gallery.length) out[slug] = { hero: hero ? url(kind, slug, hero) : null, gallery };
  }
  return out;
}

const developers = {};
for (const f of list(path.join(root, "developers"))) {
  const m = f.match(/^(.+)\.(svg|png|webp)$/i);
  if (m) developers[m[1]] = url("developers", f);
}

const brochures = {};
for (const f of list(path.join(root, "brochures"))) {
  const m = f.match(/^(.+)\.pdf$/i);
  if (m) brochures[m[1]] = url("brochures", f);
}

const videoNum = (f) => Number(f.match(/^hero(?:-(\d+))?\./i)?.[1] ?? 1);
const heroVideos = list(path.join(root, "video"))
  .filter((f) => /^hero(-\d+)?\.(mp4|webm)$/i.test(f))
  .sort((a, b) => videoNum(a) - videoNum(b))
  .map((f) => url("video", f));

const media = {
  projects: scanFolders("projects"),
  listings: scanFolders("listings"),
  developers,
  brochures,
  heroVideo: heroVideos[0] ?? null,
  heroVideos,
};

fs.writeFileSync(path.join(process.cwd(), "lib", "media.json"), JSON.stringify(media, null, 2) + "\n");
const count = Object.keys(media.projects).length + Object.keys(media.listings).length + Object.keys(developers).length + Object.keys(brochures).length + heroVideos.length;
console.log(`scan-media: ${count} drop-in item(s) found`);
