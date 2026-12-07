import { brochures } from "./data";

/** public/brochures/<project-slug>.pdf, if present (found by scripts/scan-media.mjs). */
export function brochureFor(slug: string): string | null {
  return brochures[slug] ?? null;
}
