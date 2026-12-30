import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [site.allowIndexing ? { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] } : { userAgent: "*", disallow: "/" }],
    sitemap: new URL("/sitemap.xml", site.url).toString(),
    host: site.url,
  };
}
