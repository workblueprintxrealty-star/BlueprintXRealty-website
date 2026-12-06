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
    streetAddress: site.contact.address.line1,
    addressLocality: site.contact.address.city,
    addressRegion: site.contact.address.region,
    postalCode: site.contact.address.postalCode,
    addressCountry: site.contact.address.country,
  },
  areaServed: ["South Mumbai", "Mumbai", "Navi Mumbai"].map((name) => ({ "@type": "City", name })),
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

export const projectLd = (p: Project) => {
  const loc = getLocation(p.location);
  const dev = getDeveloper(p.developer);
  return {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: p.name,
    url: abs(`/projects/${p.slug}`),
    description: p.summary,
    image: [p.image, ...p.gallery],
    address: {
      "@type": "PostalAddress",
      addressLocality: loc?.name,
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    amenityFeature: p.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    ...(dev && { brand: { "@type": "Organization", name: dev.name } }),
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
