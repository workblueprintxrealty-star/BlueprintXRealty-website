import sitePhotos from "./site-photos.json";

/**
 * Global site configuration.
 * Everything a non-developer may need to change (contact details, numbers,
 * domain) lives here. Values marked PLACEHOLDER must be replaced before launch.
 */

export const site = {
  name: "Blueprint X Realty",
  shortName: "Blueprint X",
  // Production domain (override with NEXT_PUBLIC_SITE_URL).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://blueprintxrealty.in",
  /**
   * Search engines are blocked until this is "true" in the hosting env vars,
   * so placeholder content is never indexed. Flip it on at launch.
   */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  tagline: "Primary residences in South Bombay",
  description:
    "South Bombay real estate advisory for new luxury projects from Lodha, Godrej, Oberoi, Raheja and more, plus resale and rentals across Mumbai and Navi Mumbai.",

  /** Footer credit, bottom right. Leave url empty to show it as plain text. */
  credit: { label: "Developed by Synex AI", url: "https://www.synexai.in/" },

  /** MahaRERA agent registration number. */
  rera: "A011182605264",

  contact: {
    phoneDisplay: "+91 82912 89758",
    phoneHref: "+918291289758",
    whatsapp: "918291289758",
    email: "work.blueprintxrealty@gmail.com",
    // No public office address by choice: the site shows only the city.
    address: {
      city: "Mumbai",
      region: "Maharashtra",
      country: "IN",
      display: "Mumbai, India",
    },
    hours: "Mon to Sat, 10am to 7pm",
  },

  social: {
    instagram: "https://www.instagram.com/blueprintxrealty/",
    facebook: "https://www.facebook.com/profile.php?id=61594026344685",
  },

  // PLACEHOLDER figures.
  stats: [
    { value: "12", suffix: "+", label: "Years in South Bombay" },
    { value: "₹2,400", suffix: " Cr", label: "Value transacted" },
    { value: "650", suffix: "+", label: "Families advised" },
    { value: "40", suffix: "+", label: "Developer associations" },
  ],

  nav: [
    { href: "/projects", label: "Projects" },
    { href: "/developers", label: "Developers" },
    { href: "/locations", label: "Locations" },
    { href: "/resale-rentals", label: "Resale & Rentals" },
    { href: "/sell", label: "Sell" },
    { href: "/about", label: "About" },
  ],
} as const;

/**
 * Page title that Google can show in full (~65 characters): keeps the "| Blueprint X Realty"
 * suffix only when it still fits, otherwise uses the keyword part alone.
 */
export const fitTitle = (base: string) => {
  const full = `${base} | Blueprint X Realty`;
  return { absolute: full.length <= 65 ? full : base };
};

export const whatsappLink = (text = "Hello, I would like to know more about your projects.") =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

/** Unsplash helper: swap for real project photography later. */
export const photo = (id: string) =>
  (sitePhotos as Record<string, string>)[id] ??
  // not yet moved to ImageKit (run scripts/upload-site-photos.mjs): ask Unsplash for a sized file
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=2400`;

/** Adds a width to an image URL, for ImageKit (tr=w-…) or Unsplash (w=…) links. */
export const sized = (url: string, w: number) =>
  url.includes("ik.imagekit.io")
    ? `${url}${url.includes("?") ? "&" : "?"}tr=w-${w}`
    : url.includes("images.unsplash.com")
      ? `${url.replace(/&w=\d+/, "")}&w=${w}`
      : url;
