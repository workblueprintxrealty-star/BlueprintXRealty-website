import { getDeveloper, getLocation, type Project } from "@/lib/data";
import { site } from "@/lib/site";

/** Renders schema.org structured data for search engines. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const abs = (path: string) => new URL(path, site.url).toString();

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": abs("/#organization"),
  name: site.name,
  url: site.url,
  logo: abs("/brand/logo-gold.png"),
  image: abs("/brand/logo-original.jpg"),
  description: site.description,
  telephone: site.contact.phoneHref,
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    // omitted while the office address is still a placeholder
    ...(!/to be confirmed/i.test(site.contact.address.line1) && { streetAddress: site.contact.address.line1 }),
    addressLocality: site.contact.address.city,
    addressRegion: site.contact.address.region,
    postalCode: site.contact.address.postalCode,
    addressCountry: site.contact.address.country,
  },
  areaServed: ["South Mumbai", "Worli", "Lower Parel", "Wadala", "Sion", "Chembur", "Mumbai", "Navi Mumbai"].map((name) => ({ "@type": "City", name })),
  sameAs: Object.values(site.social),
});

export const breadcrumbLd = (items: { name: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: abs(item.href),
  })),
});

/** "₹ 2.3 Cr onwards" / "₹ 99 Lakh onwards" → rupees; null when not a number (e.g. "On request"). */
export const rupees = (price: string): number | null => {
  const m = price.replace(/,/g, "").match(/([\d.]+)\s*(cr|crore|l|lakh|lac)/i);
  if (!m) return null;
  return Math.round(parseFloat(m[1]) * (/^c/i.test(m[2]) ? 1e7 : 1e5));
};

export const projectLd = (p: Project) => {
  const loc = getLocation(p.location);
  const dev = getDeveloper(p.developer);
  const url = abs(`/projects/${p.slug}`);
  const pin = p.address.match(/\b\d{6}\b/)?.[0];
  const prices = [p.price, ...(p.units ?? []).map((u) => u.price)].map(rupees).filter((n): n is number => n !== null);
  return {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    "@id": `${url}#residence`,
    name: p.name,
    url,
    description: `${p.summary} ${p.configurations}, ${p.carpet} carpet. ${/ready/i.test(p.possession) ? "Ready to move" : `Possession ${p.possession}`}.`,
    image: [p.image, ...p.gallery],
    address: {
      "@type": "PostalAddress",
      streetAddress: p.address,
      addressLocality: loc?.name ?? "Mumbai",
      addressRegion: "Maharashtra",
      ...(pin && { postalCode: pin }),
      addressCountry: "IN",
    },
    ...(p.coords && { geo: { "@type": "GeoCoordinates", latitude: p.coords[0], longitude: p.coords[1] } }),
    containsPlace: (p.units ?? []).map((u) => ({
      "@type": "Apartment",
      name: `${u.type} at ${p.name}`,
      floorSize: { "@type": "QuantitativeValue", value: u.carpet, unitText: "sq. ft. carpet" },
    })),
    amenityFeature: p.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    ...(prices.length > 0 && {
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: Math.min(...prices),
        ...(Math.max(...prices) > Math.min(...prices) && { highPrice: Math.max(...prices) }),
        availability: "https://schema.org/InStock",
        url,
        seller: { "@id": abs("/#organization") },
      },
    }),
    ...(dev && { brand: { "@type": "Organization", name: dev.name } }),
    ...(p.rera && !/x{3,}/i.test(p.rera) && { identifier: { "@type": "PropertyValue", name: "MahaRERA", value: p.rera } }),
  };
};

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
