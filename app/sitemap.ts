import type { MetadataRoute } from "next";
import { developers, locations } from "@/lib/data";
import { site } from "@/lib/site";
import { getCatalog } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, listings } = await getCatalog();
  const u = (path: string) => new URL(path, site.url).toString();
  const pages = ["", "/projects", "/developers", "/locations", "/resale-rentals", "/sell", "/about", "/contact", "/privacy-policy", "/terms", "/cookie-policy", "/disclaimer"];

  return [
    ...pages.map((p) => ({ url: u(p || "/"), changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...projects.map((p) => ({
      url: u(`/projects/${p.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: [p.image],
    })),
    ...listings.map((l) => ({ url: u(`/resale-rentals/${l.slug}`), changeFrequency: "weekly" as const, priority: 0.7, images: [l.image] })),
    ...locations.map((l) => ({ url: u(`/locations/${l.slug}`), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...developers.map((d) => ({ url: u(`/developers/${d.slug}`), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
