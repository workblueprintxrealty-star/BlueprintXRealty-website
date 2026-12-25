/**
 * Batch 6: follow-ups to earlier batches. Researched Dec 2026; figures are indicative.
 * - Aurum Arts: corrected (developer is Aurum RealEstate; RERA P51900005771; sizes and prices).
 * - "Avighna Worli": the user asked for both Avighna projects.
 * - "Rustomjee Wadala": the only Rustomjee project found in Wadala is a pre-launch in Wadala West (Dadar side).
 * - "Prestige Five Gardens": not added; no Prestige project exists in Matunga.
 * Build the SQL with:  node scripts/batches/build.mjs 06-additions
 */
import worli from "./03-worli.mjs";

const aurum = worli.find((r) => r.slug === "aurum-arts");

const rows = [
  aurum,
  {
    kind: "primary",
    slug: "avighna-nishika-elysium",
    name: "Avighna Nishika Elysium",
    developer: "avighna-india",
    location: "worli",
    address: "Dr. Annie Besant Road, next to Sunville Banquet, Siddharth Nagar, Worli, Mumbai 400018",
    status: "Under Construction",
    configurations: "5 BHK Residences",
    carpet: "About 5,467 sq. ft.",
    possession: "December 2028 (RERA)",
    price: "₹ 70 Cr onwards",
    rera: "P51900050965",
    tagline: "Only twelve five bedroom residences in Worli.",
    summary: "Twelve five bedroom residences by Avighna India on Dr. Annie Besant Road, Worli.",
    description: [
      "Nishika Elysium is Avighna India's ultra-luxury tower on Dr. Annie Besant Road, Worli, with just twelve residences, each a five bedroom home of about 5,500 sq. ft.",
      "With so few homes, each residence takes most of its floor, with views over the Arabian Sea and the city. RERA possession is set for December 2028.",
    ],
    highlights: ["Only 12 residences", "5 BHK, about 5,467 sq. ft.", "Dr. Annie Besant Road, Worli", "RERA possession December 2028"],
    amenities: ["Private lift lobby", "Infinity pool", "Gymnasium", "Spa", "Concierge", "Valet parking"],
    units: [{ type: "5 BHK", carpet: "About 5,467 sq. ft.", price: "₹ 70 Cr onwards" }],
    facts: [
      { label: "Developer", value: "Avighna India" },
      { label: "Residences", value: "12" },
      { label: "Possession", value: "December 2028 (RERA)" },
    ],
  },
  {
    kind: "primary",
    slug: "avighna-marquee",
    name: "Avighna Marquee",
    developer: "avighna-india",
    location: "worli",
    address: "Worli, Mumbai 400018",
    status: "Under Construction",
    configurations: "3 & 4 BHK Residences",
    carpet: "2,069 to 2,776 sq. ft.",
    possession: "December 2028 (estimated)",
    price: "₹ 27.5 Cr onwards",
    rera: "",
    tagline: "Large three and four bedroom homes by Avighna in Worli.",
    summary: "Three and four bedroom residences of up to 2,776 sq. ft. by Avighna India in Worli.",
    description: [
      "Marquee is Avighna India's residential tower in Worli, with generous three and four bedroom homes of about 2,000 to 2,800 sq. ft.",
      "It is close to Worli Sea Face, Lower Parel and the Sea Link, with possession expected around December 2028.",
    ],
    highlights: ["3 and 4 BHK layouts", "2,069 to 2,776 sq. ft. carpet", "From Avighna India", "Central Worli"],
    amenities: ["Clubhouse", "Swimming pool", "Gymnasium", "Sky lounge", "Concierge", "Valet parking"],
    units: [
      { type: "3 BHK", carpet: "2,069 sq. ft. onwards", price: "₹ 27.5 Cr onwards" },
      { type: "4 BHK", carpet: "Up to 2,776 sq. ft.", price: "On request" },
    ],
    facts: [
      { label: "Developer", value: "Avighna India" },
      { label: "Possession", value: "Around December 2028" },
    ],
  },
  {
    kind: "primary",
    slug: "rustomjee-wadala-west",
    name: "Rustomjee Wadala West",
    developer: "rustomjee",
    location: "wadala",
    address: "Wadala West, near Dadar, Mumbai 400031",
    status: "Under Construction",
    configurations: "2, 3 & 4 BHK Residences",
    carpet: "On request",
    possession: "On request",
    price: "On request",
    rera: "",
    tagline: "Rustomjee's upcoming address in Wadala West.",
    summary: "Upcoming two, three and four bedroom residences by Rustomjee in Wadala West, near Dadar. Pre-launch.",
    description: [
      "Rustomjee is bringing a new residential development to Wadala West, on the Dadar side of Wadala, with two, three and four bedroom homes.",
      "The project is at the pre-launch stage. Register your interest and we will share the price list, floor plans and RERA details as soon as they are released.",
    ],
    highlights: ["Pre-launch", "2, 3 and 4 BHK layouts", "From Rustomjee", "Wadala West, near Dadar"],
    amenities: ["Clubhouse", "Swimming pool", "Gymnasium", "Children's play area"],
    units: [
      { type: "2 BHK", carpet: "On request", price: "On request" },
      { type: "3 BHK", carpet: "On request", price: "On request" },
      { type: "4 BHK", carpet: "On request", price: "On request" },
    ],
    facts: [
      { label: "Developer", value: "Rustomjee" },
      { label: "Stage", value: "Pre-launch" },
    ],
  },
];

// aurum-arts keeps its batch 3 sort; new rows continue from 200
export default rows.map((r, i) => ({ ...r, sort: r.slug === "aurum-arts" ? r.sort : 200 + i }));
