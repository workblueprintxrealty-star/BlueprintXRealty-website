import { cacheLife, cacheTag } from "next/cache";
import {
  listingDetails as sampleListingDetails,
  listings as sampleListings,
  projectCoords,
  projects as sampleProjects,
  type Listing,
  type ListingDetails,
  type Project,
  type Status,
  type Unit,
  type Fact,
} from "./data";
import { publicClient } from "./supabase/public";

/**
 * The property catalogue the public site renders.
 * Comes from Supabase (public.properties) once it is configured, otherwise
 * from the sample content in lib/data.ts. Cached and tagged "properties":
 * admin saves call updateTag("properties") so changes show immediately.
 */

export type PropertyKind = "primary" | "resale" | "rental";
/** One photo. alt = descriptive text for search and screen readers; label = caption such as "Artist's impression". */
export type PropertyImage = { url: string; fileId?: string; alt?: string; label?: string };

export type PropertyRow = {
  id: string;
  kind: PropertyKind;
  slug: string;
  name: string;
  developer: string | null;
  location: string | null;
  area: string | null;
  city: string;
  address: string | null;
  status: string | null;
  configurations: string | null;
  carpet: string | null;
  possession: string | null;
  price: string | null;
  rera: string | null;
  tagline: string | null;
  summary: string | null;
  description: string | null;
  highlights: string[];
  amenities: string[];
  floor: string | null;
  furnishing: string | null;
  parking: string | null;
  facing: string | null;
  images: PropertyImage[];
  units?: Unit[] | null;
  facts?: Fact[] | null;
  ribbon: string | null;
  featured: boolean;
  published: boolean;
  lat: number | null;
  lng: number | null;
  sort: number;
  created_at: string;
  updated_at: string;
};

export type Catalog = {
  projects: Project[];
  listings: Listing[];
  listingDetails: Record<string, ListingDetails>;
  source: "supabase" | "sample";
};

const FALLBACK_IMAGE = "/brand/logo-original.jpg";

export function rowToProject(r: PropertyRow): Project {
  const imgs = (r.images ?? []).map((i) => i.url).filter(Boolean);
  return {
    slug: r.slug,
    name: r.name,
    developer: r.developer ?? "",
    location: r.location ?? "",
    address: r.address ?? [r.area, r.city].filter(Boolean).join(", "),
    status: (r.status as Status) ?? "Under Construction",
    configurations: r.configurations ?? "",
    carpet: r.carpet ?? "On request",
    possession: r.possession ?? "On request",
    price: r.price ?? "On request",
    rera: r.rera ?? "",
    tagline: r.tagline ?? "",
    summary: r.summary ?? "",
    description: (r.description ?? "").split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean),
    highlights: r.highlights ?? [],
    amenities: r.amenities ?? [],
    image: imgs[0] ?? FALLBACK_IMAGE,
    gallery: imgs.length > 1 ? imgs.slice(1) : imgs,
    imageMeta: Object.fromEntries(
      (r.images ?? []).filter((i) => i.url && (i.alt || i.label)).map((i) => [i.url, { alt: i.alt, label: i.label }])
    ),
    featured: r.featured,
    units: r.units ?? [],
    facts: r.facts ?? [],
    ribbon: r.ribbon ?? undefined,
    coords: r.lat != null && r.lng != null ? [r.lat, r.lng] : undefined,
  };
}

export function rowToListing(r: PropertyRow): { listing: Listing; details: ListingDetails } {
  const imgs = (r.images ?? []).map((i) => i.url).filter(Boolean);
  return {
    listing: {
      slug: r.slug,
      title: r.name,
      area: r.area ?? "",
      city: (r.city === "Navi Mumbai" ? "Navi Mumbai" : "Mumbai") as Listing["city"],
      type: r.kind === "rental" ? "Rent" : "Resale",
      configuration: r.configurations ?? "",
      size: r.carpet ?? "",
      price: r.price ?? "On request",
      image: imgs[0] ?? FALLBACK_IMAGE,
    },
    details: {
      description: r.description ?? r.summary ?? "",
      floor: r.floor ?? "On request",
      furnishing: r.furnishing ?? "On request",
      parking: r.parking ?? "On request",
      facing: r.facing ?? "On request",
      highlights: r.highlights ?? [],
      gallery: imgs.length > 1 ? imgs.slice(1) : imgs,
    },
  };
}

function sampleCatalog(): Catalog {
  return {
    projects: sampleProjects.map((p) => ({ ...p, coords: p.coords ?? projectCoords[p.slug] })),
    listings: sampleListings,
    listingDetails: sampleListingDetails,
    source: "sample",
  };
}

export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheTag("properties");
  cacheLife("hours");

  const db = publicClient();
  if (!db) return sampleCatalog();

  const { data, error } = await db
    .from("properties")
    .select("*")
    .eq("published", true)
    .order("sort", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[catalog] Supabase read failed, using sample content:", error.message);
    return sampleCatalog();
  }

  const rows = (data ?? []) as PropertyRow[];
  const projects = rows.filter((r) => r.kind === "primary").map(rowToProject);
  const listings: Listing[] = [];
  const listingDetails: Record<string, ListingDetails> = {};
  for (const r of rows.filter((r) => r.kind !== "primary")) {
    const { listing, details } = rowToListing(r);
    listings.push(listing);
    listingDetails[listing.slug] = details;
  }
  return { projects, listings, listingDetails, source: "supabase" };
}

/** Rows for "Import sample content" in the admin panel: the current lib/data.ts content. */
export function sampleRows(): Omit<PropertyRow, "id" | "created_at" | "updated_at">[] {
  const primary = sampleProjects.map((p, i) => ({
    kind: "primary" as const,
    slug: p.slug,
    name: p.name,
    developer: p.developer,
    location: p.location,
    area: null,
    city: "Mumbai",
    address: p.address,
    status: p.status,
    configurations: p.configurations,
    carpet: p.carpet,
    possession: p.possession,
    price: p.price,
    rera: p.rera,
    tagline: p.tagline,
    summary: p.summary,
    description: p.description.join("\n\n"),
    highlights: p.highlights,
    amenities: p.amenities,
    floor: null,
    furnishing: null,
    parking: null,
    facing: null,
    images: [p.image, ...p.gallery].map((url) => ({ url })),
    ribbon: p.ribbon ?? null,
    featured: !!p.featured,
    published: true,
    lat: projectCoords[p.slug]?.[0] ?? null,
    lng: projectCoords[p.slug]?.[1] ?? null,
    sort: i,
  }));
  const others = sampleListings.map((l, i) => {
    const d = sampleListingDetails[l.slug];
    return {
      kind: (l.type === "Rent" ? "rental" : "resale") as PropertyKind,
      slug: l.slug,
      name: l.title,
      developer: null,
      location: null,
      area: l.area,
      city: l.city,
      address: `${l.area}, ${l.city}`,
      status: null,
      configurations: l.configuration,
      carpet: l.size,
      possession: null,
      price: l.price,
      rera: null,
      tagline: null,
      summary: null,
      description: d?.description ?? null,
      highlights: d?.highlights ?? [],
      amenities: [],
      floor: d?.floor ?? null,
      furnishing: d?.furnishing ?? null,
      parking: d?.parking ?? null,
      facing: d?.facing ?? null,
      images: [l.image, ...(d?.gallery ?? [])].filter((x, j, a) => a.indexOf(x) === j).map((url) => ({ url })),
      ribbon: null,
      featured: false,
      published: true,
      lat: null,
      lng: null,
      sort: 100 + i,
    };
  });
  return [...primary, ...others];
}
