import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { developers } from "@/lib/data";

/**
 * Continuous strip of developer logos.
 * Drop a logo file into /public/developers/<slug>.(svg|png|webp) and it is used
 * automatically; until then a typographic wordmark is shown in its place.
 * Logos are rendered in a single tone so mismatched brand colours stay quiet.
 */
function findLogo(slug: string) {
  for (const ext of ["svg", "png", "webp"]) {
    const rel = `/developers/${slug}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", rel))) return rel;
  }
  return null;
}

export default function DeveloperMarquee() {
  const items = developers.map((d) => ({ ...d, logo: findLogo(d.slug) }));

  const row = (dup: boolean) =>
    items.map((d) => (
      <Link
        key={d.slug + (dup ? "-2" : "")}
        href={`/developers/${d.slug}`}
        className="logo-marquee__item"
        aria-hidden={dup || undefined}
        tabIndex={dup ? -1 : undefined}
      >
        {d.logo ? (
          <Image src={d.logo} alt={d.name} width={180} height={64} className="logo-marquee__img" />
        ) : (
          <span className="logo-marquee__word">{d.name}</span>
        )}
      </Link>
    ));

  return (
    <div className="logo-marquee">
      <div className="logo-marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
