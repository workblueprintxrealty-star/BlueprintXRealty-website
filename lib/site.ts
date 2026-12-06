/**
 * Global site configuration.
 * Everything a non-developer may need to change (contact details, numbers,
 * domain) lives here. Values marked PLACEHOLDER must be replaced before launch.
 */

export const site = {
  name: "Blueprint X Realty",
  shortName: "Blueprint X",
  // PLACEHOLDER: set the real production domain (or NEXT_PUBLIC_SITE_URL).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.blueprintxrealty.com",
  tagline: "Primary residences in South Bombay",
  description:
    "Blueprint X Realty is a South Bombay real estate advisory specialising in primary residences from India's leading developers, with resale and rental mandates across Mumbai and Navi Mumbai.",

  contact: {
    // PLACEHOLDER: replace with the client's number before launch.
    phoneDisplay: "+91 90000 00000",
    phoneHref: "+919000000000",
    whatsapp: "919000000000",
    email: "synex.st@gmail.com",
    // PLACEHOLDER address.
    address: {
      line1: "Office address to be confirmed",
      locality: "Worli",
      city: "Mumbai",
      region: "Maharashtra",
      postalCode: "400018",
      country: "IN",
    },
    hours: "Mon – Sat, 10:00 – 19:00",
  },

  social: {
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/",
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
    { href: "/about", label: "About" },
  ],
} as const;

export const whatsappLink = (text = "Hello, I would like to know more about your projects.") =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

/** Unsplash helper — swap for real project photography later. */
export const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80`;
